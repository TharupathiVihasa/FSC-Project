// const express = require("express");
// const cors = require("cors");

// const app = express();
// const port = 5000;

// app.use(cors());

// app.use(cors({ origin: "http://localhost:3000", credentials: true }));

// app.use(express.json());

// // Routes
// const loginRoutes = require("./routes/login");
// const subjectsRoutes = require("./routes/subjects");
// const usersRoutes = require("./routes/users")
// const passwordRouter = require("./routes/password");


// // const hallsRoutes = require("./routes/halls");
// // const lecturersRoutes = require("./routes/lecturers");
// // const examSlotsRoutes = require("./routes/examSlots");
// // const timetableRoutes = require("./routes/timetable");
// app.use("/auth", loginRoutes);
// app.use("/subjects", subjectsRoutes);
// app.use("/users",usersRoutes)
// app.use("/auth", passwordRouter);
// //app.use("/halls", hallsRoutes);
// // app.use("/lecturers", lecturersRoutes);
// // app.use("/exam-slots", examSlotsRoutes);
// // app.use("/timetable", timetableRoutes);

// app.listen(port, () => {
//   console.log(`🚀 Server running on http://localhost:${port}`);
// });
// backend/server.js
const express = require("express");
const cors = require("cors");

const app = express();
const port = 5000;

app.use(cors({ origin: "http://localhost:3000", credentials: true }));
app.use(express.json());

// Routes
const loginRoutes = require("./routes/login");
const subjectsRoutes = require("./routes/subjects");
const usersRoutes = require("./routes/users");
const studentSubjectsRoutes = require("./routes/studentSubjects");
app.use("/studentSubjects", studentSubjectsRoutes);


// Optional users list route
app.use("/auth", loginRoutes);
app.use("/users", usersRoutes);
app.use("/subjects", subjectsRoutes);
const timetableRoutes = require("./routes/timetable");
const scheduleRoutes = require("./routes/schedule");
const generateRoutes = require("./routes/generatetimetable"); // new route

// Use routes
app.use("/subjects", subjectsRoutes);
app.use("/schedule", scheduleRoutes); 
app.use("/timetable", timetableRoutes);
app.use("/generate", generateRoutes); // generate timetable route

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
