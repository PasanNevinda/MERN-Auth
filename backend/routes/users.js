import express from 'express';
import {
  getProfile,
  deleteUser,
  getUsers,
} from '../controllers/userController.js';

import { verifyRole, verifyToken } from '../middleware/authMiddleware.js';

const router = express.Router();

/*
router.use(verifyRole('admin')); // All routes below this middleware require admin role
*/

// @route   GET api/users
// @desc    Get all users (admin only)
// @access  Private (admin)
router.get('/', verifyToken, verifyRole('admin'), getUsers);

// @route   DELETE api/users/:id
// @desc    Delete a user (admin only)
// @access  Private (admin)
router.delete('/:id', verifyToken, verifyRole('admin'), deleteUser);

// @route   GET api/users/me
// @desc    Get current user's profile
// @access  Private
router.get('/me', verifyToken, getProfile);
