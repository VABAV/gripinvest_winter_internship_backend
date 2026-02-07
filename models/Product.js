const mongoose = require('mongoose');

const productSchema = new mongoose.Schema({
  name: { type: String, required: true },
  type: { type: String, required: true },
  annualYield: { type: Number, required: true },
  riskLevel: { type: String, required: true },
  minInvestment: { type: Number, required: true }
});

module.exports = mongoose.model('Product', productSchema);
