const express = require('express');
const Investment = require('../models/Investment');
const Product = require('../models/Product');
const authMiddleware = require('../middleware/auth');

const router = express.Router();

router.post('/invest', authMiddleware, async (req, res) => {
  try {
    const { productId, amount } = req.body;

    const product = await Product.findById(productId);
    if (!product) {
      return res.status(404).json({ error: 'Product not found' });
    }

    if (amount < product.minInvestment) {
      return res.status(400).json({ error: `Minimum investment is ${product.minInvestment}` });
    }

    const expectedReturn = amount * (product.annualYield / 100);

    const investment = new Investment({
      userId: req.userId,
      productId,
      amount,
      expectedReturn
    });

    await investment.save();

    res.json({ message: 'Investment created successfully', investment });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

router.get('/portfolio', authMiddleware, async (req, res) => {
  try {
    const investments = await Investment.find({ userId: req.userId }).populate('productId');
    
    const totalInvestment = investments.reduce((sum, inv) => sum + inv.amount, 0);
    
    const aiInsight = totalInvestment > 5000 
      ? 'Your portfolio shows strong diversification. Consider rebalancing quarterly for optimal returns.'
      : 'Building a solid foundation. Increasing your investment by 20% could accelerate your wealth growth.';

    res.json({ 
      investments, 
      totalInvestment,
      aiInsight
    });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

module.exports = router;
