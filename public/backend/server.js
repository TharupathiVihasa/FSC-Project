const express = require("express");
const cors = require("cors");

const app = express();
const port = 5000;

app.use(cors());
app.use(express.json());

// Routes
const subjectsRoutes = require("./routes/subjects");
const timetableRoutes = require("./routes/timetable");
const scheduleRoutes = require("./routes/schedule");
const generateRoutes = require("./routes/generatetimetable"); // new route

// MySQL connection
const mysql = require("mysql2");
const db = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "12345678",
  database: "exam_timetable_db"
}).promise();

db.connect((err) => {
  if (err) {
    console.error("DB connection error:", err);
  } else {
    console.log("Connected to MySQL");
  }
});

// Use routes
app.use("/subjects", subjectsRoutes);
app.use("/schedule", scheduleRoutes); 
app.use("/timetable", timetableRoutes);
app.use("/generate", generateRoutes(db)); // generate timetable route

// Uncomment these when you create routes
// const hallsRoutes = require("./routes/halls");
// const lecturersRoutes = require("./routes/lecturers");
// const examSlotsRoutes = require("./routes/examSlots");
// app.use("/halls", hallsRoutes);
// app.use("/lecturers", lecturersRoutes);
// app.use("/exam-slots", examSlotsRoutes);

app.listen(port, () => {
  console.log(`🚀 Server running on http://localhost:${port}`);
});
