// // import { useState, useEffect } from "react";

// // function Dashboard({ user }) {
// //   const [subjects, setSubjects] = useState([]);
// //   const [error, setError] = useState(null); // track errors
// //   const [loading, setLoading] = useState(true); // optional: track loading

// //   useEffect(() => {
// //     fetch("http://localhost:5000/subjects")
// //       .then((res) => {
// //         if (!res.ok) throw new Error("Network response was not ok");
// //         return res.json();
// //       })
// //       .then((data) => {
// //         setSubjects(data);
// //         setLoading(false);
// //       })
// //       .catch((err) => {
// //         console.error("Failed to fetch subjects:", err);
// //         setError("Failed to fetch subjects from server");
// //         setLoading(false);
// //       });
// //   }, []);

// //   if (loading) return <p>Loading...</p>;
// //   if (error) return <p className="text-red-600">{error}</p>;

// //   return (
// //     <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
// //       <div className="bg-white p-6 rounded-lg shadow-lg">
// //         <h3 className="text-xl font-semibold">Total Subjects</h3>
// //         <p className="text-3xl font-bold">{subjects.length}</p>
// //       </div>
// //     </div>
// //   );
// // }

// // export default Dashboard;

// import { useState, useEffect } from "react";

// function Dashboard({ user }) {
//   const [subjects, setSubjects] = useState([]);
//   const [error, setError] = useState(null);
//   const [loading, setLoading] = useState(true);
//   const [selectedStudentId, setSelectedStudentId] = useState(""); // For admin

//   useEffect(() => {
//     let url = "";

//     if (user.role === "admin") {
//       // Admin can optionally select a student or see all subjects
//       url = selectedStudentId
//         ? `http://localhost:5000/studentSubjects/${selectedStudentId}`
//         : "http://localhost:5000/subjects"; // All subjects
//     } else {
//       // Student sees only their subjects
//       url = `http://localhost:5000/studentSubjects/${user.id}`;
//     }

//     fetch(url)
//       .then((res) => {
//         if (!res.ok) throw new Error("Network response was not ok");
//         return res.json();
//       })
//       .then((data) => {
//         setSubjects(data);
//         setLoading(false);
//       })
//       .catch((err) => {
//         console.error("Failed to fetch subjects:", err);
//         setError("Failed to fetch subjects from server");
//         setLoading(false);
//       });
//   }, [user, selectedStudentId]);

//   if (loading) return <p>Loading...</p>;
//   if (error) return <p className="text-red-600">{error}</p>;

//   return (
//     <div>
//       {user.role === "admin" && (
//         <div className="mb-4">
//           <label className="mr-2">Select Student:</label>
//           <input
//             type="text"
//             placeholder="Student ID"
//             value={selectedStudentId}
//             onChange={(e) => setSelectedStudentId(e.target.value)}
//             className="border px-2 py-1 rounded"
//           />
//         </div>
//       )}

//       <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
//         <div className="bg-white p-6 rounded-lg shadow-lg">
//           <h3 className="text-xl font-semibold">
//             {user.role === "admin" ? "Subjects" : "My Subjects"}
//           </h3>
//           <p className="text-3xl font-bold">{subjects.length}</p>
//         </div>
//       </div>

//       {subjects.length > 0 && (
//         <div className="mt-4">
//           <h4 className="font-semibold">Subjects List:</h4>
//           <ul className="list-disc pl-5">
//             {subjects.map((sub) => (
//               <li key={sub.subject_code}>{sub.subject_name}</li>
//             ))}
//           </ul>
//         </div>
//       )}
//     </div>
//   );
// }

// export default Dashboard;

// import { useState, useEffect } from "react";

// function Dashboard({ user }) {
//   const [subjects, setSubjects] = useState([]);
//   const [error, setError] = useState(null);
//   const [loading, setLoading] = useState(true);

//   useEffect(() => {
//     let url = "";

//     if (user.role === "admin") {
//       // Admin sees all subjects
//       url = "http://localhost:5000/subjects";
//     } else {
//       // Student sees only their subjects
//       url = `http://localhost:5000/studentSubjects/${user.id}`;
//     }

//     fetch(url)
//       .then((res) => {
//         if (!res.ok) throw new Error("Network response was not ok");
//         return res.json();
//       })
//       .then((data) => {
//         setSubjects(data);
//         setLoading(false);
//       })
//       .catch((err) => {
//         console.error("Failed to fetch subjects:", err);
//         setError("Failed to fetch subjects from server");
//         setLoading(false);
//       });
//   }, [user]);

//   if (loading) return <p>Loading...</p>;
//   if (error) return <p className="text-red-600">{error}</p>;

//   return (
//     <div>
//       <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
//         <div className="bg-white p-6 rounded-lg shadow-lg">
//           <h3 className="text-xl font-semibold">
//             {user.role === "admin" ? "All Subjects" : "My Subjects"}
//           </h3>
//           <p className="text-3xl font-bold">{subjects.length}</p>
//         </div>
//       </div>

//       {subjects.length > 0 && (
//         <div className="mt-4">
//           <h4 className="font-semibold">Subjects List:</h4>
//           <ul className="list-disc pl-5">
//             {subjects.map((sub) => (
//               <li key={sub.subject_code}>{sub.subject_name}</li>
//             ))}
//           </ul>
//         </div>
//       )}
//     </div>
//   );
// }

// export default Dashboard;
import { useState, useEffect } from "react";

function Dashboard({ user }) {
  const [subjects, setSubjects] = useState([]);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let url = "";

    if (user.role === "admin") {
      // Admin sees all subjects
      url = "http://localhost:5000/subjects";
    } else {
      // Student sees only their registered subjects
      url = `http://localhost:5000/studentSubjects/${user.id}`;
    }

    fetch(url)
      .then((res) => {
        if (!res.ok) throw new Error("Network response was not ok");
        return res.json();
      })
      .then((data) => {
        setSubjects(data);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Failed to fetch subjects:", err);
        setError("Failed to fetch subjects from server");
        setLoading(false);
      });
  }, [user]);

  if (loading) return <p>Loading...</p>;
  if (error) return <p className="text-red-600">{error}</p>;

  return (
    <div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-lg shadow-lg">
          <h3 className="text-xl font-semibold">
            {user.role === "admin" ? "All Subjects" : "My Subjects"}
          </h3>
          <p className="text-3xl font-bold">{subjects.length}</p>
        </div>
      </div>

      {subjects.length > 0 && (
        <div className="mt-4">
          <h4 className="font-semibold">Subjects List:</h4>
          <ul className="list-disc pl-5">
            {subjects.map((sub) => (
              <li key={sub.subject_code}>{sub.subject_name}</li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}

export default Dashboard;
