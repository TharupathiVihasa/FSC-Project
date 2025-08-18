const API_BASE = "http://localhost:5000";

export const generateTimetable = async () => {
  await fetch(`${API_BASE}/schedule/generate`, { method: "POST" });
};

export const getTimetable = async () => {
  const res = await fetch(`${API_BASE}/timetable`);
  const data = await res.json();
  return data.map(exam => ({
    id: exam.schedule_id,
    subject: `${exam.subject_code} - ${exam.subject_name}`,
    hall: exam.hall_name,
    date: new Date(exam.slot_date).toLocaleDateString(),
    time: `${exam.start_time} - ${exam.end_time}`,
    status: "Scheduled"
  }));
};

