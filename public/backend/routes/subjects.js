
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


// const express = require("express");
// const router = express.Router();
// const db = require("../db");

// // Helper to wrap db.query in a promise
// function query(sql, params = []) {
//   return new Promise((resolve, reject) => {
//     db.query(sql, params, (err, results) => {
//       if (err) return reject(err);
//       resolve(results);
//     });
//   });
// }

// // GET all subjects with student count
// router.get("/", async (req, res) => {
//   try {
//     const results = await query(`
//       SELECT s.*, 
//              (SELECT COUNT(*) 
//               FROM student_registrations sr
//               JOIN students st ON sr.student_id = st.student_id
//               WHERE sr.subject_code = s.subject_code) AS student_count
//       FROM subjects s
//       ORDER BY s.created_at DESC
//     `);
//     res.json(results);
//   } catch (err) {
//     res.status(500).json({ error: err.message });
//   }
// });

// // POST a new subject
// router.post("/", async (req, res) => {
//   const { subject_code, subject_name, year, semester, exam_duration } = req.body;
//   const createdAt = new Date();
//   try {
//     const result = await query(
//       "INSERT INTO subjects (subject_code, subject_name, year, semester, exam_duration, created_at) VALUES (?, ?, ?, ?, ?, ?)",
//       [subject_code, subject_name, year, semester, exam_duration, createdAt]
//     );
//     res.json({ message: "Subject added", id: result.insertId });
//   } catch (err) {
//     res.status(500).json({ error: err.message });
//   }
// });

// module.exports = router;
