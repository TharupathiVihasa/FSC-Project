import { useState } from 'react';

function Subjects() {
  const [subjects, setSubjects] = useState([]);
  const [newSubject, setNewSubject] = useState({
    subject_code: '',
    subject_name: '',
    year: '',
    semester: '',
    exam_duration: ''
  });

  const handleInputChange = (e) => {
    setNewSubject({ ...newSubject, [e.target.name]: e.target.value });
  };

  const handleAddSubject = () => {
    setSubjects([...subjects, { ...newSubject, id: subjects.length + 1 }]);
    setNewSubject({ subject_code: '', subject_name: '', year: '', semester: '', exam_duration: '' });
  };

  return (
    <div className="bg-white p-6 rounded-lg shadow-lg">
      <h2 className="text-2xl font-bold text-gray-800 mb-6">Manage Subjects</h2>
      <div className="mb-6 bg-gray-50 p-4 rounded-lg">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <input
            type="text"
            name="subject_code"
            value={newSubject.subject_code}
            onChange={handleInputChange}
            placeholder="Subject Code"
            className="p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          <input
            type="text"
            name="subject_name"
            value={newSubject.subject_name}
            onChange={handleInputChange}
            placeholder="Subject Name"
            className="p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          <input
            type="number"
            name="year"
            value={newSubject.year}
            onChange={handleInputChange}
            placeholder="Year"
            className="p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          <input
            type="number"
            name="semester"
            value={newSubject.semester}
            onChange={handleInputChange}
            placeholder="Semester"
            className="p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          <input
            type="number"
            name="exam_duration"
            value={newSubject.exam_duration}
            onChange={handleInputChange}
            placeholder="Duration (minutes)"
            className="p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          <button
            onClick={handleAddSubject}
            className="bg-blue-600 text-white p-3 rounded-lg hover:bg-blue-700 transition-colors"
          >
            Add Subject
          </button>
        </div>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full border-collapse">
          <thead>
            <tr className="bg-gray-200">
              <th className="p-4 text-left text-gray-700">Code</th>
              <th className="p-4 text-left text-gray-700">Name</th>
              <th className="p-4 text-left text-gray-700">Year</th>
              <th className="p-4 text-left text-gray-700">Semester</th>
              <th className="p-4 text-left text-gray-700">Duration</th>
            </tr>
          </thead>
          <tbody>
            {subjects.map((subject) => (
              <tr key={subject.id} className="border-b hover:bg-gray-50">
                <td className="p-4">{subject.subject_code}</td>
                <td className="p-4">{subject.subject_name}</td>
                <td className="p-4">{subject.year}</td>
                <td className="p-4">{subject.semester}</td>
                <td className="p-4">{subject.exam_duration}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default Subjects;