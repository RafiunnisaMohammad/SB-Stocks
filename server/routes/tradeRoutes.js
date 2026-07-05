const express = require("express");
const router = express.Router();

const { buyStock } = require("../controllers/tradeController");
const { protect } = require("../middleware/authMiddleware");

// Buy Stock
router.post("/buy", protect, buyStock);

module.exports = router;