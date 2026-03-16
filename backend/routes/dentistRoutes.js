import express from 'express';
import Dentist from '../models/Dentist.js';

const router = express.Router();

// Get all dentists
router.get('/', async (req, res, next) => {
  try {
    const { search, location } = req.query;
    let query = {};

    if (search) {
      query.$or = [
        { name: { $regex: search, $options: 'i' } },
        { specialization: { $regex: search, $options: 'i' } }
      ];
    }

    if (location) {
      query.location = { $regex: location, $options: 'i' };
    }

    const dentists = await Dentist.find(query).sort({ createdAt: -1 });
    
    res.status(200).json({
      success: true,
      count: dentists.length,
      data: dentists
    });
  } catch (error) {
    next(error);
  }
});

// Get single dentist
router.get('/:id', async (req, res, next) => {
  try {
    const dentist = await Dentist.findById(req.params.id);
    
    if (!dentist) {
      return res.status(404).json({
        success: false,
        message: 'Dentist not found'
      });
    }

    res.status(200).json({
      success: true,
      data: dentist
    });
  } catch (error) {
    next(error);
  }
});

// Create new dentist
router.post('/', async (req, res, next) => {
  try {
    const dentist = await Dentist.create(req.body);
    
    res.status(201).json({
      success: true,
      data: dentist
    });
  } catch (error) {
    next(error);
  }
});

export default router;