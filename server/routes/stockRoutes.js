const express = require("express");
const router = express.Router();
const { protect, admin } = require("../middleware/authMiddleware");

const {
  addStock,
  getAllStocks,
  getStockBySymbol,
  searchStocks,
  updateStockPrice,
} = require("../controllers/stockController");

// Add Stock
router.post("/", protect, admin, addStock);

// Get All Stocks
router.get("/", getAllStocks);

// Search Stocks
router.get("/search", searchStocks);

// Get Single Stock
router.get("/:symbol", getStockBySymbol);

// Update Stock Price
router.put("/:symbol", protect, admin, updateStockPrice);

  

module.exports = router;