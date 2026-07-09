const mongoose = require('mongoose');

const storeReviewSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  store: { type: mongoose.Schema.Types.ObjectId, ref: 'Store', required: true },
  product: { type: mongoose.Schema.Types.ObjectId, ref: 'Product' },
  rating: { type: Number, required: true, min: 1, max: 5 },
  title: String,
  comment: String,
  reply: { text: String, repliedAt: Date },
}, { timestamps: true });

storeReviewSchema.index({ user: 1, store: 1, product: 1 }, { unique: true });

module.exports = mongoose.model('StoreReview', storeReviewSchema);
