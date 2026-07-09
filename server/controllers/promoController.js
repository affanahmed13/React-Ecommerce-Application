const Promo = require('../models/Promo');

exports.getPromos = async (req, res) => {
  try {
    const promos = await Promo.find({ isActive: true }).sort({ createdAt: -1 });
    res.json(promos);
  } catch (err) { res.status(500).json({ message: err.message }); }
};

exports.createPromo = async (req, res) => {
  try {
    const promo = await Promo.create(req.body);
    res.status(201).json(promo);
  } catch (err) { res.status(500).json({ message: err.message }); }
};

exports.updatePromo = async (req, res) => {
  try {
    const promo = await Promo.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json(promo);
  } catch (err) { res.status(500).json({ message: err.message }); }
};

exports.deletePromo = async (req, res) => {
  try {
    await Promo.findByIdAndDelete(req.params.id);
    res.json({ message: 'Promo deleted' });
  } catch (err) { res.status(500).json({ message: err.message }); }
};

exports.getAllPromos = async (req, res) => {
  try {
    const promos = await Promo.find({}).sort({ createdAt: -1 });
    res.json(promos);
  } catch (err) { res.status(500).json({ message: err.message }); }
};
