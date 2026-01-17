const express = require('express');
const Proposal = require('../models/Proposal');
const Job = require('../models/Job');
const jwt = require('jsonwebtoken');
const User = require('../models/User');
const router = express.Router();

const protect = async (req, res, next) => {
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

// @route   POST /api/proposals/:jobId
// @desc    Apply for a job
// @access  Private (Freelancer only)
router.post('/:jobId', protect, async (req, res) => {
  if (req.user.role !== 'freelancer') {
    return res.status(403).json({ message: 'Only freelancers can apply' });
  }

  const { coverLetter, bidAmount } = req.body;
  const jobId = req.params.jobId;

  try {
    const job = await Job.findById(jobId);
    if (!job) {
      return res.status(404).json({ message: 'Job not found' });
    }

    // Check if already applied
    const existingProposal = await Proposal.findOne({ job: jobId, freelancer: req.user._id });
    if (existingProposal) {
      return res.status(400).json({ message: 'You have already applied to this job' });
    }

    const proposal = await Proposal.create({
      job: jobId,
      freelancer: req.user._id,
      coverLetter,
      bidAmount,
    });

    res.status(201).json(proposal);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// @route   GET /api/proposals/job/:jobId
// @desc    Get all proposals for a specific job
// @access  Private (Client owning the job)
router.get('/job/:jobId', protect, async (req, res) => {
  try {
    const job = await Job.findById(req.params.jobId);
    if (!job) {
      return res.status(404).json({ message: 'Job not found' });
    }

    // Verify user owns the job
    if (job.client.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: 'Not authorized to view these proposals' });
    }

    const proposals = await Proposal.find({ job: req.params.jobId })
      .populate('freelancer', 'name email skills bio');
    
    res.json(proposals);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;
