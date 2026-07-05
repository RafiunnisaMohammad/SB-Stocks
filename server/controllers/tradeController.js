const User = require("../models/User");
const Stock = require("../models/Stock");
const Portfolio = require("../models/Portfolio");
const Transaction = require("../models/Transaction");

// Buy Stock
const buyStock = async (req, res) => {
  try {
    const { symbol, quantity } = req.body;

    // Find the stock
    const stock = await Stock.findOne({
      symbol: symbol.toUpperCase(),
    });

    if (!stock) {
      return res.status(404).json({
        message: "Stock not found",
      });
    }

    // Find logged-in user
    const user = await User.findById(req.user.id);

    if (!user) {
      return res.status(404).json({
        message: "User not found",
      });
    }

    // Calculate total cost
    const totalCost = stock.currentPrice * quantity;

    // Check balance
    if (user.balance < totalCost) {
      return res.status(400).json({
        message: "Insufficient balance",
      });
    }

    // Deduct user balance
user.balance -= totalCost;
await user.save();

res.status(200).json({
  message: "Balance updated successfully",
  remainingBalance: user.balance,
  totalCost,
});

  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

module.exports = {
  buyStock,
};