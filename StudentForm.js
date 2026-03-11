import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

function StudentForm({ addStudent }) {
  const [name, setName] = useState('');
  const [rollNo, setRollNo] = useState('');
  const [subject, setSubject] = useState('Cryptography');
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    addStudent({ name, rollNo, subject });
    alert("Data Saved Successfully!");
    navigate('/admin-dashboard'); // Seedha Admin page par check karne bhej do
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-[80vh]">
      <div className="bg-white p-8 rounded-2xl shadow-2xl w-full max-w-md border border-gray-100">
        <h2 className="text-2xl font-bold mb-6 text-blue-800">Backlog Registration</h2>
        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1">Full Name</label>
            <input 
              required 
              type="text" 
              value={name} 
              onChange={(e) => setName(e.target.value)} 
              className="w-full p-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none" 
              placeholder="e.g. Rahul Kumar"
            />
          </div>
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1">Roll Number</label>
            <input 
              required 
              type="text" 
              value={rollNo} 
              onChange={(e) => setRollNo(e.target.value)} 
              className="w-full p-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none"
              placeholder="e.g. 2021CS01"
            />
          </div>
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1">Subject</label>
            <select 
              value={subject} 
              onChange={(e) => setSubject(e.target.value)} 
              className="w-full p-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none"
            >
              <option>Cryptography</option>
              <option>IoT</option>
              <option>Python Programming</option>
              <option>Data Science</option>
            </select>
          </div>
          <button type="submit" className="w-full bg-blue-600 text-white py-3 rounded-xl font-bold hover:bg-blue-700 shadow-lg transition-all transform hover:scale-[1.02]">
            Submit Application
          </button>
        </form>
      </div>
    </div>
  );
}

export default StudentForm;