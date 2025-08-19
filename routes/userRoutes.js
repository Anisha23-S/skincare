const express = require('express');
const router = express.Router();

const {
  updateProfile,
  getAllUsers,
  getUserById,
  deleteUser,
    deleteSelf,
} = require('../controllers/userController');

const { protect, admin } = require('../middlewares/authMiddleware');

// Route for logged-in user to update their own profile
router.put('/me', protect, updateProfile);

// Admin-only routes to manage usersss
router.get('/', protect, admin, getAllUsers);
router.get('/:id', protect, admin, getUserById);
router.delete('/:id', protect, admin, deleteUser);
router.delete('/me', protect, deleteSelf);

module.exports = router;
