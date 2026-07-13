const Notice = require('../models/notice');
const User = require('../models/user');
const { validationResult } = require('express-validator');

exports.createNotice = async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }

  try {
    const user = await User.findByPk(req.body.postedById);
    if (!user) return res.status(400).json({ message: 'User not found' });
    
    const notice = await Notice.create(req.body);
    res.status(201).json(notice);
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
};

exports.listNotices = async (req, res) => {
  try {
    const notices = await Notice.findAll({ include: [{ model: User, as: 'postedBy' }] });
    res.json(notices);
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
};
