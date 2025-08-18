import { useState, useEffect } from "react";
import Timetable from "./Timetable";
import ScheduleGenerator from "./ScheduleGenerator";
import { getTimetable } from "../api/api";

function TimetablePage() {
  const [timetable, setTimetable] = useState([]);

  useEffect(() => {
    const fetchTimetable = async () => {
      const data = await getTimetable();
      setTimetable(data);
    };
    fetchTimetable();
  }, []);

  return (
    <div className="container mx-auto p-6">
      <div className="mb-6">
        <ScheduleGenerator setTimetable={setTimetable} />
      </div>
      <Timetable timetable={timetable} />
    </div>
  );
}

export default TimetablePage;
