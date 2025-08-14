function Dashboard() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      <div className="bg-white p-6 rounded-lg shadow-lg hover:shadow-xl transition-shadow">
        <h3 className="text-xl font-semibold text-blue-800 mb-2">Total Subjects</h3>
        <p className="text-3xl font-bold text-gray-900">24</p>
      </div>
      <div className="bg-white p-6 rounded-lg shadow-lg hover:shadow-xl transition-shadow">
        <h3 className="text-xl font-semibold text-green-700 mb-2">Available Halls</h3>
        <p className="text-3xl font-bold text-gray-900">12</p>
      </div>
      <div className="bg-white p-6 rounded-lg shadow-lg hover:shadow-xl transition-shadow">
        <h3 className="text-xl font-semibold text-yellow-600 mb-2">Scheduled Exams</h3>
        <p className="text-3xl font-bold text-gray-900">18</p>
      </div>
    </div>
  );
}

export default Dashboard;