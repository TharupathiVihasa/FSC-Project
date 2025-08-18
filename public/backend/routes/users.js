const express = require("express"); 
const db = require("../db"); 
const router = express.Router(); 
router.get("/", (req, res) => 
    { db.query("SELECT user_id AS id, username AS name FROM users", (err, results) => 
        { if (err) return res.status(500).json({ message: "DB error", error: err }); res.json(results); }); }); 
        module.exports = router;