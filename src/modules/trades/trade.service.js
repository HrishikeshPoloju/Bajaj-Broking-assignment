const { v4: uuidv4 } = require('uuid');

class TradeService {
    constructor() {
        // In-memory storage for trades
        this.trades = [];
    }

    /**
     * Create a new trade
     * @param {Object} tradeData 
     * @returns {Object} Created trade
     */
    createTrade(tradeData) {
        const trade = {
            id: uuidv4(),
            timestamp: new Date(),
            ...tradeData
        };
        this.trades.push(trade);
        return trade;
    }

    /**
     * Get all trades
     * @returns {Array} List of trades
     */
    getAllTrades() {
        return this.trades;
    }

    /**
     * Get trades for a specific order
     * @param {string} orderId 
     * @returns {Array} List of trades
     */
    getTradesByOrderId(orderId) {
        return this.trades.filter(t => t.orderId === orderId);
    }
}

module.exports = new TradeService();
