const express = require('express');
const { body } = require('express-validator');
const eventController = require('../controllers/eventController');

const router = express.Router();

router.post('/', [
  body('title').notEmpty().withMessage('Title is required'),
  body('description').notEmpty().withMessage('Description is required'),
  body('category').notEmpty().withMessage('Category is required'),
  body('venue').notEmpty().withMessage('Venue is required'),
  body('startTime').isISO8601().withMessage('Valid start time is required'),
  body('endTime').isISO8601().withMessage('Valid end time is required'),
  body('organizerId').notEmpty().withMessage('organizerId is required')
], eventController.createEvent);

router.get('/', eventController.listEvents);

module.exports = router;
