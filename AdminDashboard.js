import React from 'react';

function AdminDashboard({ students, setStudents }) {
  const deleteStudent = (index) => {
    if (window.confirm("Delete this record?")) {
      const newList = students.filter((_, i) => i !== index);
      setStudents(newList);
    }
  };

  return (
    <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
      <div className="p-6 bg-gray-800 text-white flex justify-between items-center">
        <h2 className="text-xl font-bold">Registered Students ({students.length})</h2>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full text-left">
          <thead className="bg-gray-100 text-gray-600 uppercase text-xs font-bold">
            <tr>
              <th className="p-4">Student Name</th>
              <th className="p-4">Roll Number</th>
              <th className="p-4">Subject</th>
              <th className="p-4 text-center">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {students.length === 0 ? (
              <tr>
                <td colSpan="4" className="p-20 text-center text-gray-400 italic">No records found.</td>
              </tr>
            ) : (
              students.map((std, index) => (
                <tr key={index} className="hover:bg-blue-50 transition-colors">
                  <td className="p-4 font-medium text-gray-800">{std.name}</td>
                  <td className="p-4 text-gray-600">{std.rollNo}</td>
                  <td className="p-4 text-gray-600">{std.subject}</td>
                  <td className="p-4 text-center">
                    <button 
                      onClick={() => deleteStudent(index)}
                      className="bg-red-500 text-white px-4 py-1 rounded-lg hover:bg-red-600 text-sm shadow-sm"
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default AdminDashboard;