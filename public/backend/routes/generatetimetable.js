// // routes/generateTimetable.js
// const express = require('express');
// const router = express.Router();

// // This function receives the MySQL connection from server.js
// module.exports = (db) => {

//   router.post('/', async (req, res) => {
//     try {
//       // Clear previous timetable
//       await db.query('TRUNCATE TABLE scheduled_exams');

//       // Call the stored procedure
//       await db.query('CALL generate_timetable_per_level()');

//       // Fetch the generated timetable
//       const [timetable] = await db.query(`
//         SELECT se.schedule_id, s.subject_code, s.subject_name, es.slot_date, es.start_time, es.end_time, h.hall_name
//         FROM scheduled_exams se
//         JOIN subjects s ON se.subject_code = s.subject_code
//         JOIN exam_slots es ON se.slot_id = es.slot_id
//         JOIN halls h ON se.hall_id = h.hall_id
//         ORDER BY es.slot_date, es.start_time, s.subject_code
//       `);

//       res.json(timetable);
//     } catch (err) {
//       console.error(err);
//       res.status(500).send('Error generating timetable');
//     }
//   });

//   return router;
// };
// routes/generateTimetable.js
const express = require('express');
const router = express.Router();

module.exports = (db) => {

  // ----------------- Generate timetable -----------------
  router.post('/', async (req, res) => {
    try {
      // Clear previous timetable
      await db.query('TRUNCATE TABLE scheduled_exams');

      // Call the stored procedure
      await db.query('CALL generate_timetable_per_level()');

      // Fetch the generated timetable
      const [timetable] = await db.query(`
        SELECT se.schedule_id, s.subject_code, s.subject_name, es.slot_date, es.start_time, es.end_time, h.hall_name
        FROM scheduled_exams se
        JOIN subjects s ON se.subject_code = s.subject_code
        JOIN exam_slots es ON se.slot_id = es.slot_id
        JOIN halls h ON se.hall_id = h.hall_id
        ORDER BY es.slot_date, es.start_time, s.subject_code
      `);

      res.json(timetable);
    } catch (err) {
      console.error(err);
      res.status(500).send('Error generating timetable');
    }
  });

  // ----------------- View timetable -----------------
  router.get('/', async (req, res) => {
    try {
      const [timetable] = await db.query(`
        SELECT se.schedule_id, s.subject_code, s.subject_name, es.slot_date, es.start_time, es.end_time, h.hall_name
        FROM scheduled_exams se
        JOIN subjects s ON se.subject_code = s.subject_code
        JOIN exam_slots es ON se.slot_id = es.slot_id
        JOIN halls h ON se.hall_id = h.hall_id
        ORDER BY es.slot_date, es.start_time, s.subject_code
      `);

      res.json(timetable);
    } catch (err) {
      console.error(err);
      res.status(500).send('Error fetching timetable');
    }
  });

  return router;
};
