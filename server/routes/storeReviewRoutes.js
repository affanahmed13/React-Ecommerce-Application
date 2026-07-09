const express = require('express');
const { createStoreReview, getStoreReviews, replyToReview, getMyStoreReviews, deleteStoreReview } = require('../controllers/storeReviewController');
const { protect, admin } = require('../middleware/auth');
const router = express.Router();

router.post('/:storeId', protect, createStoreReview);
router.get('/:storeId', getStoreReviews);
router.get('/seller/mine', protect, getMyStoreReviews);
router.post('/reply/:reviewId', protect, admin, replyToReview);
router.delete('/:reviewId', protect, admin, deleteStoreReview);

module.exports = router;
