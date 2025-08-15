import { useState, useEffect } from 'react';

function Halls() {
  const [halls, setHalls] = useState([]);
  const [newHall, setNewHall] = useState({ hall_name: '', capacity: '', building: '' });

  useEffect(() => {
    fetch('http://localhost:5000/halls')
      .then(res => res.json())
      .then(data => setHalls(data));
  }, []);

  const handleInputChange = (e) => {
    setNewHall({ ...newHall, [e.target.name]: e.target.value });
  };

  const handleAddHall = () => {
    fetch('http://localhost:5000/halls', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(newHall)
    })
      .then(res => res.json())
      .then(data => {
        setHalls([...halls, { ...newHall, hall_id: data.id }]);
        setNewHall({ hall_name: '', capacity: '', building: '' });
      });
  };

  return (
    <div className="bg-white p-6 rounded-lg shadow-lg">
      <h2 className="text-2xl font-bold text-gray-800 mb-6">Manage Halls</h2>
      <div className="mb-6 bg-gray-50 p-4 rounded-lg">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <input type="text" name="hall_name" value={newHall.hall_name} onChange={handleInputChange} placeholder="Hall Name" className="p-3 border rounded-lg"/>
          <input type="number" name="capacity" value={newHall.capacity} onChange={handleInputChange} placeholder="Capacity" className="p-3 border rounded-lg"/>
          <input type="text" name="building" value={newHall.building} onChange={handleInputChange} placeholder="Building" className="p-3 border rounded-lg"/>
          <button onClick={handleAddHall} className="bg-blue-600 text-white p-3 rounded-lg hover:bg-blue-700">Add Hall</button>
        </div>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full border-collapse">
          <thead>
            <tr className="bg-gray-200">
              <th className="p-4 text-left">Name</th>
              <th className="p-4 text-left">Capacity</th>
              <th className="p-4 text-left">Building</th>
            </tr>
          </thead>
          <tbody>
            {halls.map(hall => (
              <tr key={hall.hall_id} className="border-b hover:bg-gray-50">
                <td className="p-4">{hall.hall_name}</td>
                <td className="p-4">{hall.capacity}</td>
                <td className="p-4">{hall.building}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default Halls;
