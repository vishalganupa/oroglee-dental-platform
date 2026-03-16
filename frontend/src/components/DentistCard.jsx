import React from 'react';

const DentistCard = ({ dentist, onBookAppointment }) => {
  return (
    <div className="card overflow-hidden group animate-fade-in hover:scale-105 transition-transform duration-300">
      <div className="relative h-64 overflow-hidden bg-gradient-to-br from-primary-500 to-secondary-500">
        <img
          src={dentist.photo}
          alt={dentist.name}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
          onError={(e) => {
            e.target.src = `https://ui-avatars.com/api/?name=${dentist.name}&background=667eea&color=fff&size=400`;
          }}
        />
        
        <div className="absolute top-4 right-4 bg-white px-3 py-1 rounded-full shadow-lg flex items-center space-x-1">
          <span className="text-yellow-500">⭐</span>
          <span className="font-bold text-gray-800">{dentist.rating}</span>
        </div>

        {dentist.available && (
          <div className="absolute top-4 left-4 bg-green-500 text-white px-3 py-1 rounded-full text-sm font-semibold shadow-lg">
            Available
          </div>
        )}
      </div>

      <div className="p-6">
        <h3 className="text-2xl font-bold text-gray-800 mb-2">{dentist.name}</h3>
        <p className="text-primary-600 font-semibold mb-1">{dentist.qualification}</p>
        <p className="text-gray-600 text-sm mb-4">🎯 {dentist.specialization}</p>

        <div className="inline-block bg-primary-50 text-primary-700 px-4 py-2 rounded-lg mb-4">
          <span className="font-bold">{dentist.experience}</span> years experience
        </div>

        <div className="space-y-2 mb-6 border-t pt-4">
          <div className="flex items-start space-x-2">
            <span className="text-gray-400 mt-1">🏥</span>
            <div>
              <p className="font-semibold text-gray-800">{dentist.clinicName}</p>
              <p className="text-sm text-gray-600">{dentist.address}</p>
            </div>
          </div>
          <div className="flex items-center space-x-2">
            <span className="text-gray-400">📍</span>
            <p className="text-sm text-gray-600">{dentist.location}</p>
          </div>
        </div>

        <button
          onClick={() => onBookAppointment(dentist)}
          className="btn-primary w-full"
        >
          Book Appointment
        </button>
      </div>
    </div>
  );
};

export default DentistCard;