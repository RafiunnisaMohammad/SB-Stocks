const Stock = require("../models/Stock");

// Add a new stock
const addStock = async (req, res) => {
  try {
    const {
  symbol,
  companyName,
  currentPrice,
  sector,
  marketCap,
  pe,
  volume,
  high,
  low,
} = req.body;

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

  marketCap,
  pe,
  volume,
  high,
  low,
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

    // Update previous price only if current price is changing
if (req.body.currentPrice !== undefined) {
  stock.previousPrice = stock.currentPrice;
  stock.currentPrice = req.body.currentPrice;
}

// Update other fields if provided
if (req.body.companyName)
  stock.companyName = req.body.companyName;

if (req.body.sector)
  stock.sector = req.body.sector;

if (req.body.marketCap)
  stock.marketCap = req.body.marketCap;

if (req.body.pe !== undefined)
  stock.pe = req.body.pe;

if (req.body.volume)
  stock.volume = req.body.volume;

if (req.body.high !== undefined)
  stock.high = req.body.high;

if (req.body.low !== undefined)
  stock.low = req.body.low;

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