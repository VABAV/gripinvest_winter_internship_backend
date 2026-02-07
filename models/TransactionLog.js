const mongoose = require('mongoose');

const transactionLogSchema = new mongoose.Schema({
  email: { type: String, required: true },
  endpoint: { type: String, required: true },
  method: { type: String, required: true },
  statusCode: { type: Number, required: true },
  error: { type: String }
}, { timestamps: true });

module.exports = mongoose.model('TransactionLog', transactionLogSchema);
