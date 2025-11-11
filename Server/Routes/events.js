// Server/Routes/events.js
const express = require('express');
const router = express.Router();
const multer = require('multer');
const path = require('path');
const Event = require('../Models/Event'); // make sure Models/Event.js exists

// Multer storage config
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    // path relative to this file -> ../uploads/events
    cb(null, path.join(__dirname, '../uploads/events'));
  },
  filename: function (req, file, cb) {
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1e9);
    cb(null, uniqueSuffix + path.extname(file.originalname));
  },
});
const upload = multer({ storage });

// POST /api/events  -> create event with optional image
router.post('/', upload.single('image'), async (req, res) => {
  try {
    const { name, code, date, location, description } = req.body;
    if (!name || !code) {
      return res.status(400).json({ message: 'Event name and code are required' });
    }

    const ev = new Event({
      name,
      code,
      date: date ? new Date(date) : null,
      location,
      description,
      imageUrl: req.file ? `/uploads/events/${req.file.filename}` : null
    });

    await ev.save();
    res.status(201).json({ message: 'Event created', event: ev });
  } catch (err) {
    console.error(err);
    if (err.code === 11000) return res.status(409).json({ message: 'Event code exists' });
    res.status(500).json({ message: 'Server error', error: err.message });
  }
});

// GET /api/events -> list events
router.get('/', async (req, res) => {
  try {
    const events = await Event.find().sort({ date: -1 });
    res.json(events);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Failed to fetch events' });
  }
});

module.exports = router;
