import React from 'react';

export default function Timetable({ timetable }) {
    return (
        <div className="p-4">
            <div className="overflow-x-auto">
                <table className="table-auto border-collapse border border-gray-300 w-full">
                    <thead>
                        <tr>
                            <th className="border border-gray-300 px-4 py-2">ID</th>
                            <th className="border border-gray-300 px-4 py-2">Subject</th>
                            <th className="border border-gray-300 px-4 py-2">Subject Code</th>
                            <th className="border border-gray-300 px-4 py-2">Date</th>
                            <th className="border border-gray-300 px-4 py-2">Time Slot</th>
                        </tr>
                    </thead>
                    <tbody>
                        {timetable.map((row, idx) => (
                            <tr key={idx} className="hover:bg-gray-100">
                                <td className="border border-gray-300 px-4 py-2">{row.id}</td>
                                <td className="border border-gray-300 px-4 py-2">{row.subject_name}</td>
                                <td className="border border-gray-300 px-4 py-2">{row.subject_code}</td>
                                <td className="border border-gray-300 px-4 py-2">{row.exam_date}</td>
                                <td className="border border-gray-300 px-4 py-2">{row.time_slot}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
}

// import { useEffect, useState } from 'react';

// export default function Timetable() {
//     const [timetable, setTimetable] = useState([]);

//     const fetchTimetable = async () => {
//         const res = await fetch('http://localhost:3001/api/timetable');
//         const data = await res.json();
//         setTimetable(data);
//     };

//     const generateTimetable = async () => {
//         await fetch('http://localhost:3001/api/timetable/generate', { method: 'POST' });
//         fetchTimetable();
//     };

//     useEffect(() => {
//         fetchTimetable();
//     }, []);

//     return (
//         <div className="p-4">
//             <button 
//                 className="bg-blue-500 text-white px-4 py-2 rounded mb-4"
//                 onClick={generateTimetable}
//             >
//                 Generate Timetable
//             </button>

//             <div className="overflow-x-auto">
//                 <table className="table-auto border-collapse border border-gray-300 w-full">
//                     <thead>
//                         <tr>
//                             <th className="border border-gray-300 px-4 py-2">Student ID</th>
//                             <th className="border border-gray-300 px-4 py-2">Subject</th>
//                             <th className="border border-gray-300 px-4 py-2">Date</th>
//                             <th className="border border-gray-300 px-4 py-2">Time Slot</th>
//                         </tr>
//                     </thead>
//                     <tbody>
//                         {timetable.map((row, idx) => (
//                             <tr key={idx} className="hover:bg-gray-100">
//                                 <td className="border border-gray-300 px-4 py-2">{row.student_id}</td>
//                                 <td className="border border-gray-300 px-4 py-2">{row.subject_code}</td>
//                                 <td className="border border-gray-300 px-4 py-2">{row.exam_date}</td>
//                                 <td className="border border-gray-300 px-4 py-2">{row.time_slot}</td>
//                             </tr>
//                         ))}
//                     </tbody>
//                 </table>
//             </div>
//         </div>
//     );
// }
