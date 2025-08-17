const mongoose = require('mongoose');

const fundSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  date: { type: Date, required: true },
  source: { type: String, required: true },
  amount: { type: Number, required: true }
});

module.exports = mongoose.model('Fund', fundSchema);
