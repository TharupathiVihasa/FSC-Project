import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Login from './components/Login';
import AdminDashboard from './components/AdminDashboard';
import ExamScheduling from './components/ExamScheduling';
import StudentManagement from './components/StudentManagement';
import ResourceAllocation from './components/ResourceAllocation';
import AdminNotifications from './components/AdminNotifications';
import Reporting from './components/Reporting';
import StudentDashboard from './components/StudentDashboard';
import StudentNotifications from './components/StudentNotifications';
import FacultyDashboard from './components/FacultyDashboard';

function App() {
  const [currentUser, setCurrentUser] = useState(null);

  return (
    <Router>
      <Routes>
        <Route path="/admin-login" element={<Login role="Admin" setCurrentUser={setCurrentUser} />} />
        <Route
          path="/admin-dashboard"
          element={currentUser?.role === 'Admin' ? <AdminDashboard /> : <Navigate to="/admin-login" />}
        />
        <Route
          path="/admin-scheduling"
          element={currentUser?.role === 'Admin' ? <ExamScheduling /> : <Navigate to="/admin-login" />}
        />
        <Route
          path="/admin-students"
          element={currentUser?.role === 'Admin' ? <StudentManagement /> : <Navigate to="/admin-login" />}
        />
        <Route
          path="/admin-resources"
          element={currentUser?.role === 'Admin' ? <ResourceAllocation /> : <Navigate to="/admin-login" />}
        />
        <Route
          path="/admin-notifications"
          element={currentUser?.role === 'Admin' ? <AdminNotifications /> : <Navigate to="/admin-login" />}
        />
        <Route
          path="/admin-reports"
          element={currentUser?.role === 'Admin' ? <Reporting /> : <Navigate to="/admin-login" />}
        />
        <Route path="/student-login" element={<Login role="Student" setCurrentUser={setCurrentUser} />} />
        <Route
          path="/student-dashboard"
          element={currentUser?.role === 'Student' ? <StudentDashboard /> : <Navigate to="/student-login" />}
        />
        <Route
          path="/student-notifications"
          element={currentUser?.role === 'Student' ? <StudentNotifications /> : <Navigate to="/student-login" />}
        />
        <Route path="/faculty-login" element={<Login role="Faculty" setCurrentUser={setCurrentUser} />} />
        <Route
          path="/faculty-dashboard"
          element={currentUser?.role === 'Faculty' ? <FacultyDashboard /> : <Navigate to="/faculty-login" />}
        />
        <Route path="*" element={<Navigate to="/admin-login" />} />
      </Routes>
    </Router>
  );
}

export default App;