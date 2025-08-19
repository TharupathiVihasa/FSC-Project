// // backend/db.js
// const mysql = require("mysql2");


// const db = mysql.createConnection({
//   host: "localhost",
//   user: "root",
//   password: "Aloka2000!@",
//   database: "exam_timetable_db"
//   //  waitForConnections: true,
//   //   connectionLimit: 10,
//   //   queueLimit: 0
// });

// db.connect((err) => {
//   if (err) {
//     console.error("MySQL connection error:", err);
//     return;
//   }
//   console.log("✅ Connected to MySQL");
// });

// module.exports = db;



const mysql = require('mysql2/promise'); // use promise version

const db = mysql.createPool({
    host: 'localhost',
    user: 'root',
    password: 'Aloka2000!@',
    database: 'exam_timetable_db',
    waitForConnections: true,
    connectionLimit: 10,
    queueLimit: 0
});

// No db.connect() needed for a pool

module.exports = db;
