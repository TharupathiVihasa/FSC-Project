import { useState, useEffect } from "react";
import Login from "./Login";
import Dashboard from "./Dashboard";
import Subjects from "./Subjects";
import Halls from "./Halls";
import Lecturers from "./Lecturers";
import ExamSlots from "./ExamSlots";
import Timetable from "./Timetable";
import ScheduleGenerator from "./ScheduleGenerator";
import { getTimetable } from "./api/api";

function App() {
  const [activeTab, setActiveTab] = useState("dashboard");
  const [user, setUser] = useState(null);
  const [timetable, setTimetable] = useState([]);

  // Load existing timetable from backend
  useEffect(() => {
    if (user) {
      const fetchTimetable = async () => {
        try {
          const data = await getTimetable();
          setTimetable(data);
        } catch (err) {
          console.error("Error fetching timetable:", err);
        }
      };
      fetchTimetable();
    }
  }, [user]);

  if (!user) {
    return <Login onLogin={setUser} />;
  }

  return (
    <div className="flex h-screen bg-gray-100">
      <aside className="w-64 bg-blue-800 text-white p-4 space-y-4">
        <h1 className="text-2xl font-bold mb-2">Exam Timetable</h1>
        <p className="mb-4">Logged in as: {user.role.toUpperCase()}</p>

        <nav>
          <button
            onClick={() => setActiveTab("dashboard")}
            className={`w-full text-left p-2 rounded-lg ${
              activeTab === "dashboard" ? "bg-blue-700" : "hover:bg-blue-700"
            }`}
          >
            Dashboard
          </button>
          {user.role === "admin" && (
            <>
              <button
                onClick={() => setActiveTab("subjects")}
                className={`w-full text-left p-2 rounded-lg ${
                  activeTab === "subjects" ? "bg-blue-700" : "hover:bg-blue-700"
                }`}
              >
                Subjects
              </button>
              <button
                onClick={() => setActiveTab("halls")}
                className={`w-full text-left p-2 rounded-lg ${
                  activeTab === "halls" ? "bg-blue-700" : "hover:bg-blue-700"
                }`}
              >
                Halls
              </button>
              <button
                onClick={() => setActiveTab("lecturers")}
                className={`w-full text-left p-2 rounded-lg ${
                  activeTab === "lecturers" ? "bg-blue-700" : "hover:bg-blue-700"
                }`}
              >
                Lecturers
              </button>
              <button
                onClick={() => setActiveTab("slots")}
                className={`w-full text-left p-2 rounded-lg ${
                  activeTab === "slots" ? "bg-blue-700" : "hover:bg-blue-700"
                }`}
              >
                Exam Slots
              </button>
            </>
          )}
          <button
            onClick={() => setActiveTab("timetable")}
            className={`w-full text-left p-2 rounded-lg ${
              activeTab === "timetable" ? "bg-blue-700" : "hover:bg-blue-700"
            }`}
          >
            Timetable
          </button>
        </nav>

        <button
          onClick={() => setUser(null)}
          className="mt-4 w-full bg-red-600 text-white p-2 rounded-lg hover:bg-red-700"
        >
          Logout
        </button>
      </aside>

      <main className="flex-1 p-6 overflow-y-auto">
        {activeTab === "dashboard" && <Dashboard user={user} />}
        {activeTab === "subjects" && user.role === "admin" && <Subjects />}
        {activeTab === "halls" && user.role === "admin" && <Halls />}
        {activeTab === "lecturers" && user.role === "admin" && <Lecturers />}
        {activeTab === "slots" && user.role === "admin" && <ExamSlots />}
        {activeTab === "timetable" && (
          <>
            {user.role === "admin" && (
              <ScheduleGenerator setTimetable={setTimetable} />
            )}
            <Timetable timetable={timetable} />
          </>
        )}
      </main>
    </div>
  );
}

export default App;
