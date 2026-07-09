const express = require('express');
const { register, login, getProfile, updateProfile, followStore, getUsers } = require('../controllers/authController');
const { protect, admin } = require('../middleware/auth');
const router = express.Router();

router.post('/register', register);
router.post('/login', login);
router.get('/profile', protect, getProfile);
router.put('/profile', protect, updateProfile);
router.put('/follow/:storeId', protect, followStore);
router.get('/users', protect, admin, getUsers);

module.exports = router;
