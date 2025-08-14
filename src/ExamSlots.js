import { useState } from 'react';

function ExamSlots() {
  const [slots, setSlots] = useState([]);
  const [newSlot, setNewSlot] = useState({
    slot_date: '',
    start_time: '',
    end_time: '',
    slot_type: 'EXAM'
  });

  const handleInputChange = (e) => {
    setNewSlot({ ...newSlot, [e.target.name]: e.target.value });
  };

  const handleAddSlot = () => {
    setSlots([...slots, { ...newSlot, id: slots.length + 1 }]);
    setNewSlot({ slot_date: '', start_time: '', end_time: '', slot_type: 'EXAM' });
  };

  return (
    <div className="bg-white p-6 rounded-lg shadow-lg">
      <h2 className="text-2xl font-bold text-gray-800 mb-6">Manage Exam Slots</h2>
      <div className="mb-6 bg-gray-50 p-4 rounded-lg">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <input
            type="date"
            name="slot_date"
            value={newSlot.slot_date}
            onChange={handleInputChange}
            className="p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          <input
            type="time"
            name="start_time"
            value={newSlot.start_time}
            onChange={handleInputChange}
            className="p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          <input
            type="time"
            name="end_time"
            value={newSlot.end_time}
            onChange={handleInputChange}
            className="p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          <select
            name="slot_type"
            value={newSlot.slot_type}
            onChange={handleInputChange}
            className="p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="EXAM">Exam</option>
            <option value="STUDY">Study</option>
          </select>
          <button
            onClick={handleAddSlot}
            className="bg-blue-600 text-white p-3 rounded-lg hover:bg-blue-700 transition-colors"
          >
            Add Slot
          </button>
        </div>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full border-collapse">
          <thead>
            <tr className="bg-gray-200">
              <th className="p-4 text-left text-gray-700">Date</th>
              <th className="p-4 text-left text-gray-700">Start Time</th>
              <th className="p-4 text-left text-gray-700">End Time</th>
              <th className="p-4 text-left text-gray-700">Type</th>
            </tr>
          </thead>
          <tbody>
            {slots.map((slot) => (
              <tr key={slot.id} className="border-b hover:bg-gray-50">
                <td className="p-4">{slot.slot_date}</td>
                <td className="p-4">{slot.start_time}</td>
                <td className="p-4">{slot.end_time}</td>
                <td className="p-4">{slot.slot_type}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default ExamSlots;