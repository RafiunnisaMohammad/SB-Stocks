const User = require("../models/User");
const Portfolio = require("../models/Portfolio");
const Transaction = require("../models/Transaction");

const getProfileDashboard = async (req, res) => {
  try {
    const user = await User.findById(req.user.id);

    const portfolio = await Portfolio.find({
      user: req.user.id,
    }).populate("stock");

    const transactions = await Transaction.find({
      user: req.user.id,
    });

    // Portfolio Value
    let portfolioValue = 0;

    portfolio.forEach((item) => {
      portfolioValue += item.quantity * item.stock.currentPrice;
    });

    // Total Trades
    const totalTrades = transactions.length;

    // Win Rate
    const sellTrades = transactions.filter(
      (t) => t.transactionType === "SELL"
    ).length;

    const winRate =
      totalTrades === 0
        ? 0
        : ((sellTrades / totalTrades) * 100).toFixed(1);

    res.json({
      name: user.name,
      email: user.email,
      role: user.role,
      balance: user.balance,
      phone: user.phone,
  location: user.location,
      createdAt: user.createdAt,
      portfolioValue,
      totalTrades,
      winRate,
    });
  } catch (err) {
    res.status(500).json({
      message: err.message,
    });
  }
};

// Update Profile
const updateProfile = async (req, res) => {
  try {
    const { name, email, phone, location } = req.body;

    const user = await User.findById(req.user.id);

    if (!user) {
      return res.status(404).json({
        message: "User not found",
      });
    }

    user.name = name || user.name;
    user.email = email || user.email;
    user.phone = phone || user.phone;
    user.location = location || user.location;

    await user.save();

    res.json({
      message: "Profile updated successfully",
      user,
    });

  } catch (err) {
    res.status(500).json({
      message: err.message,
    });
  }
};

const bcrypt = require("bcryptjs");

const changePassword = async (req, res) => {
  try {
    const { currentPassword, newPassword } = req.body;

    const user = await User.findById(req.user.id);

    if (!user) {
      return res.status(404).json({
        message: "User not found",
      });
    }

    const isMatch = await bcrypt.compare(
      currentPassword,
      user.password
    );

    if (!isMatch) {
      return res.status(400).json({
        message: "Current password is incorrect",
      });
    }

    const salt = await bcrypt.genSalt(10);

    user.password = await bcrypt.hash(newPassword, salt);

    await user.save();

    res.json({
      message: "Password changed successfully",
    });

  } catch (err) {
    res.status(500).json({
      message: err.message,
    });
  }
};

module.exports = {
  getProfileDashboard,
    updateProfile,
    changePassword,
};