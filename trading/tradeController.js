const trades = []; // temporary in-memory storage

// BUY STOCK
exports.buyStock = (req, res) => {
    const { stockName, quantity, price } = req.body;

    if (!stockName || !quantity || !price) {
        return res.status(400).json({ message: "All fields are required" });
    }

    const trade = {
        id: trades.length + 1,
        type: "BUY",
        stockName,
        quantity,
        price,
        total: quantity * price,
        date: new Date()
    };

    trades.push(trade);

    res.status(201).json({
        message: "Stock bought successfully",
        trade
    });
};

// SELL STOCK
exports.sellStock = (req, res) => {
    const { stockName, quantity, price } = req.body;

    if (!stockName || !quantity || !price) {
        return res.status(400).json({ message: "All fields are required" });
    }

    const trade = {
        id: trades.length + 1,
        type: "SELL",
        stockName,
        quantity,
        price,
        total: quantity * price,
        date: new Date()
    };

    trades.push(trade);

    res.status(201).json({
        message: "Stock sold successfully",
        trade
    });
};

// GET ALL TRADES
exports.getTrades = (req, res) => {
    res.status(200).json({
        totalTrades: trades.length,
        trades
    });
};