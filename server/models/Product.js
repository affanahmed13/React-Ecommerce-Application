const mongoose = require('mongoose');

const productSchema = new mongoose.Schema({
  name: { type: String, required: true },
  slug: { type: String, unique: true },
  description: { type: String, required: true },
  price: { type: Number, required: true },
  comparePrice: Number,
  images: [String],
  category: { type: mongoose.Schema.Types.ObjectId, ref: 'Category', required: true },
  brand: String,
  rating: { type: Number, default: 0 },
  numReviews: { type: Number, default: 0 },
  countInStock: { type: Number, required: true, default: 0 },
  features: [String],
  sizes: [String],
  colors: [String],
  isNew: { type: Boolean, default: false },
  isFeatured: { type: Boolean, default: false },
  store: { type: mongoose.Schema.Types.ObjectId, ref: 'Store' },
}, { timestamps: true, suppressReservedKeysWarning: true });

productSchema.pre('save', function () {
  this.slug = this.name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
});

module.exports = mongoose.model('Product', productSchema);
