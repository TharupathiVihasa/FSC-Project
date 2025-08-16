import { useState, useEffect } from "react";

function Dashboard({ user }) {
  const [subjects, setSubjects] = useState([]);
  const [error, setError] = useState(null); // track errors
  const [loading, setLoading] = useState(true); // optional: track loading

  useEffect(() => {
    fetch("http://localhost:5000/subjects")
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
  }, []);

  if (loading) return <p>Loading...</p>;
  if (error) return <p className="text-red-600">{error}</p>;

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      <div className="bg-white p-6 rounded-lg shadow-lg">
        <h3 className="text-xl font-semibold">Total Subjects</h3>
        <p className="text-3xl font-bold">{subjects.length}</p>
      </div>
    </div>
  );
}

export default Dashboard;
