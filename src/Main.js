import React, { useState } from 'react';
import './main.css';
import background from './Background.jpg'; // Import image
import logo from './logo.jpg'; // adjust the path as needed

const Main = () => {
  const [Course, setCourse] = useState('');
  const [department, setDepartment] = useState('');
  const [semester, setSemester] = useState('');

  return (
    <div className="main-container">
      <div className="background-image"></div>

      <div className="header">
        <img src={logo} alt="University Logo" className="logo" />
      </div>

      <div className="form-container">
        <label>Course</label>
        <select value={Course} onChange={(e) => setCourse(e.target.value)}>
          <option value=""disabled>-- Select Course --</option>
          <option value="Physical Science">Physical Science</option>
          <option value="Computer Science">Computer Science</option>
          <option value="Bio Science">Bio Science</option>
          <option value="FMIS Science">FMIS Science</option>
        </select>

        <label>Year:</label>
        <input type="text" placeholder="Enter year" />

        <label>Semester:</label>
        <select value={semester} onChange={(e) => setSemester(e.target.value)}>
          <option value=""disabled>-- Select Semester --</option>
          <option value="1">Semester 1</option>
          <option value="2">Semester 2</option>
        </select>

        <div className="buttons">
          <button onClick={() => alert('Display Timetable')}>Display</button>
          <button onClick={() => alert('Download Timetable')}>Download</button>
        </div>
      </div>
    </div>
  );
};

export default Main;
