const Fund = require('../models/Fund');

exports.getFunds = async (req, res) => {
  try {
    const funds = await Fund.find({ userId: req.user.id }).sort({ date: -1 });
    res.json(funds);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.addFund = async (req, res) => {
  try {
    const fund = new Fund({ ...req.body, userId: req.user.id });
    await fund.save();
    res.status(201).json(fund);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

exports.deleteFund = async (req, res) => {
  try {
    const deletedFund = await Fund.findOneAndDelete({ _id: req.params.id, userId: req.user.id });
    if (!deletedFund) {
      return res.status(404).json({ message: 'Fund not found' });
    }
    res.status(200).json({ message: 'Fund deleted successfully' });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};
