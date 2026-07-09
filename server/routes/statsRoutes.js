const express = require('express');
const { getAdminStats, getSellerStats } = require('../controllers/statsController');
const { protect, admin } = require('../middleware/auth');
const router = express.Router();

router.get('/admin', protect, admin, getAdminStats);
router.get('/seller', protect, getSellerStats);

module.exports = router;
