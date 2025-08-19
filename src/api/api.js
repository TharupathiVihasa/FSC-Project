const API_BASE = "http://localhost:5000";

export const generateTimetable = async () => {
  await fetch(`${API_BASE}/schedule/generate`, { method: "POST" });
};

export const getTimetable = async () => {
  const res = await fetch(`${API_BASE}/timetable`);
  const data = await res.json();
  return data.map(exam => ({
    id: exam.schedule_id,
    subject: `${exam.subject_code} - ${exam.subject_name}`,
    hall: exam.hall_name,
    date: new Date(exam.slot_date).toLocaleDateString(),
    time: `${exam.start_time} - ${exam.end_time}`,
    status: "Scheduled"
  }));
};


// // backend/routes/timetable.js
// const express = require("express");
// const db = require("../db"); // mysql2/promise pool
// const router = express.Router();

// // Fetch existing timetable
// router.get("/", async (req, res) => {
//   try {
//     const [rows] = await db.query("SELECT * FROM scheduled_exams");
//     res.json(rows);
//   } catch (err) {
//     console.error(err);
//     res.status(500).json({ message: "DB error", error: err });
//   }
// });

// // Generate timetable
// router.post("/generate", async (req, res) => {
//   try {
//     // Example: generate a simple timetable
//     // In real case, replace with your actual scheduling logic
//     const timetable = [
//       { student_id: 1, subject_code: "MATH101", exam_date: "2025-09-01", time_slot: "09:00-11:00" },
//       { student_id: 2, subject_code: "CS102", exam_date: "2025-09-02", time_slot: "13:00-15:00" },
//     ];

//     // Optional: insert generated timetable into DB
//     for (const exam of timetable) {
//       await db.query(
//         `INSERT INTO scheduled_exams (student_id, subject_code, exam_date, time_slot)
//          VALUES (?, ?, ?, ?)`,
//         [exam.student_id, exam.subject_code, exam.exam_date, exam.time_slot]
//       );
//     }

//     res.json({ timetable }); // send generated timetable back
//   } catch (err) {
//     console.error(err);
//     res.status(500).json({ message: "Generation failed", error: err });
//   }
// });

// module.exports = router;
