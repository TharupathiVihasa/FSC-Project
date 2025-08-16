// backend/routes/subjects.js
const express = require("express");
const router = express.Router();
const db = require("../db");

// GET all subjects
router.get("/", (req, res) => {
  db.query("SELECT * FROM subjects", (err, results) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(results);
  });
});

// POST a new subject
router.post("/", (req, res) => {
  const { subject_code, subject_name, year, semester, exam_duration } = req.body;
  db.query(
    "INSERT INTO subjects (subject_code, subject_name, year, semester, exam_duration) VALUES (?, ?, ?, ?, ?)",
    [subject_code, subject_name, year, semester, exam_duration],
    (err, results) => {
      if (err) return res.status(500).json({ error: err.message });
      res.json({ message: "Subject added", id: results.insertId });
    }
  );
});

module.exports = router;
