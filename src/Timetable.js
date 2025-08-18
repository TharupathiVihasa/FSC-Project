// import { useState, useEffect } from "react";
// import ScheduleGenerator from "./ScheduleGenerator";
// import { getTimetable } from "./api/api";

// function Timetable() {
//   const [timetable, setTimetable] = useState([]);

//   // Load timetable on component mount
//   useEffect(() => {
//     const fetchTimetable = async () => {
//       try {
//         const data = await getTimetable();
//         setTimetable(data);
//       } catch (err) {
//         console.error("Error fetching timetable:", err);
//       }
//     };
//     fetchTimetable();
//   }, []);

//   return (
//     <div className="bg-white p-6 rounded-lg shadow-lg">
//       <h2 className="text-2xl font-bold text-gray-800 mb-4">Exam Timetable</h2>

//       {/* Schedule Generator Button */}
//       <ScheduleGenerator setTimetable={setTimetable} />

//       <div className="overflow-x-auto">
//         <table className="w-full border-collapse">
//           <thead>
//             <tr className="bg-gray-200">
//               <th className="p-4 text-left text-gray-700">Subject</th>
//               <th className="p-4 text-left text-gray-700">Hall</th>
//               <th className="p-4 text-left text-gray-700">Date</th>
//               <th className="p-4 text-left text-gray-700">Time</th>
//               <th className="p-4 text-left text-gray-700">Status</th>
//             </tr>
//           </thead>
//           <tbody>
//             {timetable.map((exam, index) => (
//               <tr key={index} className="border-b hover:bg-gray-50">
//                 <td className="p-4">{exam.subject_name || exam.subject}</td>
//                 <td className="p-4">{exam.hall_name || exam.hall}</td>
//                 <td className="p-4">{exam.slot_date || exam.date}</td>
//                 <td className="p-4">
//                   {exam.start_time && exam.end_time
//                     ? `${exam.start_time} - ${exam.end_time}`
//                     : exam.time}
//                 </td>
//                 <td className="p-4">{exam.status || "Scheduled"}</td>
//               </tr>
//             ))}
//           </tbody>
//         </table>
//       </div>
//     </div>
//   );
// }

// export default Timetable;
function Timetable({ timetable }) {
  // ✅ Default to empty array if undefined
  const safeTimetable = timetable || [];

  return (
    <table className="min-w-full border">
      <thead>
        <tr>
          <th className="border px-4 py-2">Date</th>
          <th className="border px-4 py-2">Time</th>
          <th className="border px-4 py-2">Subject Code</th>
          <th className="border px-4 py-2">Subject Name</th>
          <th className="border px-4 py-2">Hall</th>
        </tr>
      </thead>
      <tbody>
        {safeTimetable.map((t) => (
          <tr key={t.schedule_id}>
            <td className="border px-4 py-2">{t.slot_date}</td>
            <td className="border px-4 py-2">{t.start_time} - {t.end_time}</td>
            <td className="border px-4 py-2">{t.subject_code}</td>
            <td className="border px-4 py-2">{t.subject_name}</td>
            <td className="border px-4 py-2">{t.hall_name}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

export default Timetable;
