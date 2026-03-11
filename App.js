import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import LoginPage from './Login'; 
import StudentForm from './StudentForm';
import AdminDashboard from './AdminDashboard';

function App() {
  // Browser ki memory se data load karna
  const [students, setStudents] = useState(() => {
    const savedData = localStorage.getItem('studentsList');
    return savedData ? JSON.parse(savedData) : [];
  });

  // Jab bhi list badle, auto-save karna
  useEffect(() => {
    localStorage.setItem('studentsList', JSON.stringify(students));
  }, [students]);

  const addStudent = (newStudent) => {
    setStudents([...students, newStudent]);
  };

  return (
    <Router>
      <div className="min-h-screen bg-gray-50">
        {/* Navigation Bar */}
        <nav className="bg-blue-900 p-4 text-white flex justify-between items-center shadow-lg">
          <Link to="/" className="text-xl font-bold tracking-tight">COLLEGE PORTAL</Link>
          <div className="space-x-6 text-sm font-medium">
            <Link to="/" className="hover:text-blue-200">Home</Link>
            <Link to="/student-home" className="hover:text-blue-200">Registration</Link>
            <Link to="/admin-dashboard" className="hover:text-blue-200">Admin</Link>
          </div>
        </nav>

        <div className="container mx-auto py-8 px-4">
          <Routes>
            <Route path="/" element={<LoginPage />} />
            <Route path="/student-home" element={<StudentForm addStudent={addStudent} />} />
            <Route path="/admin-dashboard" element={<AdminDashboard students={students} setStudents={setStudents} />} />
          </Routes>
        </div>
      </div>
    </Router>
  );
}

export default App;