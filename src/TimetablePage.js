// import { useState, useEffect } from "react";
// import Timetable from "./Timetable";
// import ScheduleGenerator from "./ScheduleGenerator";
// import { getTimetable } from "../api/api";

// function TimetablePage() {
//   const [timetable, setTimetable] = useState([]);

//   useEffect(() => {
//     const fetchTimetable = async () => {
//       const data = await getTimetable();
//       setTimetable(data);
//     };
//     fetchTimetable();
//   }, []);

//   return (
//     <div className="container mx-auto p-6">
//       <div className="mb-6">
//         <ScheduleGenerator setTimetable={setTimetable} />
//       </div>
//       <Timetable timetable={timetable} />
//     </div>
//   );
// }





// export default TimetablePage;
import { useState, useEffect } from "react";
import Timetable from "./Timetable";
import ScheduleGenerator from "./ScheduleGenerator";
import { getTimetable } from "../api/api";

function TimetablePage() {
  const [timetable, setTimetable] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchTimetable = async () => {
      try {
        const data = await getTimetable();
        setTimetable(data);
      } catch (err) {
        console.error("Error fetching timetable:", err);
        setError("Failed to load timetable.");
      } finally {
        setLoading(false);
      }
    };

    fetchTimetable();
  }, []);

  return (
    <div className="container mx-auto p-6">
      <div className="mb-6">
        {/* Generate timetable button */}
        <ScheduleGenerator setTimetable={setTimetable} />
      </div>

      {/* Loading, error, or timetable */}
      {loading ? (
        <p className="text-gray-600">Loading timetable...</p>
      ) : error ? (
        <p className="text-red-600">{error}</p>
      ) : timetable.length === 0 ? (
        <p className="text-gray-600">No timetable available. Generate one above.</p>
      ) : (
        <Timetable timetable={timetable} />
      )}
    </div>
  );
}

export default TimetablePage;




// import { useState, useEffect } from "react";
// import Timetable from "./Timetable";
// import ScheduleGenerator from "./ScheduleGenerator";
// import { getTimetable } from "../api/api";

// function TimetablePage() {
//   const [timetable, setTimetable] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState(null);

//   // --- NEW: fetch timetable function for re-use ---
//   const fetchTimetable = async () => {
//     setLoading(true);
//     setError(null);
//     try {
//       const data = await getTimetable();
//       setTimetable(data);
//     } catch (err) {
//       console.error("Error fetching timetable:", err);
//       setError("Failed to load timetable.");
//     } finally {
//       setLoading(false);
//     }
//   };

//   useEffect(() => {
//     fetchTimetable(); // initial fetch on page load
//   }, []);

//   return (
//     <div className="container mx-auto p-6">
//       <div className="mb-6">
//         {/* Generate timetable button */}
//         {/* --- MODIFIED: pass fetchTimetable to update table after generation --- */}
//         <ScheduleGenerator setTimetable={setTimetable} fetchTimetable={fetchTimetable} />
//       </div>

//       {/* Loading, error, or timetable */}
//       {loading ? (
//         <p className="text-gray-600">Loading timetable...</p>
//       ) : error ? (
//         <p className="text-red-600">{error}</p>
//       ) : timetable.length === 0 ? (
//         <p className="text-gray-600">No timetable available. Generate one above.</p>
//       ) : (
//         <Timetable timetable={timetable} />
//       )}
//     </div>
//   );
// }

// export default TimetablePage;
