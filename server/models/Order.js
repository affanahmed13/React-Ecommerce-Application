const mongoose = require('mongoose');

const orderSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  items: [{
    product: { type: mongoose.Schema.Types.ObjectId, ref: 'Product' },
    name: String, image: String, price: Number, qty: Number, size: String, color: String
  }],
  shippingAddress: {
    street: String, city: String, state: String, zip: String, country: String
  },
  paymentMethod: { type: String, default: 'stripe' },
  paymentResult: {
    id: String, status: String, update_time: String, email_address: String
  },
  subtotal: { type: Number, required: true },
  shipping: { type: Number, default: 0 },
  tax: { type: Number, default: 0 },
  total: { type: Number, required: true },
  status: {
    type: String, enum: ['pending', 'confirmed', 'processing', 'shipped', 'delivered', 'cancelled'], default: 'pending'
  },
  trackingNumber: String,
  isPaid: { type: Boolean, default: false },
  paidAt: Date,
  deliveredAt: Date,
}, { timestamps: true });

module.exports = mongoose.model('Order', orderSchema);
