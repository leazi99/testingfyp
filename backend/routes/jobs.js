const express = require('express');
const Job = require('../models/Job');
const router = express.Router();

// Middleware to protect routes (basic implementation)
// You might want to extract this to a separate middleware file
const protect = async (req, res, next) => {
  // Simple check for now - in production use proper middleware with Bearer token parsing
  // This expects the client to send the user ID in headers for simplicity in this MVP step, 
  // OR we can parse the JWT. Let's parse the JWT for correctness.
  const jwt = require('jsonwebtoken');
  const User = require('../models/User');

  let token;
  if (req.headers.authorization && req.headers.authorization.startsWith('Bearer')) {
    try {
      token = req.headers.authorization.split(' ')[1];
      const decoded = jwt.verify(token, process.env.JWT_SECRET);
      req.user = await User.findById(decoded.id).select('-password');
      next();
    } catch (error) {
      res.status(401).json({ message: 'Not authorized, token failed' });
    }
  }

  if (!token) {
    res.status(401).json({ message: 'Not authorized, no token' });
  }
};

// @route   POST /api/jobs
// @desc    Create a job
// @access  Private (Client only)
router.post('/', protect, async (req, res) => {
  if (req.user.role !== 'client') {
    return res.status(403).json({ message: 'Only clients can post jobs' });
  }

  const { title, description, budget, duration } = req.body;

  try {
    const job = new Job({
      title,
      description,
      budget,
      duration,
      client: req.user._id,
    });

    const createdJob = await job.save();
    res.status(201).json(createdJob);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// @route   GET /api/jobs
// @desc    Get all jobs
// @access  Public
router.get('/', async (req, res) => {
  try {
    const jobs = await Job.find({ status: { $ne: 'closed' } }).populate('client', 'name');
    res.json(jobs);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// @route   GET /api/jobs/:id
// @desc    Get job by ID
// @access  Public
router.get('/:id', async (req, res) => {
  try {
    const job = await Job.findById(req.params.id)
      .populate('client', 'name')
      .populate({
        path: 'proposals',
        populate: { path: 'freelancer', select: 'name email' } // Populate proposals if needed (for client mainly)
      });

    if (job) {
      res.json(job);
    } else {
      res.status(404).json({ message: 'Job not found' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;
