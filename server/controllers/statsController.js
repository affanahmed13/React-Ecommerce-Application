const Order = require('../models/Order');
const User = require('../models/User');
const Product = require('../models/Product');
const Store = require('../models/Store');

exports.getAdminStats = async (req, res) => {
  try {
    const totalOrders = await Order.countDocuments();
    const totalUsers = await User.countDocuments();
    const totalProducts = await Product.countDocuments();
    const totalStores = await Store.countDocuments();

    const orders = await Order.find({}).sort({ createdAt: 1 });
    const totalRevenue = orders.reduce((s, o) => s + (o.total || 0), 0);

    // Monthly revenue (last 6 months)
    const now = new Date();
    const monthlyRevenue = [];
    const monthlyOrders = [];
    const monthlyUsers = [];
    for (let i = 5; i >= 0; i--) {
      const start = new Date(now.getFullYear(), now.getMonth() - i, 1);
      const end = new Date(now.getFullYear(), now.getMonth() - i + 1, 0, 23, 59, 59);
      const monthOrders = await Order.find({ createdAt: { $gte: start, $lte: end } });
      monthlyRevenue.push({
        month: start.toLocaleString('en', { month: 'short' }),
        revenue: monthOrders.reduce((s, o) => s + (o.total || 0), 0),
      });
      monthlyOrders.push({
        month: start.toLocaleString('en', { month: 'short' }),
        orders: monthOrders.length,
      });
      const users = await User.countDocuments({ createdAt: { $gte: start, $lte: end } });
      monthlyUsers.push({
        month: start.toLocaleString('en', { month: 'short' }),
        users,
      });
    }

    // Order status breakdown
    const statusBreakdown = {};
    for (const s of ['pending', 'confirmed', 'processing', 'shipped', 'delivered', 'cancelled']) {
      statusBreakdown[s] = await Order.countDocuments({ status: s });
    }

    // Top products by revenue
    const productRevenue = {};
    for (const order of orders) {
      for (const item of order.items || []) {
        const key = item.name;
        if (!productRevenue[key]) productRevenue[key] = { name: key, revenue: 0, qty: 0 };
        productRevenue[key].revenue += (item.price || 0) * (item.qty || 1);
        productRevenue[key].qty += item.qty || 1;
      }
    }
    const topProducts = Object.values(productRevenue).sort((a, b) => b.revenue - a.revenue).slice(0, 5);

    res.json({
      totalOrders, totalUsers, totalProducts, totalStores, totalRevenue,
      monthlyRevenue, monthlyOrders, monthlyUsers, statusBreakdown, topProducts,
    });
  } catch (err) { res.status(500).json({ message: err.message }); }
};

exports.getSellerStats = async (req, res) => {
  try {
    const store = await Store.findOne({ owner: req.user._id });
    if (!store) return res.status(404).json({ message: 'Store not found' });

    const products = await Product.find({ store: store._id });
    const productIds = products.map(p => p._id);
    const orders = await Order.find({ 'items.product': { $in: productIds } }).sort({ createdAt: 1 });

    const totalRevenue = orders.reduce((s, o) => s + (o.total || 0), 0);
    const totalSold = orders.reduce((s, o) => s + (o.items || []).reduce((ss, i) => ss + (i.qty || 1), 0), 0);

    const now = new Date();
    const monthlyRevenue = [];
    const monthlyOrders = [];
    for (let i = 5; i >= 0; i--) {
      const start = new Date(now.getFullYear(), now.getMonth() - i, 1);
      const end = new Date(now.getFullYear(), now.getMonth() - i + 1, 0, 23, 59, 59);
      const monthOrders = orders.filter(o => o.createdAt >= start && o.createdAt <= end);
      monthlyRevenue.push({
        month: start.toLocaleString('en', { month: 'short' }),
        revenue: monthOrders.reduce((s, o) => s + (o.total || 0), 0),
      });
      monthlyOrders.push({
        month: start.toLocaleString('en', { month: 'short' }),
        orders: monthOrders.length,
      });
    }

    const statusBreakdown = {};
    for (const s of ['pending', 'confirmed', 'processing', 'shipped', 'delivered', 'cancelled']) {
      statusBreakdown[s] = orders.filter(o => o.status === s).length;
    }

    const StoreReview = require('../models/StoreReview');
    const reviews = await StoreReview.find({ store: store._id });
    const ratingDist = { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0 };
    reviews.forEach(r => { ratingDist[r.rating] = (ratingDist[r.rating] || 0) + 1; });

    res.json({
      store: { name: store.name, rating: store.rating, numReviews: store.numReviews, followers: store.followers?.length || 0 },
      totalProducts: products.length, totalOrders: orders.length, totalRevenue, totalSold,
      monthlyRevenue, monthlyOrders, statusBreakdown, reviews: reviews.length, ratingDist,
    });
  } catch (err) { res.status(500).json({ message: err.message }); }
};
