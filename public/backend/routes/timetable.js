const express = require("express");
const router = express.Router();
const db = require("../db");

// Generate timetable
router.post("/generate", (req, res) => {
  db.query("CALL generate_timetable()", (err, result) => {
    if (err) {
      console.error("Error generating timetable:", err);
      return res.status(500).json({ error: "Failed to generate timetable" });
    }
    res.json({ message: "Timetable generated successfully" });
  });
});

// View timetable
router.get("/", (req, res) => {
  db.query(
    `SELECT se.schedule_id, se.subject_code, s.subject_name, h.hall_name, es.slot_date, es.start_time, es.end_time
     FROM scheduled_exams se
     JOIN subjects s ON se.subject_code = s.subject_code
     JOIN halls h ON se.hall_id = h.hall_id
     JOIN exam_slots es ON se.slot_id = es.slot_id
     ORDER BY es.slot_date, es.start_time`,
    (err, results) => {
      if (err) {
        console.error("Error fetching timetable:", err);
        return res.status(500).json({ error: "Failed to fetch timetable" });
      }
      res.json(results);
    }
  );
});

module.exports = router;
