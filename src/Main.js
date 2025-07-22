import React from 'react';
import './main.css';

const Main = () => {
  return (
    <div className="form-container">
      <label>Department:</label>
      <input type="text" placeholder="Enter department" />

      <label>Year:</label>
      <input type="text" placeholder="Enter year" />

      <label>Semester:</label>
      <input type="text" placeholder="Enter semester" />

      <div className="buttons">
        <button onClick={() => alert('Display Timetable')}>Display</button>
        <button onClick={() => alert('Download Timetable')}>Download</button>
      </div>
    </div>
  );
};

export default Main;
