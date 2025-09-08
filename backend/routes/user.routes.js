const express = require('express');
const router = express.Router();
const { body } = require('express-validator');
const userController = require('../controllers/user.controllers');
const authMiddleware = require('../middleware/auth.middleware');

// ✅ Registration with validation
router.post(
  '/register',
  [
    body('fullname')
      .notEmpty().withMessage('Full name is required')
      .isLength({ min: 3 }).withMessage('Full name must be at least 3 characters'),

    body('email')
      .isEmail().withMessage('Please enter a valid email address')
      .normalizeEmail(),

    body('password')
      .isLength({ min: 6 }).withMessage('Password must be at least 6 characters long'),
  ],
  userController.registerUser
);

// ✅ Login with validation
router.post(
  '/login',
  [
    body('email')
      .isEmail().withMessage('Please enter a valid email address')
      .normalizeEmail(),

    body('password')
      .notEmpty().withMessage('Password is required'),
  ],
  userController.loginUser
);

router.get('/profile', authMiddleware.authUser, userController.profile);

router.get('/logout', authMiddleware.authUser, userController.logout);

module.exports = router;
