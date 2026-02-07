require('dotenv').config();
const express = require('express');
const cors = require('cors');
const connectDB = require('./config/db');
const loggingMiddleware = require('./middleware/logger');
const Product = require('./models/Product');

const authRoutes = require('./routes/auth.routes');
const productRoutes = require('./routes/product.routes');
const investmentRoutes = require('./routes/investment.routes');
const logRoutes = require('./routes/log.routes');

const app = express();

app.use(express.json());
app.use(cors());
app.use(loggingMiddleware);

connectDB().then(() => {
  seedProducts();
});

const seedProducts = async () => {
  try {
    const count = await Product.countDocuments();
    if (count === 0) {
      await Product.insertMany([
        { name: 'Growth Fund', type: 'Mutual Fund', annualYield: 8.5, riskLevel: 'High', minInvestment: 1000 },
        { name: 'Stable Bond', type: 'Bond', annualYield: 4.2, riskLevel: 'Low', minInvestment: 500 },
        { name: 'Tech ETF', type: 'ETF', annualYield: 12.3, riskLevel: 'High', minInvestment: 2000 },
        { name: 'Balanced Portfolio', type: 'Mutual Fund', annualYield: 6.5, riskLevel: 'Medium', minInvestment: 1500 },
        { name: 'Treasury Notes', type: 'Bond', annualYield: 3.8, riskLevel: 'Low', minInvestment: 250 }
      ]);
      console.log('Products seeded successfully');
    }
  } catch (error) {
    console.error('Error seeding products:', error);
  }
};

app.get('/health', (req, res) => {
  res.json({ status: 'ok' });
});

app.use('/auth', authRoutes);
app.use(productRoutes);
app.use(investmentRoutes);
app.use(logRoutes);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
