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

// Check if stock already exists in portfolio
let portfolio = await Portfolio.findOne({
  user: user._id,
  stock: stock._id,
});

if (portfolio) {
  // Update existing portfolio
  const totalShares = portfolio.quantity + quantity;

  portfolio.averageBuyPrice =
    ((portfolio.averageBuyPrice * portfolio.quantity) +
      (stock.currentPrice * quantity)) /
    totalShares;

  portfolio.quantity = totalShares;

  await portfolio.save();
} else {
  // Create new portfolio
  portfolio = await Portfolio.create({
    user: user._id,
    stock: stock._id,
    quantity,
    averageBuyPrice: stock.currentPrice,
  });
}

// Save transaction
await Transaction.create({
  user: user._id,
  stock: stock._id,
  transactionType: "BUY",
  quantity: quantity,
  price: stock.currentPrice,
  totalAmount: totalCost,
});

//Send response
res.status(200).json({
  message: "Portfolio updated successfully",
  remainingBalance: user.balance,
  portfolio,
});

  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// Sell Stock
const sellStock = async (req, res) => {
  try {
    const { symbol, quantity } = req.body;

    // Find stock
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

    // Find user's portfolio
    const portfolio = await Portfolio.findOne({
      user: user._id,
      stock: stock._id,
    });

    if (!portfolio) {
      return res.status(404).json({
        message: "You don't own this stock",
      });
    }

    // Check quantity
    if (portfolio.quantity < quantity) {
      return res.status(400).json({
        message: "Not enough shares to sell",
      });
    }

    // Calculate selling amount
const totalAmount = stock.currentPrice * quantity;

// Add money back to user's balance
user.balance += totalAmount;
await user.save();

// Update portfolio
portfolio.quantity -= quantity;

// Remove portfolio if no shares left
if (portfolio.quantity === 0) {
  await portfolio.deleteOne();
} else {
  await portfolio.save();
}

// Save transaction
await Transaction.create({
  user: user._id,
  stock: stock._id,
  transactionType: "SELL",
  quantity,
  price: stock.currentPrice,
  totalAmount,
});

// Send response
res.status(200).json({
  message: "Stock sold successfully",
  amountReceived: totalAmount,
  remainingBalance: user.balance,
});

  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// Get Portfolio
const getPortfolio = async (req, res) => {
  try {
    const portfolio = await Portfolio.find({
      user: req.user.id,
    }).populate("stock");

    res.status(200).json(portfolio);

  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// Get Transaction History
const getTransactions = async (req, res) => {
  try {
    const transactions = await Transaction.find({
  user: req.user.id,
})
.populate("stock")
.sort({ createdAt: -1 });

console.log(
  JSON.stringify(transactions, null, 2)
);

    res.status(200).json(transactions);

  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

module.exports = {
  buyStock,
  sellStock,
  getPortfolio,
  getTransactions,
};