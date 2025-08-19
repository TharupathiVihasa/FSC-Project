const express = require("express");
const router = express.Router();
const bcrypt = require("bcryptjs");
const db = require("../db");
const { sendVerificationCode } = require("../auth/emailAuth");

// Temporary store for reset codes
const resetCodes = {};

// Forgot password
router.post("/forgot-password", async (req, res) => {
  const { username, email } = req.body;

  const query = `SELECT * FROM users WHERE username = ? AND email = ?`;
  db.query(query, [username, email], async (err, results) => {
    if (err) return res.status(500).json({ message: "Database error" });
    if (results.length === 0) return res.status(400).json({ message: "Invalid username or email" });

    const code = Math.floor(100000 + Math.random() * 900000).toString();
    resetCodes[username] = code;

    try {
      await sendVerificationCode(email, code);
      res.json({ message: "Reset code sent to your email" });
    } catch (err) {
      res.status(500).json({ message: "Failed to send email", error: err.message });
    }
  });
});

// Reset password
router.post("/reset-password", async (req, res) => {
  const { username, code, newPassword } = req.body;
  if (!resetCodes[username]) return res.status(400).json({ message: "No reset request found" });
  if (resetCodes[username] !== code) return res.status(400).json({ message: "Invalid reset code" });

  try {
    const hashedPassword = await bcrypt.hash(newPassword, 10);
    const query = `UPDATE users SET password = ? WHERE username = ?`;
    db.query(query, [hashedPassword, username], (err) => {
      if (err) return res.status(500).json({ message: "Database error" });
      delete resetCodes[username];
      res.json({ message: "Password reset successful" });
    });
  } catch (err) {
    res.status(500).json({ message: "Server error", error: err });
  }
});

module.exports = router;

// const express = require("express");
// const router = express.Router();
// const bcrypt = require("bcryptjs");
// const db = require("../db");
// const { sendVerificationCode } = require("../auth/emailAuth");

// // Temporary store for reset codes
// const resetCodes = {};

// // Helper function to wrap db.query in a promise
// async function query(sql, params = []) {
//     return new Promise((resolve, reject) => {
//         db.query(sql, params, (err, results) => {
//             if (err) return reject(err);
//             resolve(results);
//         });
//     });
// }

// // Forgot password
// router.post("/forgot-password", async (req, res) => {
//     const { username, email } = req.body;

//     try {
//         const results = await query(
//             `SELECT * FROM users WHERE username = ? AND email = ?`,
//             [username, email]
//         );

//         if (results.length === 0)
//             return res.status(400).json({ message: "Invalid username or email" });

//         const code = Math.floor(100000 + Math.random() * 900000).toString();
//         resetCodes[username] = code;

//         await sendVerificationCode(email, code);
//         res.json({ message: "Reset code sent to your email" });
//     } catch (err) {
//         console.error(err);
//         res.status(500).json({ message: "Server/database error", error: err.message });
//     }
// });

// // Reset password
// router.post("/reset-password", async (req, res) => {
//     const { username, code, newPassword } = req.body;

//     if (!resetCodes[username])
//         return res.status(400).json({ message: "No reset request found" });

//     if (resetCodes[username] !== code)
//         return res.status(400).json({ message: "Invalid reset code" });

//     try {
//         const hashedPassword = await bcrypt.hash(newPassword, 10);
//         await query(`UPDATE users SET password = ? WHERE username = ?`, [hashedPassword, username]);

//         delete resetCodes[username];
//         res.json({ message: "Password reset successful" });
//     } catch (err) {
//         console.error(err);
//         res.status(500).json({ message: "Server/database error", error: err.message });
//     }
// });

// module.exports = router;
