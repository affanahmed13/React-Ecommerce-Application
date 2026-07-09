const express = require('express');
const { getStores, getStore, createStore, updateStore, getMyStore, followStore, getAllStores } = require('../controllers/storeController');
const { protect, admin } = require('../middleware/auth');
const router = express.Router();

router.get('/', getStores);
router.get('/all', protect, admin, getAllStores);
router.get('/mine', protect, getMyStore);
router.post('/', protect, createStore);
router.get('/:slug', getStore);
router.put('/:id', protect, updateStore);
router.post('/:id/follow', protect, followStore);

module.exports = router;
