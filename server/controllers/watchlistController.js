const Watchlist = require("../models/Watchlist");
const Stock = require("../models/Stock");

// Get user's watchlist
const getWatchlist = async (req, res) => {
  try {
    const watchlist = await Watchlist.find({
      user: req.user.id,
    }).populate("stock");
    console.log(watchlist);

    // Add extra fields for frontend
    const formattedWatchlist = watchlist
  .filter(item => item.stock)   // Ignore invalid watchlist records
  .map((item) => {
    const stock = item.stock;

    const difference = stock.currentPrice - stock.previousPrice;

    const percent =
      stock.previousPrice === 0
        ? "0.00"
        : ((difference / stock.previousPrice) * 100).toFixed(2);

    return {
      ...item.toObject(),
      stock: {
        ...stock.toObject(),
        change: `${difference >= 0 ? "+" : ""}${percent}%`,
        today: `${difference >= 0 ? "+" : ""}₹${difference.toFixed(2)} today`,
        color: difference >= 0 ? "green" : "red",
      },
    };
  });

    console.log(formattedWatchlist);

    res.status(200).json(formattedWatchlist);

  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// Add stock to watchlist
const addToWatchlist = async (req, res) => {
  try {
    const { symbol } = req.body;

    const stock = await Stock.findOne({
      symbol: symbol.toUpperCase(),
    });

    if (!stock) {
      return res.status(404).json({
        message: "Stock not found",
      });
    }

    // Check if already exists
    const exists = await Watchlist.findOne({
      user: req.user.id,
      stock: stock._id,
    });

    if (exists) {
      return res.status(400).json({
        message: "Stock already in watchlist",
      });
    }

    const watchlist = await Watchlist.create({
      user: req.user.id,
      stock: stock._id,
    });

    res.status(201).json({
      message: "Added to watchlist",
      watchlist,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// Remove stock from watchlist
const removeFromWatchlist = async (req, res) => {
  try {
    const { symbol } = req.params;

    const stock = await Stock.findOne({
      symbol: symbol.toUpperCase(),
    });

    if (!stock) {
      return res.status(404).json({
        message: "Stock not found",
      });
    }

    await Watchlist.findOneAndDelete({
      user: req.user.id,
      stock: stock._id,
    });

    res.status(200).json({
      message: "Removed from watchlist",
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

module.exports = {
  getWatchlist,
  addToWatchlist,
  removeFromWatchlist,
};