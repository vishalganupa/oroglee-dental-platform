export const validateBookingForm = (formData) => {
  const errors = {};

  if (!formData.patientName.trim()) {
    errors.patientName = 'Patient name is required';
  } else if (formData.patientName.trim().length < 2) {
    errors.patientName = 'Name must be at least 2 characters';
  }

  if (!formData.age) {
    errors.age = 'Age is required';
  } else if (formData.age < 1 || formData.age > 150) {
    errors.age = 'Please enter a valid age';
  }

  if (!formData.gender) {
    errors.gender = 'Gender is required';
  }

  if (!formData.appointmentDate) {
    errors.appointmentDate = 'Appointment date is required';
  } else {
    const selectedDate = new Date(formData.appointmentDate);
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    
    if (selectedDate < today) {
      errors.appointmentDate = 'Appointment date must be in the future';
    }
  }

  return errors;
};

export const formatDate = (date) => {
  return new Date(date).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  });
};

export const getMinDate = () => {
  const today = new Date();
  return today.toISOString().split('T')[0];
};