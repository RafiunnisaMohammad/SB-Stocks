const express = require("express");
const router = express.Router();

const tradeController = require("./tradeController");

router.post("/buy", tradeController.buyStock);
router.post("/sell", tradeController.sellStock);
router.get("/all", tradeController.getTrades);

module.exports = router;