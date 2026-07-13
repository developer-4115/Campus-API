const express = require('express');
const { body } = require('express-validator');
const userController = require('../controllers/userController');

const router = express.Router();

router.post('/', [
  body('name').notEmpty().withMessage('Name is required'),
  body('email').isEmail().withMessage('Valid email is required'),
  body('role').isIn(['student', 'admin']).withMessage('Role must be student or admin')
], userController.createUser);

router.get('/', userController.listUsers);

module.exports = router;
