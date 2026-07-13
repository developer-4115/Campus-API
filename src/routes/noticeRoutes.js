const express = require('express');
const { body } = require('express-validator');
const noticeController = require('../controllers/noticeController');

const router = express.Router();

router.post('/', [
  body('title').notEmpty().withMessage('Title is required'),
  body('content').notEmpty().withMessage('Content is required'),
  body('category').notEmpty().withMessage('Category is required'),
  body('postedById').notEmpty().withMessage('postedById is required')
], noticeController.createNotice);

router.get('/', noticeController.listNotices);

module.exports = router;
