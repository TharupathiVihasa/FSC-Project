import { useState } from 'react';

function Timetable() {
  const [timetable, setTimetable] = useState([]);

  return (
    <div className="bg-white p-6 rounded-lg shadow-lg">
      <h2 className="text-2xl font-bold text-gray-800 mb-6">Exam Timetable</h2>
      <div className="overflow-x-auto">
        <table className="w-full border-collapse">
          <thead>
            <tr className="bg-gray-200">
              <th className="p-4 text-left text-gray-700">Subject</th>
              <th className="p-4 text-left text-gray-700">Hall</th>
              <th className="p-4 text-left text-gray-700">Date</th>
              <th className="p-4 text-left text-gray-700">Time</th>
              <th className="p-4 text-left text-gray-700">Status</th>
            </tr>
          </thead>
          <tbody>
            {timetable.map((exam) => (
              <tr key={exam.id} className="border-b hover:bg-gray-50">
                <td className="p-4">{exam.subject}</td>
                <td className="p-4">{exam.hall}</td>
                <td className="p-4">{exam.date}</td>
                <td className="p-4">{exam.time}</td>
                <td className="p-4">{exam.status}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default Timetable;