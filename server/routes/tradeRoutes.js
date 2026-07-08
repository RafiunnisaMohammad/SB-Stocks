const express = require("express");
const router = express.Router();

const { protect } = require("../middleware/authMiddleware");
const {
  buyStock,
  sellStock,
  getPortfolio,
    getTransactions,
} = require("../controllers/tradeController");
// Buy Stock
router.post("/buy", protect, buyStock);
// Sell Stock
router.post("/sell", protect, sellStock);
// Get Portfolio
router.get("/portfolio", protect, getPortfolio);
// Get Transaction History
router.get("/transactions", protect, getTransactions);

module.exports = router;