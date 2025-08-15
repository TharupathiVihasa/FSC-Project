// server.js
const express = require('express');
const mysql = require('mysql2');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

// MySQL connection
const db = mysql.createConnection({
  host: 'localhost',
  user: 'root',
  password: 'Aloka2000!@',
  database: 'exam_timetable_db'
});

db.connect(err => {
  if (err) {
    console.error('MySQL connection error:', err);
    return;
  }
  console.log('✅ Connected to MySQL');
});

/* -------------------- SUBJECTS -------------------- */
// Get all subjects
app.get('/subjects', (req, res) => {
  db.query('SELECT * FROM subjects', (err, results) => {
    if (err) return res.status(500).send(err);
    res.json(results);
  });
});

// Add a new subject
app.post('/subjects', (req, res) => {
  const { subject_code, subject_name, year, semester, exam_duration } = req.body;
  db.query(
    'INSERT INTO subjects (subject_code, subject_name, year, semester, exam_duration) VALUES (?, ?, ?, ?, ?)',
    [subject_code, subject_name, year, semester, exam_duration],
    (err, results) => {
      if (err) return res.status(500).send(err);
      res.json({ message: 'Subject added', id: results.insertId });
    }
  );
});

/* -------------------- HALLS -------------------- */
// Get all halls
app.get('/halls', (req, res) => {
  db.query('SELECT * FROM halls', (err, results) => {
    if (err) return res.status(500).send(err);
    res.json(results);
  });
});

// Add a new hall
app.post('/halls', (req, res) => {
  const { hall_name, capacity, building } = req.body;
  db.query(
    'INSERT INTO halls (hall_name, capacity, building) VALUES (?, ?, ?)',
    [hall_name, capacity, building],
    (err, results) => {
      if (err) return res.status(500).send(err);
      res.json({ message: 'Hall added', id: results.insertId });
    }
  );
});

/* -------------------- LECTURERS -------------------- */
// Get all lecturers
app.get('/lecturers', (req, res) => {
  db.query('SELECT * FROM lecturers', (err, results) => {
    if (err) return res.status(500).send(err);
    res.json(results);
  });
});

// Add a new lecturer
app.post('/lecturers', (req, res) => {
  const { employee_id, name, email, department } = req.body;
  db.query(
    'INSERT INTO lecturers (employee_id, name, email, department) VALUES (?, ?, ?, ?)',
    [employee_id, name, email, department],
    (err, results) => {
      if (err) return res.status(500).send(err);
      res.json({ message: 'Lecturer added', id: results.insertId });
    }
  );
});

/* -------------------- EXAM SLOTS -------------------- */
// Get all exam slots
app.get('/exam-slots', (req, res) => {
  db.query('SELECT * FROM exam_slots', (err, results) => {
    if (err) return res.status(500).send(err);
    res.json(results);
  });
});

// Add a new exam slot
app.post('/exam-slots', (req, res) => {
  const { slot_date, start_time, end_time, slot_type } = req.body;
  db.query(
    'INSERT INTO exam_slots (slot_date, start_time, end_time, slot_type) VALUES (?, ?, ?, ?)',
    [slot_date, start_time, end_time, slot_type],
    (err, results) => {
      if (err) return res.status(500).send(err);
      res.json({ message: 'Exam slot added', id: results.insertId });
    }
  );
});

/* -------------------- TIMETABLE -------------------- */
// Get all scheduled exams with joins for readable data
app.get('/timetable', (req, res) => {
  const query = `
    SELECT se.schedule_id, s.subject_name AS subject, h.hall_name AS hall,
           es.slot_date AS date, es.start_time AS time, se.status
    FROM scheduled_exams se
    JOIN subjects s ON se.subject_id = s.subject_id
    JOIN halls h ON se.hall_id = h.hall_id
    JOIN exam_slots es ON se.slot_id = es.slot_id
  `;
  db.query(query, (err, results) => {
    if (err) return res.status(500).send(err);
    res.json(results);
  });
});

// Add a scheduled exam
app.post('/timetable', (req, res) => {
  const { subject_id, hall_id, slot_id, status } = req.body;
  db.query(
    'INSERT INTO scheduled_exams (subject_id, hall_id, slot_id, status) VALUES (?, ?, ?, ?)',
    [subject_id, hall_id, slot_id, status || 'SCHEDULED'],
    (err, results) => {
      if (err) return res.status(500).send(err);
      res.json({ message: 'Scheduled exam added', id: results.insertId });
    }
  );
});

/* -------------------- SERVER -------------------- */
app.listen(5000, () => {
  console.log('🚀 Server running on port 5000');
});
