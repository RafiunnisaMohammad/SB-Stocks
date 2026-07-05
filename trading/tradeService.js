// Business logic layer (optional but good practice)

let trades = [];

const addTrade = (trade) => {
    trades.push(trade);
    return trade;
};

const getAllTrades = () => {
    return trades;
};

module.exports = {
    addTrade,
    getAllTrades
};