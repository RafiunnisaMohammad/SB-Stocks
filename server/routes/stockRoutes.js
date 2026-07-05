const express = require("express");
const router = express.Router();

const {
  addStock,
  getAllStocks,
  getStockBySymbol,
  updateStockPrice,
} = require("../controllers/stockController");

// Add Stock
router.post("/", addStock);

// Get All Stocks
router.get("/", getAllStocks);

// Get Single Stock
router.get("/:symbol", getStockBySymbol);

// Update Stock Price
router.put("/:symbol", updateStockPrice);

module.exports = router;