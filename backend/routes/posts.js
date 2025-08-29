const express = require('express');
const { body } = require('express-validator');
const postController = require('../controllers/postController');
const { protect, optionalAuth, checkPostOwnership } = require('../middleware/auth');

const router = express.Router();

// Validation rules
const postValidation = [
  body('title')
    .isLength({ min: 5, max: 200 })
    .withMessage('Title must be between 5 and 200 characters')
    .trim(),
  body('content')
    .isLength({ min: 50 })
    .withMessage('Content must be at least 50 characters')
    .trim(),
  body('excerpt')
    .optional()
    .isLength({ max: 300 })
    .withMessage('Excerpt cannot exceed 300 characters')
    .trim(),
  body('tags')
    .optional()
    .isArray()
    .withMessage('Tags must be an array'),
  body('tags.*')
    .optional()
    .isLength({ max: 30 })
    .withMessage('Each tag cannot exceed 30 characters')
    .trim(),
  body('featuredImage')
    .optional()
    .isURL()
    .withMessage('Featured image must be a valid URL'),
  body('isDraft')
    .optional()
    .isBoolean()
    .withMessage('isDraft must be a boolean')
];

// Routes
router.get('/', optionalAuth, postController.getAllPosts);
router.get('/user/:username', optionalAuth, postController.getPostsByUser);
router.get('/:id', optionalAuth, postController.getPost);
router.post('/', protect, postValidation, postController.createPost);
router.put('/:id', protect, checkPostOwnership, postValidation, postController.updatePost);
router.delete('/:id', protect, checkPostOwnership, postController.deletePost);
router.post('/:id/like', protect, postController.toggleLike);

module.exports = router;