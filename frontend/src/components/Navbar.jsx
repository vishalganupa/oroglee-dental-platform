import React from 'react';

const Navbar = ({ currentPage, setCurrentPage }) => {
  return (
    <nav className="bg-gradient-to-r from-primary-600 to-secondary-600 shadow-lg sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center space-x-3">
            <span className="text-3xl">🦷</span>
            <div>
              <h1 className="text-white text-2xl font-bold">OroGlee</h1>
              <p className="text-primary-100 text-xs">Dental Care Platform</p>
            </div>
          </div>

          <div className="flex space-x-4">
            <button
              onClick={() => setCurrentPage('dentists')}
              className={`px-4 py-2 rounded-lg font-medium transition-all duration-300 ${
                currentPage === 'dentists'
                  ? 'bg-white text-primary-600 shadow-md'
                  : 'text-white hover:bg-white/20'
              }`}
            >
              Find Dentists
            </button>
            <button
              onClick={() => setCurrentPage('admin')}
              className={`px-4 py-2 rounded-lg font-medium transition-all duration-300 ${
                currentPage === 'admin'
                  ? 'bg-white text-primary-600 shadow-md'
                  : 'text-white hover:bg-white/20'
              }`}
            >
              Admin Panel
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;