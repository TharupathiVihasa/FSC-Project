function Dashboard({ user, subjects = [], halls = [], exams = [] }) {
  return (
    <div
      className="min-h-screen p-6 bg-cover bg-center"
      // style={{
      //   backgroundImage: `url(${background})`,
      //   backgroundSize: 'cover',
      //   backgroundPosition: 'center',
      //   backgroundRepeat: 'no-repeat',
      // }}
    >
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        
        <div className="bg-white bg-opacity-80 p-6 rounded-lg shadow-lg hover:shadow-xl transition-shadow">
          <h3 className="text-xl font-semibold text-blue-800 mb-2">Total Subjects</h3>
          <p className="text-3xl font-bold text-gray-900">
            {user?.role === "admin" 
              ? subjects.length 
              : subjects.filter(s => s.assignedTo === user?.username).length}
          </p>
        </div>

        <div className="bg-white bg-opacity-80 p-6 rounded-lg shadow-lg hover:shadow-xl transition-shadow">
          <h3 className="text-xl font-semibold text-green-700 mb-2">Available Halls</h3>
          <p className="text-3xl font-bold text-gray-900">{halls.length}</p>
        </div>

        <div className="bg-white bg-opacity-80 p-6 rounded-lg shadow-lg hover:shadow-xl transition-shadow">
          <h3 className="text-xl font-semibold text-yellow-600 mb-2">Scheduled Exams</h3>
          <p className="text-3xl font-bold text-gray-900">
            {user?.role === "admin" 
              ? exams.length 
              : exams.filter(e => e.students?.includes(user?.username)).length}
          </p>
        </div>

        <div className="col-span-full mt-6 bg-blue-100 bg-opacity-80 p-4 rounded-lg shadow-inner text-center">
          <p className="text-lg font-medium text-gray-800">
            Logged in as: <span className="font-bold">{user?.role?.toUpperCase() || "UNKNOWN"}</span>
          </p>
        </div>
      </div>
    </div>
  );
}
export default Dashboard;
