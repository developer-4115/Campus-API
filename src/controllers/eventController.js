const Event = require('../models/event');
const User = require('../models/user');
const { validationResult } = require('express-validator');

exports.createEvent = async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }

  const { startTime, endTime } = req.body;
  if (new Date(startTime) >= new Date(endTime)) {
    return res.status(400).json({ message: 'startTime must be before endTime' });
  }

  try {
    const user = await User.findByPk(req.body.organizerId);
    if (!user) return res.status(400).json({ message: 'Organizer not found' });
    
    const event = await Event.create(req.body);
    res.status(201).json(event);
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
};

exports.listEvents = async (req, res) => {
  try {
    const events = await Event.findAll({ include: [{ model: User, as: 'organizer' }] });
    res.json(events);
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
};
