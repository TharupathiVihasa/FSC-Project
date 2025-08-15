import { useState, useEffect } from 'react';

function Lecturers() {
  const [lecturers, setLecturers] = useState([]);
  const [newLecturer, setNewLecturer] = useState({ employee_id: '', name: '', email: '', department: '' });

  useEffect(() => {
    fetch('http://localhost:5000/lecturers')
      .then(res => res.json())
      .then(data => setLecturers(data));
  }, []);

  const handleInputChange = (e) => {
    setNewLecturer({ ...newLecturer, [e.target.name]: e.target.value });
  };

  const handleAddLecturer = () => {
    fetch('http://localhost:5000/lecturers', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(newLecturer)
    })
      .then(res => res.json())
      .then(data => {
        setLecturers([...lecturers, { ...newLecturer, lecturer_id: data.id }]);
        setNewLecturer({ employee_id: '', name: '', email: '', department: '' });
      });
  };

  return (
    <div className="bg-white p-6 rounded-lg shadow-lg">
      <h2 className="text-2xl font-bold text-gray-800 mb-6">Manage Lecturers</h2>
      <div className="mb-6 bg-gray-50 p-4 rounded-lg">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <input type="text" name="employee_id" value={newLecturer.employee_id} onChange={handleInputChange} placeholder="Employee ID" className="p-3 border rounded-lg"/>
          <input type="text" name="name" value={newLecturer.name} onChange={handleInputChange} placeholder="Name" className="p-3 border rounded-lg"/>
          <input type="email" name="email" value={newLecturer.email} onChange={handleInputChange} placeholder="Email" className="p-3 border rounded-lg"/>
          <input type="text" name="department" value={newLecturer.department} onChange={handleInputChange} placeholder="Department" className="p-3 border rounded-lg"/>
          <button onClick={handleAddLecturer} className="bg-blue-600 text-white p-3 rounded-lg hover:bg-blue-700">Add Lecturer</button>
        </div>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full border-collapse">
          <thead>
            <tr className="bg-gray-200">
              <th className="p-4 text-left">Employee ID</th>
              <th className="p-4 text-left">Name</th>
              <th className="p-4 text-left">Email</th>
              <th className="p-4 text-left">Department</th>
            </tr>
          </thead>
          <tbody>
            {lecturers.map(l => (
              <tr key={l.lecturer_id} className="border-b hover:bg-gray-50">
                <td className="p-4">{l.employee_id}</td>
                <td className="p-4">{l.name}</td>
                <td className="p-4">{l.email}</td>
                <td className="p-4">{l.department}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default Lecturers;
