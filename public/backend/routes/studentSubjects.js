// routes/studentSubjects.js
const express = require("express");
const router = express.Router();
const db = require("../db"); // normal db connection

router.get("/:studentId", (req, res) => {
  const studentId = req.params.studentId;

  const sql = `
    SELECT s.subject_code, s.subject_name
    FROM subjects s
    JOIN student_registrations sr ON s.subject_code = sr.subject_code
    WHERE sr.student_id = ?
  `;

  db.query(sql, [studentId], (err, results) => {
    if (err) {
      console.error(err);
      return res.status(500).json({ message: "Error fetching subjects" });
    }
    res.json(results);
  });
});

module.exports = router;
