const mongoose = require('mongoose');

const promoSchema = new mongoose.Schema({
  title: { type: String, required: true },
  subtitle: String,
  image: String,
  link: String,
  isActive: { type: Boolean, default: true },
  position: { type: String, enum: ['hero', 'sidebar', 'footer'], default: 'hero' },
  discount: Number,
  code: String,
}, { timestamps: true });

module.exports = mongoose.model('Promo', promoSchema);
