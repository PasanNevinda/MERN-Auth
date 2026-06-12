import express from 'express';
import {
  login,
  logout,
  register,
  refreshToken,
} from '../controllers/authController.js';

const router = express.Router();

// @route   POST api/auth/login
// @desc    Login user and return access token
// @access  Public
router.post('/login', login);

// @route   POST api/auth/register
// @desc    Register a new user
// @access  Public
router.post('/register', register);

// @route   POST api/auth/logout
// @desc    Logout user
// @access  Private
router.post('/logout', logout);

// @route   GET api/auth/refreshToken
// @desc    Refresh access token using refresh token
// @access  Public (but requires refresh token cookie)
router.get('/refreshToken', refreshToken);

export default router;
