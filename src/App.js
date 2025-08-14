import React, { useEffect, useState } from 'react';

function App() {
  const [exams, setExams] = useState([]);

  useEffect(() => {
    fetch('http://localhost:5000/api/exams')
      .then(res => res.json())
      .then(data => setExams(data))
      .catch(err => console.error(err));
  }, []);

  return (
    <div>
      <h1>Exam Timetable</h1>
      <ul>
        {exams.map(exam => (
          <li key={exam.id}>{exam.subject} - {exam.date}</li>
        ))}
      </ul>
    </div>
  );
}

export default App;
