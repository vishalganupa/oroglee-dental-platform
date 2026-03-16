import React, { useState, useEffect } from 'react';
import apiService from '../services/api';
import LoadingSpinner from './LoadingSpinner';
import { formatDate } from '../utils/validation';

const AdminPanel = () => {
  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [filterStatus, setFilterStatus] = useState('');

  useEffect(() => {
    fetchAppointments();
  }, [filterStatus]);

  const fetchAppointments = async () => {
    try {
      setLoading(true);
      const params = filterStatus ? { status: filterStatus } : {};
      const response = await apiService.getAllAppointments(params);
      setAppointments(response.data);
      setError(null);
    } catch (err) {
      setError(err.message || 'Failed to fetch appointments');
    } finally {
      setLoading(false);
    }
  };

  const handleStatusChange = async (appointmentId, newStatus) => {
    try {
      await apiService.updateAppointmentStatus(appointmentId, newStatus);
      setAppointments(appointments.map(apt =>
        apt._id === appointmentId ? { ...apt, status: newStatus } : apt
      ));
    } catch (err) {
      alert('Failed to update status: ' + err.message);
    }
  };

  const handleDelete = async (appointmentId) => {
    if (!window.confirm('Are you sure you want to delete this appointment?')) {
      return;
    }

    try {
      await apiService.deleteAppointment(appointmentId);
      setAppointments(appointments.filter(apt => apt._id !== appointmentId));
    } catch (err) {
      alert('Failed to delete appointment: ' + err.message);
    }
  };

  const stats = appointments.reduce((acc, apt) => {
    acc[apt.status] = (acc[apt.status] || 0) + 1;
    return acc;
  }, {});

  const getStatusColor = (status) => {
    const colors = {
      'Booked': 'bg-blue-100 text-blue-800',
      'Completed': 'bg-green-100 text-green-800',
      'Cancelled': 'bg-red-100 text-red-800'
    };
    return colors[status] || 'bg-gray-100 text-gray-800';
  };

  if (loading && appointments.length === 0) {
    return <LoadingSpinner message="Loading appointments..." />;
  }

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <div className="mb-8 animate-fade-in">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between">
          <div>
            <h1 className="text-4xl font-bold text-gray-800 mb-2">Admin Panel</h1>
            <p className="text-gray-600">Manage all appointments</p>
          </div>
          <button
            onClick={fetchAppointments}
            className="mt-4 md:mt-0 btn-primary"
          >
            🔄 Refresh
          </button>
        </div>
      </div>

      <div className="grid md:grid-cols-4 gap-6 mb-8 animate-slide-up">
        <div className="bg-white rounded-xl shadow-md p-6 border-l-4 border-primary-500">
          <div className="text-3xl font-bold text-gray-800">{appointments.length}</div>
          <div className="text-gray-600 text-sm mt-1">Total Appointments</div>
        </div>
        <div className="bg-white rounded-xl shadow-md p-6 border-l-4 border-blue-500">
          <div className="text-3xl font-bold text-blue-600">{stats.Booked || 0}</div>
          <div className="text-gray-600 text-sm mt-1">Booked</div>
        </div>
        <div className="bg-white rounded-xl shadow-md p-6 border-l-4 border-green-500">
          <div className="text-3xl font-bold text-green-600">{stats.Completed || 0}</div>
          <div className="text-gray-600 text-sm mt-1">Completed</div>
        </div>
        <div className="bg-white rounded-xl shadow-md p-6 border-l-4 border-red-500">
          <div className="text-3xl font-bold text-red-600">{stats.Cancelled || 0}</div>
          <div className="text-gray-600 text-sm mt-1">Cancelled</div>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-md p-6 mb-8">
        <div className="flex items-center gap-4">
          <label className="label mb-0">Filter by Status:</label>
          <select
            value={filterStatus}
            onChange={(e) => setFilterStatus(e.target.value)}
            className="input-field max-w-xs"
          >
            <option value="">All Appointments</option>
            <option value="Booked">Booked</option>
            <option value="Completed">Completed</option>
            <option value="Cancelled">Cancelled</option>
          </select>
        </div>
      </div>

      {error && (
        <div className="bg-red-50 border border-red-200 rounded-lg p-4 mb-8">
          <p className="text-red-600">{error}</p>
        </div>
      )}

      <div className="bg-white rounded-xl shadow-md overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gradient-to-r from-primary-600 to-secondary-600 text-white">
              <tr>
                <th className="px-6 py-4 text-left text-sm font-semibold">Patient Name</th>
                <th className="px-6 py-4 text-left text-sm font-semibold">Age</th>
                <th className="px-6 py-4 text-left text-sm font-semibold">Gender</th>
                <th className="px-6 py-4 text-left text-sm font-semibold">Date</th>
                <th className="px-6 py-4 text-left text-sm font-semibold">Dentist</th>
                <th className="px-6 py-4 text-left text-sm font-semibold">Clinic</th>
                <th className="px-6 py-4 text-left text-sm font-semibold">Status</th>
                <th className="px-6 py-4 text-left text-sm font-semibold">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {appointments.map((appointment) => (
                <tr key={appointment._id} className="hover:bg-gray-50 transition-colors">
                  <td className="px-6 py-4 text-sm font-medium text-gray-800">
                    {appointment.patientName}
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-600">{appointment.age}</td>
                  <td className="px-6 py-4 text-sm text-gray-600">{appointment.gender}</td>
                  <td className="px-6 py-4 text-sm text-gray-600">
                    {formatDate(appointment.appointmentDate)}
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-800 font-medium">
                    {appointment.dentist?.name || 'N/A'}
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-600">
                    {appointment.dentist?.clinicName || 'N/A'}
                  </td>
                  <td className="px-6 py-4">
                    <select
                      value={appointment.status}
                      onChange={(e) => handleStatusChange(appointment._id, e.target.value)}
                      className={`px-3 py-1 rounded-full text-sm font-semibold ${getStatusColor(appointment.status)}`}
                    >
                      <option value="Booked">Booked</option>
                      <option value="Completed">Completed</option>
                      <option value="Cancelled">Cancelled</option>
                    </select>
                  </td>
                  <td className="px-6 py-4">
                    <button
                      onClick={() => handleDelete(appointment._id)}
                      className="text-red-600 hover:text-red-800 font-medium text-sm hover:underline"
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {appointments.length === 0 && !loading && (
          <div className="text-center py-16">
            <span className="text-6xl mb-4 block">📋</span>
            <h3 className="text-2xl font-bold text-gray-800 mb-2">No appointments found</h3>
            <p className="text-gray-600">Appointments will appear here once booked</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default AdminPanel;