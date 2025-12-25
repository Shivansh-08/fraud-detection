const mongoose = require('mongoose');

const TransactionSchema = new mongoose.Schema({
  transactionId: { type: String, required: true },
  userId: { type: String, required: true },
  amount: { type: Number, required: true },
  currency: { type: String, default: 'USD' },
  timestamp: { type: Date, default: Date.now },
  merchant: { type: String },
  location: { type: String },
  ipAddress: { type: String },
  
  // These fields will come from OpenAI analysis
  riskScore: { type: Number },
  riskReason: { type: String },
  isFraud: { type: Boolean, default: false }
});

module.exports = mongoose.model('Transaction', TransactionSchema);