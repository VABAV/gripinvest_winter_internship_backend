const express = require('express');
const TransactionLog = require('../models/TransactionLog');
const authMiddleware = require('../middleware/auth');

const router = express.Router();

router.get('/logs', authMiddleware, async (req, res) => {
  try {
    const logs = await TransactionLog.find({ email: req.email }).sort({ createdAt: -1 });
    
    const errorCount = logs.filter(log => log.error).length;
    
    const aiErrorSummary = errorCount === 0
      ? 'All systems operating smoothly. No errors detected in your recent activity.'
      : `Detected ${errorCount} error(s). Most issues relate to authentication or validation. Review your input data for accuracy.`;

    res.json({ 
      logs,
      aiErrorSummary
    });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

module.exports = router;
