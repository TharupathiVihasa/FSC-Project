const express = require('express');
const router = express.Router();
const generateTimetable = require('../generatetimetable');
const db = require('../db');

// GET /api/timetable
router.get('/', async (req, res) => {
    try {
        const [rows] = await db.query('SELECT * FROM scheduled_exams ORDER BY exam_date, time_slot');
        res.json(rows);
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: 'Error fetching timetable' });
    }
});

// POST /api/timetable/generate
router.post('/generate', async (req, res) => {
    try {
        const timetable = await generateTimetable();
        res.json(timetable);
    } catch (err) {
        res.status(500).json({ message: 'Error generating timetable' });
    }
});

module.exports = router;




