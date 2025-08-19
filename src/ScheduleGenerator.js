import { useState } from "react";
import { generateTimetable, getTimetable } from "./api/api";

function ScheduleGenerator({ setTimetable }) {
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  const handleGenerate = async () => {
    setLoading(true);
    setMessage("");
    try {
      await generateTimetable(); // Call backend to generate
      const timetableData = await getTimetable(); // Fetch updated timetable
      setTimetable(timetableData);
      setMessage("✅ Timetable generated successfully!");
    } catch (error) {
      console.error(error);
      setMessage("❌ Error generating timetable.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="mb-4">
      <button
        onClick={handleGenerate}
        disabled={loading}
        className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 disabled:opacity-50"
      >
        {loading ? "Generating..." : "Generate Timetable"}
      </button>
      {message && <p className="mt-2 text-gray-700">{message}</p>}
    </div>
  );
}

export default ScheduleGenerator;


// import { useState } from "react";
// import { generateTimetable } from "./api/api"; // POST /generate

// function ScheduleGenerator({ setTimetable }) {
//   const [loading, setLoading] = useState(false);
//   const [message, setMessage] = useState("");

//   const handleGenerate = async () => {
//     setLoading(true);
//     setMessage("");
//     try {
//       // ✅ Use returned timetable directly
//       const timetableData = await generateTimetable();
//       setTimetable(timetableData); // update state immediately
//       setMessage("✅ Timetable generated successfully!");
//     } catch (error) {
//       console.error(error);
//       setMessage("❌ Error generating timetable.");
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <div className="mb-4">
//       <button
//         onClick={handleGenerate}
//         disabled={loading}
//         className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 disabled:opacity-50"
//       >
//         {loading ? "Generating..." : "Generate Timetable"}
//       </button>
//       {message && <p className="mt-2 text-gray-700">{message}</p>}
//     </div>
//   );
// }

// export default ScheduleGenerator;

// import { useState } from "react";
// import { generateTimetable } from "./api/api"; // make sure this function calls POST /generate

// function ScheduleGenerator({ setTimetable }) {
//   const [loading, setLoading] = useState(false);
//   const [message, setMessage] = useState("");

//   const handleGenerate = async () => {
//     setLoading(true);
//     setMessage("");
//     try {
//       const timetableData = await generateTimetable(); // POST /generate
//       setTimetable(timetableData);
//       setMessage("✅ Timetable generated successfully!");
//     } catch (error) {
//       console.error(error);
//       setMessage("❌ Error generating timetable.");
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <div className="mb-4">
//       <button
//         onClick={handleGenerate}
//         disabled={loading}
//         className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 disabled:opacity-50"
//       >
//         {loading ? "Generating..." : "Generate Timetable"}
//       </button>
//       {message && <p className="mt-2 text-gray-700">{message}</p>}
//     </div>
//   );
// }

// export default ScheduleGenerator;
