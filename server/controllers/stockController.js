const Stock = require("../models/Stock");

// Add a new stock
const addStock = async (req, res) => {
  try {
    const { symbol, companyName, currentPrice, sector } = req.body;

    const stockExists = await Stock.findOne({ symbol });

    if (stockExists) {
      return res.status(400).json({
        message: "Stock already exists",
      });
    }

    const stock = await Stock.create({
      symbol,
      companyName,
      currentPrice,
      previousPrice: currentPrice,
      sector,
    });

    res.status(201).json(stock);

  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// Get all stocks
const getAllStocks = async (req, res) => {
  try {
    const stocks = await Stock.find();

    res.status(200).json(stocks);

  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// Get single stock
const getStockBySymbol = async (req, res) => {
  try {
    const stock = await Stock.findOne({
      symbol: req.params.symbol.toUpperCase(),
    });

    if (!stock) {
      return res.status(404).json({
        message: "Stock not found",
      });
    }

    res.status(200).json(stock);

  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// Search Stocks
const searchStocks = async (req, res) => {
  try {
    const keyword = req.query.q;

    const stocks = await Stock.find({
      $or: [
        { symbol: { $regex: keyword, $options: "i" } },
        { companyName: { $regex: keyword, $options: "i" } },
      ],
    });

    res.status(200).json(stocks);

  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// Update stock price
const updateStockPrice = async (req, res) => {
  try {
    const stock = await Stock.findOne({
      symbol: req.params.symbol.toUpperCase(),
    });

    if (!stock) {
      return res.status(404).json({
        message: "Stock not found",
      });
    }

    stock.previousPrice = stock.currentPrice;
    stock.currentPrice = req.body.currentPrice;

    await stock.save();

    res.status(200).json(stock);

  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

module.exports = {
  addStock,
  getAllStocks,
  getStockBySymbol,
  searchStocks,
  updateStockPrice,
};