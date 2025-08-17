const express = require("express");
const bcrypt = require("bcryptjs");
const db = require("../db");

const router = express.Router();

// Signup route
router.post("/signup", (req, res) => {
  const { username, password, student_number, role } = req.body; // get studentNumber from frontend

  // Hash the password
  bcrypt.hash(password, 10, (err, hashedPassword) => {
    if (err) return res.status(500).json({ message: "Server error", error: err });

    if (role === "student") {
      // First, check if the student_number exists in the students table
      const checkStudentQuery = `SELECT * FROM students WHERE student_number = ?`;
      db.query(checkStudentQuery, [student_number], (err, studentResults) => {
        if (err) return res.status(500).json({ message: "Database error", error: err });

        if (studentResults.length === 0) {
          // Student number not found
          return res.status(400).json({ message: "Invalid student number. You are not a registered student." });
        }

        // Student number exists, proceed to insert into users table
        const insertQuery = `
          INSERT INTO users (student_number, username, password, role)
          VALUES (?, ?, ?, ?)
        `;
        db.query(insertQuery, [student_number, username, hashedPassword, role], (err, result) => {
          if (err) {
            if (err.code === "ER_DUP_ENTRY") {
              return res.status(400).json({ message: "Username or student number already exists" });
            }
            return res.status(500).json({ message: "Database error", error: err });
          }
          return res.status(201).json({ message: "Signup successful", student_number });
        });
      });
    } else {
      // Admin signup (no studentNumber check)
      const insertQuery = `INSERT INTO users (username, password, role) VALUES (?, ?, ?)`;
      db.query(insertQuery, [username, hashedPassword, role || "admin"], (err, result) => {
        if (err) {
          if (err.code === "ER_DUP_ENTRY") {
            return res.status(400).json({ message: "Username already exists" });
          }
          return res.status(500).json({ message: "Database error", error: err });
        }
        return res.status(201).json({ message: "Signup successful" });
      });
    }
  });
});
// Login route
router.post("/login", (req, res) => {
  const { username, password } = req.body;

  const query = `SELECT * FROM users WHERE username = ?`;
  db.query(query, [username], async (err, results) => {
    if (err) return res.status(500).json({ message: "Database error" });
    if (results.length === 0)
      return res.status(400).json({ message: "Invalid username or password" });

    const user = results[0];
    const isMatch = await bcrypt.compare(password, user.password);

    if (!isMatch)
      return res.status(400).json({ message: "Invalid username or password" });

    res.json({
      message: "Login successful",
      user: { id: user.user_id, username: user.username, role: user.role },
    });
  });
});
module.exports = router;

