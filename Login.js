import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

function LoginPage() {
  const navigate = useNavigate();
  const [adminPass, setAdminPass] = useState('');
  const [showPassField, setShowPassField] = useState(false);

  const handleAdminLogin = () => {
    if (!showPassField) {
      setShowPassField(true);
    } else {
      if (adminPass === "admin123") {
        navigate('/admin-dashboard');
      } else {
        alert("Galat Password! Try again.");
        setAdminPass('');
      }
    }
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-[70vh]">
      <div className="bg-white p-10 rounded-3xl shadow-2xl w-full max-w-sm border border-gray-100 text-center">
        <h1 className="text-3xl font-black text-blue-900 mb-2">Welcome</h1>
        <p className="text-gray-400 mb-8 font-medium">Please select your portal</p>
        
        <div className="space-y-4">
          <button 
            onClick={() => navigate('/student-home')}
            className="w-full bg-blue-600 text-white py-4 rounded-2xl font-bold hover:bg-blue-700 shadow-lg transition-transform hover:scale-105"
          >
            Student Portal
          </button>

          <div className="pt-6 border-t border-gray-100">
            {showPassField && (
              <input 
                type="password" 
                placeholder="Admin Password"
                value={adminPass}
                onChange={(e) => setAdminPass(e.target.value)}
                className="w-full p-3 mb-3 border border-gray-300 rounded-xl outline-none focus:ring-2 focus:ring-green-500 text-center"
              />
            )}
            <button 
              onClick={handleAdminLogin}
              className="w-full bg-green-500 text-white py-4 rounded-2xl font-bold hover:bg-green-600 shadow-lg transition-transform hover:scale-105"
            >
              {showPassField ? "Login to Admin" : "Admin Dashboard"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default LoginPage;