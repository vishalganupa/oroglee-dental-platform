import mongoose from 'mongoose';

const dentistSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Name is required'],
    trim: true
  },
  photo: {
    type: String,
    default: 'https://ui-avatars.com/api/?name=Doctor&background=667eea&color=fff&size=200'
  },
  qualification: {
    type: String,
    required: [true, 'Qualification is required']
  },
  experience: {
    type: Number,
    required: [true, 'Experience is required'],
    min: [0, 'Experience cannot be negative']
  },
  clinicName: {
    type: String,
    required: [true, 'Clinic name is required']
  },
  address: {
    type: String,
    required: [true, 'Address is required']
  },
  location: {
    type: String,
    required: [true, 'Location is required']
  },
  specialization: {
    type: String,
    default: 'General Dentistry'
  },
  rating: {
    type: Number,
    default: 4.5,
    min: 0,
    max: 5
  },
  available: {
    type: Boolean,
    default: true
  }
}, {
  timestamps: true
});

export default mongoose.model('Dentist', dentistSchema);