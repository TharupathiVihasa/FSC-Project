const express = require("express");
const cors = require("cors");

const app = express();
const port = 5000;

app.use(cors());
app.use(express.json());

// Routes
const loginRoutes = require("./routes/login");
const subjectsRoutes = require("./routes/subjects");
const usersRoutes = require("./routes/users")
// const hallsRoutes = require("./routes/halls");
// const lecturersRoutes = require("./routes/lecturers");
// const examSlotsRoutes = require("./routes/examSlots");
// const timetableRoutes = require("./routes/timetable");
app.use("/auth", loginRoutes);
app.use("/subjects", subjectsRoutes);
app.use("/users",usersRoutes)
//app.use("/halls", hallsRoutes);
// app.use("/lecturers", lecturersRoutes);
// app.use("/exam-slots", examSlotsRoutes);
// app.use("/timetable", timetableRoutes);

app.listen(port, () => {
  console.log(`🚀 Server running on http://localhost:${port}`);
});
