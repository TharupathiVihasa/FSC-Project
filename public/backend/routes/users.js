const express = require("express");
const db = require("../db"); // promise-based mysql2 pool
const router = express.Router();

router.get("/", async (req, res) => {
  try {
    // Use await, returns [rows, fields]
    const [rows] = await db.query("SELECT user_id AS id, username AS name FROM users");
    res.json(rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Database error", error: err });
  }
});

module.exports = router;
