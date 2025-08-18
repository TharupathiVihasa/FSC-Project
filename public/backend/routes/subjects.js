// // backend/routes/subjects.js
// const express = require("express");
// const router = express.Router();
// const db = require("../db");


// // GET all subjects with student count
// router.get("/", (req, res) => {
//   const query = `
//     SELECT s.*, 
//       (SELECT COUNT(*) FROM users u WHERE u.role = 'student' AND u.subject_id = s.id) AS student_count
//     FROM subjects s
//     ORDER BY s.created_at DESC
//   `;
//   db.query(query, (err, results) => {
//     if (err) return res.status(500).json({ error: err.message });
//     res.json(results);
//   });
// });

// // POST a new subject
// router.post("/", (req, res) => {
//   const { subject_code, subject_name, year, semester, exam_duration } = req.body;
//   const createdAt = new Date();
//   db.query(
//     "INSERT INTO subjects (subject_code, subject_name, year, semester, exam_duration, created_at) VALUES (?, ?, ?, ?, ?, ?)",
//     [subject_code, subject_name, year, semester, exam_duration, createdAt],
//     (err, results) => {
//       if (err) return res.status(500).json({ error: err.message });
//       res.json({ message: "Subject added", id: results.insertId });
//     }
//   );
// });

// module.exports = router;
// // POST a new subject
// router.post("/", (req, res) => {
//   const { subject_code, subject_name, year, semester, exam_duration } = req.body;
//   db.query(
//     "INSERT INTO subjects (subject_code, subject_name, year, semester, exam_duration) VALUES (?, ?, ?, ?, ?)",
//     [subject_code, subject_name, year, semester, exam_duration],
//     (err, results) => {
//       if (err) return res.status(500).json({ error: err.message });
//       res.json({ message: "Subject added", id: results.insertId });
//     }
//   );
// });

// module.exports = router;
const express = require("express");
const router = express.Router();
const db = require("../db");

// GET all subjects with student count
router.get("/", (req, res) => {
  const query = `
    SELECT s.*, 
           (SELECT COUNT(*) 
            FROM student_registrations sr
            JOIN students st ON sr.student_id = st.student_id
            WHERE sr.subject_code = s.subject_code) AS student_count
    FROM subjects s
    ORDER BY s.created_at DESC
  `;
  db.query(query, (err, results) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(results);
  });
});

// POST a new subject
router.post("/", (req, res) => {
  const { subject_code, subject_name, year, semester, exam_duration } = req.body;
  const createdAt = new Date();
  db.query(
    "INSERT INTO subjects (subject_code, subject_name, year, semester, exam_duration, created_at) VALUES (?, ?, ?, ?, ?, ?)",
    [subject_code, subject_name, year, semester, exam_duration, createdAt],
    (err, results) => {
      if (err) return res.status(500).json({ error: err.message });
      res.json({ message: "Subject added", id: results.insertId });
    }
  );
});

module.exports = router;
