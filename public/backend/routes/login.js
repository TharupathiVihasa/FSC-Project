const express = require("express");
const bcrypt = require("bcryptjs");
const db = require("../db");
const { generateCode, sendVerificationCode } = require("../auth/emailAuth");

const router = express.Router();

// Signup route
router.post("/signup", (req, res) => {
  const { username, password, student_number, role, email } = req.body;

  if (!email) return res.status(400).json({ message: "Email is required" });

  bcrypt.hash(password, 10, (err, hashedPassword) => {
    if (err) return res.status(500).json({ message: "Server error", error: err });

    const code = generateCode(); // verification code

    if (role === "student") {
      // 1. Check student_number exists in students table
      const checkStudentQuery = `SELECT * FROM students WHERE student_number = ?`;
      db.query(checkStudentQuery, [student_number], (err, studentResults) => {
        if (err) return res.status(500).json({ message: "Database error", error: err });
        if (studentResults.length === 0) {
          return res.status(400).json({ message: "Invalid student number. You are not registered." });
        }

        // 2. Check if student_number already signed up in users table
        const checkUserQuery = `SELECT * FROM users WHERE student_number = ?`;
        db.query(checkUserQuery, [student_number], (err, userResults) => {
          if (err) return res.status(500).json({ message: "Database error", error: err });
          if (userResults.length > 0) {
            return res.status(400).json({ message: "This student has already signed up." });
          }

          // 3. Insert into users table
          const insertQuery = `
            INSERT INTO users (student_number, username, password, role, email, verification_code, is_verified)
            VALUES (?, ?, ?, ?, ?, ?, ?)
          `;
          db.query(insertQuery, [student_number, username, hashedPassword, role, email, code, false], async (err, result) => {
            if (err) {
              if (err.code === "ER_DUP_ENTRY") {
                return res.status(400).json({ message: "Username already exists" });
              }
              return res.status(500).json({ message: "Database error", error: err });
            }

            try {
              await sendVerificationCode(email, code);
              return res.status(201).json({ message: "Signup successful. Verification code sent to email." });
            } catch (mailErr) {
              return res.status(500).json({ message: "Signup successful but failed to send email", error: mailErr });
            }
          });
        });
      });
    } else {
      // Admin signup
      const insertQuery = `
        INSERT INTO users (username, password, role, email, verification_code, is_verified)
        VALUES (?, ?, ?, ?, ?, ?)
      `;
      db.query(insertQuery, [username, hashedPassword, role || "admin", email, code, false], async (err, result) => {
        if (err) {
          if (err.code === "ER_DUP_ENTRY") return res.status(400).json({ message: "Username already exists" });
          return res.status(500).json({ message: "Database error", error: err });
        }

        try {
          await sendVerificationCode(email, code);
          return res.status(201).json({ message: "Signup successful. Verification code sent to email." });
        } catch (mailErr) {
          return res.status(500).json({ message: "Signup successful but failed to send email", error: mailErr });
        }
      });
    }
  });
});

// Verify code route
router.post("/verify-code", (req, res) => {
  const { username, code } = req.body;

  const query = `SELECT * FROM users WHERE username = ? AND verification_code = ?`;
  db.query(query, [username, code], (err, results) => {
    if (err) return res.status(500).json({ message: "Database error", error: err });
    if (results.length === 0) return res.status(400).json({ message: "Invalid verification code" });

    const updateQuery = `UPDATE users SET is_verified = TRUE, verification_code = NULL WHERE username = ?`;
    db.query(updateQuery, [username], (err) => {
      if (err) return res.status(500).json({ message: "Database error", error: err });
      return res.json({ message: "Verification successful! You can now login." });
    });
  });
});

// Login route
router.post("/login", (req, res) => {
  const { username, password } = req.body;

  const query = `SELECT * FROM users WHERE username = ?`;
  db.query(query, [username], async (err, results) => {
    if (err) return res.status(500).json({ message: "Database error" });
    if (results.length === 0) return res.status(400).json({ message: "Invalid username or password" });

    const user = results[0];

    if (!user.is_verified) return res.status(400).json({ message: "Account not verified. Check your email." });

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) return res.status(400).json({ message: "Invalid username or password" });

    res.json({
      message: "Login successful",
      user: { id: user.user_id, username: user.username, role: user.role },
    });
  });
});

module.exports = router;
