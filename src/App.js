import { useState } from 'react';
import Dashboard from './Dashboard';
import Subjects from './Subjects';
import Halls from './Halls';
import Lecturers from './Lecturers';
import ExamSlots from './ExamSlots';
import Timetable from './Timetable';

function App() {
  const [activeTab, setActiveTab] = useState('dashboard');

  return (
    <div className="flex h-screen bg-gray-100">
      {/* Sidebar */}
      <aside className="w-64 bg-blue-800 text-white p-4 space-y-4">
        <h1 className="text-2xl font-bold mb-6">Exam Timetable</h1>
        <nav>
          <button
            onClick={() => setActiveTab('dashboard')}
            className={`w-full text-left p-2 rounded-lg ${activeTab === 'dashboard' ? 'bg-blue-700' : 'hover:bg-blue-700'}`}
          >
            Dashboard
          </button>
          <button
            onClick={() => setActiveTab('subjects')}
            className={`w-full text-left p-2 rounded-lg ${activeTab === 'subjects' ? 'bg-blue-700' : 'hover:bg-blue-700'}`}
          >
            Subjects
          </button>
          <button
            onClick={() => setActiveTab('halls')}
            className={`w-full text-left p-2 rounded-lg ${activeTab === 'halls' ? 'bg-blue-700' : 'hover:bg-blue-700'}`}
          >
            Halls
          </button>
          <button
            onClick={() => setActiveTab('lecturers')}
            className={`w-full text-left p-2 rounded-lg ${activeTab === 'lecturers' ? 'bg-blue-700' : 'hover:bg-blue-700'}`}
          >
            Lecturers
          </button>
          <button
            onClick={() => setActiveTab('slots')}
            className={`w-full text-left p-2 rounded-lg ${activeTab === 'slots' ? 'bg-blue-700' : 'hover:bg-blue-700'}`}
          >
            Exam Slots
          </button>
          <button
            onClick={() => setActiveTab('timetable')}
            className={`w-full text-left p-2 rounded-lg ${activeTab === 'timetable' ? 'bg-blue-700' : 'hover:bg-blue-700'}`}
          >
            Timetable
          </button>
        </nav>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-6 overflow-y-auto">
        {activeTab === 'dashboard' && <Dashboard />}
        {activeTab === 'subjects' && <Subjects />}
        {activeTab === 'halls' && <Halls />}
        {activeTab === 'lecturers' && <Lecturers />}
        {activeTab === 'slots' && <ExamSlots />}
        {activeTab === 'timetable' && <Timetable />}
      </main>
    </div>
  );
}

export default App;