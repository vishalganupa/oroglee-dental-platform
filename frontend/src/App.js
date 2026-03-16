import React, { useState } from 'react';
import Navbar from './components/Navbar';
import DentistList from './components/DentistList';
import AdminPanel from './components/AdminPanel';

function App() {
  const [currentPage, setCurrentPage] = useState('dentists');

  // Temporary seed function
  const handleSeed = async () => {
    try {
      const response = await fetch('http://localhost:5000/api/seed', {
        method: 'POST'
      });
      const data = await response.json();
      alert(data.message);
      window.location.reload(); // Reload to show dentists
    } catch (error) {
      alert('Error seeding database: ' + error.message);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar currentPage={currentPage} setCurrentPage={setCurrentPage} />

      {/* Temporary Seed Button */}
      <div className="max-w-7xl mx-auto px-4 py-4">
        <button 
          onClick={handleSeed}
          className="bg-green-500 text-white px-6 py-3 rounded-lg hover:bg-green-600 transition-all font-semibold"
        >
          🌱 Seed Database (Click if no dentists showing)
        </button>
      </div>

      <main className="min-h-[calc(100vh-64px)]">
        {currentPage === 'dentists' ? <DentistList /> : <AdminPanel />}
      </main>

      <footer className="bg-gradient-to-r from-primary-600 to-secondary-600 text-white py-8 mt-16">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <p className="text-lg font-semibold mb-2">© 2024 OroGlee - Dentist Appointment Booking Platform</p>
          <p className="text-primary-100">Your smile is our priority 🦷✨</p>
        </div>
      </footer>
    </div>
  );
}

export default App;