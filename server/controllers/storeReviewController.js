const StoreReview = require('../models/StoreReview');
const Store = require('../models/Store');
const Product = require('../models/Product');

exports.createStoreReview = async (req, res) => {
  try {
    const { rating, title, comment, productId } = req.body;
    const store = await Store.findById(req.params.storeId);
    if (!store) return res.status(404).json({ message: 'Store not found' });

    const existing = await StoreReview.findOne({ user: req.user._id, store: req.params.storeId, product: productId || null });
    if (existing) return res.status(400).json({ message: 'Already reviewed this store' });

    const review = await StoreReview.create({
      user: req.user._id, store: req.params.storeId, product: productId || null,
      rating, title, comment,
    });

    const allReviews = await StoreReview.find({ store: req.params.storeId });
    store.numReviews = allReviews.length;
    store.rating = allReviews.length > 0 ? allReviews.reduce((a, r) => a + r.rating, 0) / allReviews.length : 0;
    await store.save();

    res.status(201).json(review);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.getStoreReviews = async (req, res) => {
  try {
    const reviews = await StoreReview.find({ store: req.params.storeId })
      .populate('user', 'name avatar')
      .populate('product', 'name slug images')
      .sort({ createdAt: -1 });
    res.json(reviews);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.replyToReview = async (req, res) => {
  try {
    const review = await StoreReview.findById(req.params.reviewId);
    if (!review) return res.status(404).json({ message: 'Review not found' });
    review.reply = { text: req.body.text, repliedAt: new Date() };
    await review.save();
    res.json(review);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.getMyStoreReviews = async (req, res) => {
  try {
    const store = await Store.findOne({ owner: req.user._id });
    if (!store) return res.json([]);
    const reviews = await StoreReview.find({ store: store._id })
      .populate('user', 'name avatar')
      .populate('product', 'name slug images')
      .sort({ createdAt: -1 });
    res.json(reviews);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.deleteStoreReview = async (req, res) => {
  try {
    const review = await StoreReview.findByIdAndDelete(req.params.reviewId);
    if (!review) return res.status(404).json({ message: 'Review not found' });
    const store = await Store.findById(review.store);
    if (store) {
      const allReviews = await StoreReview.find({ store: store._id });
      store.numReviews = allReviews.length;
      store.rating = allReviews.length > 0 ? allReviews.reduce((a, r) => a + r.rating, 0) / allReviews.length : 0;
      await store.save();
    }
    res.json({ message: 'Review deleted' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
