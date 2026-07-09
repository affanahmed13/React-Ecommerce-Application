const Store = require('../models/Store');
const Product = require('../models/Product');

exports.getStores = async (req, res) => {
  try {
    const stores = await Store.find({ isActive: true }).populate('owner', 'name email');
    res.json(stores);
  } catch (err) { res.status(500).json({ message: err.message }); }
};

exports.getStore = async (req, res) => {
  try {
    const store = await Store.findOne({ slug: req.params.slug }).populate('owner', 'name email');
    if (!store) return res.status(404).json({ message: 'Store not found' });
    const products = await Product.find({ store: store._id }).populate('category', 'name slug');
    res.json({ store, products });
  } catch (err) { res.status(500).json({ message: err.message }); }
};

exports.createStore = async (req, res) => {
  try {
    const existing = await Store.findOne({ owner: req.user._id });
    if (existing) return res.status(400).json({ message: 'You already have a store' });
    const store = await Store.create({ ...req.body, owner: req.user._id });
    await require('../models/User').findByIdAndUpdate(req.user._id, { role: 'seller' });
    res.status(201).json(store);
  } catch (err) { res.status(500).json({ message: err.message }); }
};

exports.updateStore = async (req, res) => {
  try {
    const store = await Store.findById(req.params.id);
    if (!store) return res.status(404).json({ message: 'Store not found' });
    if (store.owner.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
      return res.status(403).json({ message: 'Not authorized' });
    }
    Object.assign(store, req.body);
    await store.save();
    res.json(store);
  } catch (err) { res.status(500).json({ message: err.message }); }
};

exports.getMyStore = async (req, res) => {
  try {
    const store = await Store.findOne({ owner: req.user._id });
    if (!store) return res.json(null);
    const products = await Product.find({ store: store._id });
    res.json({ store, products });
  } catch (err) { res.status(500).json({ message: err.message }); }
};

exports.followStore = async (req, res) => {
  try {
    const store = await Store.findById(req.params.id);
    if (!store) return res.status(404).json({ message: 'Store not found' });
    const idx = store.followers.indexOf(req.user._id);
    if (idx > -1) store.followers.splice(idx, 1);
    else store.followers.push(req.user._id);
    await store.save();
    res.json({ followers: store.followers.length, isFollowing: idx === -1 });
  } catch (err) { res.status(500).json({ message: err.message }); }
};

exports.getAllStores = async (req, res) => {
  try {
    const stores = await Store.find({}).populate('owner', 'name email').sort({ createdAt: -1 });
    res.json(stores);
  } catch (err) { res.status(500).json({ message: err.message }); }
};
