const User = require("../models/User");
const Portfolio = require("../models/Portfolio");
const Transaction = require("../models/Transaction");

// Get Dashboard Summary
const getDashboard = async (req, res) => {
  try {
    // Logged-in user
    const user = await User.findById(req.user.id);

    // User portfolio
    const portfolios = await Portfolio.find({
      user: req.user.id,
    }).populate("stock");

    // User transactions
    const transactions = await Transaction.find({
      user: req.user.id,
    });

    // Calculate portfolio value
    let portfolioValue = 0;

    console.log("Portfolios:", portfolios);

    portfolios.forEach((item) => {
  if (item.stock) {
    portfolioValue += item.quantity * item.stock.currentPrice;
  }
});

    res.status(200).json({
      balance: user.balance,
      portfolioValue,
      totalHoldings: portfolios.length,
      totalTransactions: transactions.length,
    });

  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

module.exports = {
  getDashboard,
};