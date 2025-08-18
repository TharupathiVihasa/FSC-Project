// const express = require('express');
// const router = express.Router();
// const db = require('../db'); // mysql2/promise pool

// // Helper: build date list (inclusive)
// function listDates(start, end) {
//   const out = [];
//   const d = new Date(start);
//   const e = new Date(end);
//   while (d <= e) {
//     out.push(new Date(d)); // clone
//     d.setDate(d.getDate() + 1);
//   }
//   return out.map(x => x.toISOString().slice(0, 10)); // YYYY-MM-DD
// }

// router.post('/generate', async (req, res) => {
//   const { startDate, endDate, minGapDays = 1 } = req.body;

//   const conn = await db.getConnection();
//   try {
//     await conn.beginTransaction();

//     // 1. Clear old timetable (optional but usually needed)
//     await conn.query(`DELETE FROM scheduled_exams`);

//     // 2. Load halls
//     const [rooms] = await conn.query(
//       `SELECT hall_id, hall_name, capacity 
//        FROM halls 
//        WHERE is_available=1 
//        ORDER BY capacity ASC`
//     );

//     // 3. Load subjects
//     const [subjects] = await conn.query(
//       `SELECT subject_id, subject_code, year, semester, student_count
//        FROM subjects
//        ORDER BY student_count DESC, subject_code`
//     );

//     // 4. Load slots
//     const [slots] = await conn.query(
//       `SELECT slot_id, slot_date, start_time, end_time 
//        FROM exam_slots 
//        ORDER BY slot_date, start_time`
//     );

//     const dates = listDates(startDate, endDate);

//     // --- Helper checks ---
//     async function roomFree(slotId, roomId) {
//       const [r] = await conn.query(
//         `SELECT 1 FROM scheduled_exams WHERE slot_id=? AND hall_id=? LIMIT 1`,
//         [slotId, roomId]
//       );
//       return r.length === 0;
//     }

//     async function sameLevelBlocked(subjectYear, subjectSem, slotDate) {
//       const [r] = await conn.query(
//         `SELECT 1 
//          FROM scheduled_exams se
//          JOIN subjects s ON s.subject_id = se.subject_id
//          JOIN exam_slots es ON es.slot_id = se.slot_id
//          WHERE es.slot_date=? AND s.year=? AND s.semester=? 
//          LIMIT 1`,
//         [slotDate, subjectYear, subjectSem]
//       );
//       return r.length > 0;
//     }

//     async function anyStudentHasExamSameDay(subjectId, slotDate) {
//       const [r] = await conn.query(
//         `SELECT 1
//          FROM student_registrations a
//          JOIN student_registrations b ON a.student_id=b.student_id
//          JOIN scheduled_exams se ON se.subject_id=b.subject_id
//          JOIN exam_slots es ON es.slot_id = se.slot_id
//          WHERE a.subject_id=? AND es.slot_date=? 
//          LIMIT 1`,
//         [subjectId, slotDate]
//       );
//       return r.length > 0;
//     }

//     async function violatesGap(subjectYear, subjectSem, slotDate, gapDays) {
//       if (!gapDays || gapDays < 1) return false;
//       const [r] = await conn.query(
//         `SELECT 1
//          FROM scheduled_exams se
//          JOIN subjects s ON s.subject_id = se.subject_id
//          JOIN exam_slots es ON es.slot_id = se.slot_id
//          WHERE s.year=? AND s.semester=? 
//          AND ABS(DATEDIFF(es.slot_date, ?)) <= ? 
//          LIMIT 1`,
//         [subjectYear, subjectSem, slotDate, gapDays]
//       );
//       return r.length > 0;
//     }

//     // --- Assignment logic ---
//     async function assign(subject) {
//       for (const date of dates) {
//         for (const slot of slots.filter(s => s.slot_date === date)) {
//           for (const room of rooms) {
//             if (room.capacity < subject.student_count) continue;
//             if (!(await roomFree(slot.slot_id, room.hall_id))) continue;
//             if (await sameLevelBlocked(subject.year, subject.semester, date)) continue;
//             if (await anyStudentHasExamSameDay(subject.subject_id, date)) continue;
//             if (await violatesGap(subject.year, subject.semester, date, minGapDays)) continue;

//             // ✅ Assign subject
//             await conn.query(
//               `INSERT INTO scheduled_exams (subject_id, hall_id, slot_id)
//                VALUES (?, ?, ?)`,
//               [subject.subject_id, room.hall_id, slot.slot_id]
//             );
//             return true;
//           }
//         }
//       }
//       return false;
//     }

//     // --- Main loop ---
//     const unplaced = [];
//     for (const subj of subjects) {
//       const ok = await assign(subj);
//       if (!ok) unplaced.push(subj.subject_code);
//     }

//     await conn.commit();

//     res.json({
//       ok: true,
//       window: { startDate, endDate },
//       scheduledCount: subjects.length - unplaced.length,
//       unplaced
//     });
//   } catch (err) {
//     await conn.rollback();
//     console.error(err);
//     res.status(500).json({ ok: false, error: err.message });
//   } finally {
//     conn.release();
//   }
// });

// // 📅 View timetable
// router.get('/', async (req, res) => {
//   try {
//     const [results] = await db.query(
//       `SELECT se.schedule_id, s.subject_code, s.subject_name, 
//               h.hall_name, es.slot_date, es.start_time, es.end_time
//        FROM scheduled_exams se
//        JOIN subjects s ON se.subject_id = s.subject_id
//        JOIN halls h ON se.hall_id = h.hall_id
//        JOIN exam_slots es ON se.slot_id = es.slot_id
//        ORDER BY es.slot_date, es.start_time`
//     );
//     res.json(results);
//   } catch (err) {
//     console.error("Error fetching timetable:", err);
//     res.status(500).json({ error: "Failed to fetch timetable" });
//   }
// });

// module.exports = router;
const express = require('express');
const router = express.Router();
const db = require('../db'); // mysql2/promise pool

// Helper: build date list (inclusive)
function listDates(start, end) {
  const out = [];
  const d = new Date(start);
  const e = new Date(end);
  while (d <= e) {
    out.push(new Date(d)); // clone
    d.setDate(d.getDate() + 1);
  }
  return out.map(x => x.toISOString().slice(0, 10)); // YYYY-MM-DD
}

// ----------------- Generate timetable -----------------
router.post('/generate', async (req, res) => {
  const { startDate, endDate, minGapDays = 1 } = req.body || {};

  if (!startDate || !endDate) {
    return res.status(400).json({ ok: false, error: "startDate and endDate are required" });
  }

  const conn = await db.getConnection();
  try {
    await conn.beginTransaction();

    // 1. Clear old timetable
    await conn.query(`DELETE FROM scheduled_exams`);

    // 2. Load halls
    const [rooms] = await conn.query(
      `SELECT hall_id, hall_name, capacity 
       FROM halls 
       WHERE is_available=1 
       ORDER BY capacity ASC`
    );

    // 3. Load subjects
    const [subjects] = await conn.query(
      `SELECT subject_id, subject_code, year, semester, student_count
       FROM subjects
       ORDER BY student_count DESC, subject_code`
    );

    // 4. Load slots
    const [slots] = await conn.query(
      `SELECT slot_id, slot_date, start_time, end_time 
       FROM exam_slots 
       ORDER BY slot_date, start_time`
    );

    const dates = listDates(startDate, endDate);

    // --- Helper checks ---
    async function roomFree(slotId, roomId) {
      const [r] = await conn.query(
        `SELECT 1 FROM scheduled_exams WHERE slot_id=? AND hall_id=? LIMIT 1`,
        [slotId, roomId]
      );
      return r.length === 0;
    }

    async function sameLevelBlocked(subjectYear, subjectSem, slotDate) {
      const [r] = await conn.query(
        `SELECT 1 
         FROM scheduled_exams se
         JOIN subjects s ON s.subject_id = se.subject_id
         JOIN exam_slots es ON es.slot_id = se.slot_id
         WHERE es.slot_date=? AND s.year=? AND s.semester=? 
         LIMIT 1`,
        [slotDate, subjectYear, subjectSem]
      );
      return r.length > 0;
    }

    async function anyStudentHasExamSameDay(subjectId, slotDate) {
      const [r] = await conn.query(
        `SELECT 1
         FROM student_registrations a
         JOIN student_registrations b ON a.student_id=b.student_id
         JOIN scheduled_exams se ON se.subject_id=b.subject_id
         JOIN exam_slots es ON es.slot_id = se.slot_id
         WHERE a.subject_id=? AND es.slot_date=? 
         LIMIT 1`,
        [subjectId, slotDate]
      );
      return r.length > 0;
    }

    async function violatesGap(subjectYear, subjectSem, slotDate, gapDays) {
      if (!gapDays || gapDays < 1) return false;
      const [r] = await conn.query(
        `SELECT 1
         FROM scheduled_exams se
         JOIN subjects s ON s.subject_id = se.subject_id
         JOIN exam_slots es ON es.slot_id = se.slot_id
         WHERE s.year=? AND s.semester=? 
         AND ABS(DATEDIFF(es.slot_date, ?)) <= ? 
         LIMIT 1`,
        [subjectYear, subjectSem, slotDate, gapDays]
      );
      return r.length > 0;
    }

    // --- Assignment logic ---
    async function assign(subject) {
      for (const date of dates) {
        for (const slot of slots.filter(s => s.slot_date === date)) {
          for (const room of rooms) {
            if (room.capacity < subject.student_count) continue;
            if (!(await roomFree(slot.slot_id, room.hall_id))) continue;
            if (await sameLevelBlocked(subject.year, subject.semester, date)) continue;
            if (await anyStudentHasExamSameDay(subject.subject_id, date)) continue;
            if (await violatesGap(subject.year, subject.semester, date, minGapDays)) continue;

            // ✅ Assign subject
            await conn.query(
              `INSERT INTO scheduled_exams (subject_id, hall_id, slot_id)
               VALUES (?, ?, ?)`,
              [subject.subject_id, room.hall_id, slot.slot_id]
            );
            return true;
          }
        }
      }
      return false;
    }

    // --- Main loop ---
    const unplaced = [];
    for (const subj of subjects) {
      const ok = await assign(subj);
      if (!ok) unplaced.push(subj.subject_code);
    }

    await conn.commit();

    res.json({
      ok: true,
      window: { startDate, endDate },
      scheduledCount: subjects.length - unplaced.length,
      unplaced
    });
  } catch (err) {
    await conn.rollback();
    console.error(err);
    res.status(500).json({ ok: false, error: err.message });
  } finally {
    conn.release();
  }
});

// ----------------- View timetable -----------------
router.get('/', async (req, res) => {
  try {
    const [results] = await db.query(
      `SELECT se.schedule_id, s.subject_code, s.subject_name, 
              h.hall_name, es.slot_date, es.start_time, es.end_time
       FROM scheduled_exams se
       JOIN subjects s ON se.subject_id = s.subject_id
       JOIN halls h ON se.hall_id = h.hall_id
       JOIN exam_slots es ON se.slot_id = es.slot_id
       ORDER BY es.slot_date, es.start_time`
    );
    res.json(results);
  } catch (err) {
    console.error("Error fetching timetable:", err);
    res.status(500).json({ error: "Failed to fetch timetable" });
  }
});

module.exports = router;
