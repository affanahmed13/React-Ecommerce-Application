const express = require('express');
const { getPromos, createPromo, updatePromo, deletePromo, getAllPromos } = require('../controllers/promoController');
const { protect, admin } = require('../middleware/auth');
const router = express.Router();

router.get('/', getPromos);
router.get('/all', protect, admin, getAllPromos);
router.post('/', protect, admin, createPromo);
router.put('/:id', protect, admin, updatePromo);
router.delete('/:id', protect, admin, deletePromo);

module.exports = router;
