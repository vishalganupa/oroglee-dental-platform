import React, { useState, useEffect } from 'react';
import apiService from '../services/api';
import DentistCard from './DentistCard';
import BookingModal from './BookingModal';
import LoadingSpinner from './LoadingSpinner';

const DentistList = () => {
  const [dentists, setDentists] = useState([]);
  const [filteredDentists, setFilteredDentists] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [selectedDentist, setSelectedDentist] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [locationFilter, setLocationFilter] = useState('');

  useEffect(() => {
    fetchDentists();
  }, []);

  useEffect(() => {
    filterDentists();
  }, [searchTerm, locationFilter, dentists]);

  const fetchDentists = async () => {
    try {
      setLoading(true);
      const response = await apiService.getAllDentists();
      setDentists(response.data);
      setFilteredDentists(response.data);
      setError(null);
    } catch (err) {
      setError(err.message || 'Failed to fetch dentists');
    } finally {
      setLoading(false);
    }
  };

  const filterDentists = () => {
    let filtered = dentists;

    if (searchTerm) {
      filtered = filtered.filter(dentist =>
        dentist.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        dentist.specialization.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    if (locationFilter) {
      filtered = filtered.filter(dentist =>
        dentist.location.toLowerCase().includes(locationFilter.toLowerCase())
      );
    }

    setFilteredDentists(filtered);
  };

  const locations = [...new Set(dentists.map(d => d.location))];

  if (loading) {
    return <LoadingSpinner message="Finding the best dentists for you..." />;
  }

  if (error) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-16">
        <div className="bg-red-50 border border-red-200 rounded-lg p-8 text-center">
          <span className="text-6xl mb-4 block">😞</span>
          <h3 className="text-xl font-bold text-red-800 mb-2">Oops! Something went wrong</h3>
          <p className="text-red-600 mb-4">{error}</p>
          <button onClick={fetchDentists} className="btn-primary">
            Try Again
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <div className="text-center mb-12 animate-fade-in">
        <h1 className="text-4xl md:text-5xl font-bold text-gray-800 mb-4">
          Find Your Perfect Dentist
        </h1>
        <p className="text-xl text-gray-600">
          Choose from our experienced dental professionals
        </p>
      </div>

      <div className="mb-8 bg-white rounded-xl shadow-md p-6 animate-slide-up">
        <div className="grid md:grid-cols-2 gap-4">
          <div>
            <label className="label">Search by name or specialization</label>
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="input-field"
              placeholder="Search dentists..."
            />
          </div>

          <div>
            <label className="label">Filter by location</label>
            <select
              value={locationFilter}
              onChange={(e) => setLocationFilter(e.target.value)}
              className="input-field"
            >
              <option value="">All Locations</option>
              {locations.map(location => (
                <option key={location} value={location}>{location}</option>
              ))}
            </select>
          </div>
        </div>

        <div className="mt-4 text-sm text-gray-600">
          Showing <strong>{filteredDentists.length}</strong> of <strong>{dentists.length}</strong> dentists
        </div>
      </div>

      {filteredDentists.length > 0 ? (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredDentists.map((dentist) => (
            <DentistCard
              key={dentist._id}
              dentist={dentist}
              onBookAppointment={setSelectedDentist}
            />
          ))}
        </div>
      ) : (
        <div className="text-center py-16">
          <span className="text-6xl mb-4 block">🔍</span>
          <h3 className="text-2xl font-bold text-gray-800 mb-2">No dentists found</h3>
          <p className="text-gray-600">Try adjusting your search filters</p>
        </div>
      )}

      {selectedDentist && (
        <BookingModal
          dentist={selectedDentist}
          onClose={() => setSelectedDentist(null)}
        />
      )}
    </div>
  );
};

export default DentistList;