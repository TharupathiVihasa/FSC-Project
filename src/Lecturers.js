import { useState } from 'react';

function Lecturers() {
  const [lecturers, setLecturers] = useState([]);
  const [newLecturer, setNewLecturer] = useState({
    employee_id: '',
    name: '',
    email: '',
    department: ''
  });

  const handleInputChange = (e) => {
    setNewLecturer({ ...newLecturer, [e.target.name]: e.target.value });
  };

  const handleAddLecturer = () => {
    setLecturers([...lecturers, { ...newLecturer, id: lecturers.length + 1 }]);
    setNewLecturer({ employee_id: '', name: '', email: '', department: '' });
  };

  return (
    <div className="bg-white p-6 rounded-lg shadow-lg">
      <h2 className="text-2xl font-bold text-gray-800 mb-6">Manage Lecturers</h2>
      <div className="mb-6 bg-gray-50 p-4 rounded-lg">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <input
            type="text"
            name="employee_id"
            value={newLecturer.employee_id}
            onChange={handleInputChange}
            placeholder="Employee ID"
            className="p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          <input
            type="text"
            name="name"
            value={newLecturer.name}
            onChange={handleInputChange}
            placeholder="Name"
            className="p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          <input
            type="email"
            name="email"
            value={newLecturer.email}
            onChange={handleInputChange}
            placeholder="Email"
            className="p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          <input
            type="text"
            name="department"
            value={newLecturer.department}
            onChange={handleInputChange}
            placeholder="Department"
            className="p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          <button
            onClick={handleAddLecturer}
            className="bg-blue-600 text-white p-3 rounded-lg hover:bg-blue-700 transition-colors"
          >
            Add Lecturer
          </button>
        </div>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full border-collapse">
          <thead>
            <tr className="bg-gray-200">
              <th className="p-4 text-left text-gray-700">Employee ID</th>
              <th className="p-4 text-left text-gray-700">Name</th>
              <th className="p-4 text-left text-gray-700">Email</th>
              <th className="p-4 text-left text-gray-700">Department</th>
            </tr>
          </thead>
          <tbody>
            {lecturers.map((lecturer) => (
              <tr key={lecturer.id} className="border-b hover:bg-gray-50">
                <td className="p-4">{lecturer.employee_id}</td>
                <td className="p-4">{lecturer.name}</td>
                <td className="p-4">{lecturer.email}</td>
                <td className="p-4">{lecturer.department}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default Lecturers;