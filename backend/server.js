import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import connectDB from './config/db.js';
import dentistRoutes from './routes/dentistRoutes.js';
import appointmentRoutes from './routes/appointmentRoutes.js';
import { errorHandler } from './middleware/errorHandler.js';
import Dentist from './models/Dentist.js';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Routes
app.use('/api/dentists', dentistRoutes);
app.use('/api/appointments', appointmentRoutes);

// Root route
app.get('/', (req, res) => {
  res.json({
    success: true,
    message: 'Welcome to OroGlee API',
    version: '1.0.0'
  });
});

// Seed route
app.post('/api/seed', async (req, res) => {
  try {
    await Dentist.deleteMany({});

    const sampleDentists = [
      {
        name: 'Dr. Sarah Johnson',
        photo: 'https://randomuser.me/api/portraits/women/44.jpg',
        qualification: 'BDS, MDS (Orthodontics)',
        experience: 12,
        clinicName: 'SmileCare Dental Clinic',
        address: '123 Main Street, Suite 100',
        location: 'New York',
        specialization: 'Orthodontics',
        rating: 4.8
      },
      {
        name: 'Dr. Michael Chen',
        photo: 'https://randomuser.me/api/portraits/men/32.jpg',
        qualification: 'BDS, MDS (Prosthodontics)',
        experience: 15,
        clinicName: 'Elite Dental Care',
        address: '456 Oak Avenue',
        location: 'Los Angeles',
        specialization: 'Prosthodontics',
        rating: 4.9
      },
      {
        name: 'Dr. Emily Rodriguez',
        photo: 'https://randomuser.me/api/portraits/women/68.jpg',
        qualification: 'BDS, MDS (Endodontics)',
        experience: 8,
        clinicName: 'Bright Smile Dentistry',
        address: '789 Pine Road',
        location: 'Chicago',
        specialization: 'Root Canal Treatment',
        rating: 4.7
      },
      {
        name: 'Dr. James Wilson',
        photo: 'https://randomuser.me/api/portraits/men/52.jpg',
        qualification: 'BDS, MDS (Periodontics)',
        experience: 10,
        clinicName: 'Perfect Teeth Clinic',
        address: '321 Elm Street',
        location: 'Houston',
        specialization: 'Gum Treatment',
        rating: 4.6
      },
      {
        name: 'Dr. Priya Sharma',
        photo: 'https://randomuser.me/api/portraits/women/90.jpg',
        qualification: 'BDS, MDS (Oral Surgery)',
        experience: 14,
        clinicName: 'Advanced Dental Solutions',
        address: '555 Maple Drive',
        location: 'San Francisco',
        specialization: 'Oral Surgery',
        rating: 4.9
      },
      {
        name: 'Dr. Robert Taylor',
        photo: 'https://randomuser.me/api/portraits/men/75.jpg',
        qualification: 'BDS, MDS (Cosmetic Dentistry)',
        experience: 11,
        clinicName: 'Radiant Smiles Center',
        address: '888 Cedar Lane',
        location: 'Miami',
        specialization: 'Cosmetic Dentistry',
        rating: 4.8
      }
    ];

    const dentists = await Dentist.insertMany(sampleDentists);

    res.status(201).json({
      success: true,
      message: 'Database seeded successfully',
      count: dentists.length,
      data: dentists
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
});

// Error handler
app.use(errorHandler);

// Start server function
const startServer = async () => {
  try {
    // Connect to MongoDB first
    await connectDB();
    
    // Then start the server
    app.listen(PORT, () => {
      console.log(`🚀 Server running on port ${PORT}`);
      console.log(`📍 http://localhost:${PORT}`);
    });
  } catch (error) {
    console.error('❌ Failed to start server:', error.message);
    process.exit(1);
  }
};

// Start the server
startServer();