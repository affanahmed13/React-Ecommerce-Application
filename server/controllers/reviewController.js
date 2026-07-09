const Review = require('../models/Review');
const Product = require('../models/Product');

exports.createReview = async (req, res) => {
  try {
    const { rating, title, comment } = req.body;
    const product = await Product.findById(req.params.productId);
    if (!product) return res.status(404).json({ message: 'Product not found' });

    const already = await Review.findOne({ user: req.user._id, product: req.params.productId });
    if (already) return res.status(400).json({ message: 'Already reviewed' });

    const review = await Review.create({
      user: req.user._id, product: req.params.productId, rating, title, comment,
    });

    const reviews = await Review.find({ product: req.params.productId });
    product.numReviews = reviews.length;
    product.rating = reviews.length > 0 ? reviews.reduce((a, r) => a + r.rating, 0) / reviews.length : 0;
    await product.save();

    res.status(201).json(review);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.getReviews = async (req, res) => {
  try {
    const reviews = await Review.find({ product: req.params.productId }).populate('user', 'name avatar');
    res.json(reviews);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
