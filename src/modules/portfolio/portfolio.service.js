const { ORDER_SIDE } = require('../../config/constants');
const instrumentService = require('../instruments/instrument.service');

class PortfolioService {
    constructor() {
        // Map<Symbol, Position>
        this.portfolio = new Map();
    }

    /**
     * Update portfolio after a trade
     * @param {string} symbol 
     * @param {string} side 
     * @param {number} quantity 
     * @param {number} price 
     */
    updatePortfolio(symbol, side, quantity, price) {
        let position = this.portfolio.get(symbol);

        if (!position) {
            position = {
                symbol: symbol,
                quantity: 0,
                averagePrice: 0,
                totalCost: 0
            };
        }

        if (side === ORDER_SIDE.BUY) {
            const newQuantity = position.quantity + quantity;
            const newTotalCost = position.totalCost + (quantity * price);

            position.quantity = newQuantity;
            position.totalCost = newTotalCost;
            position.averagePrice = newQuantity > 0 ? newTotalCost / newQuantity : 0;
        } else if (side === ORDER_SIDE.SELL) {
            // FIFO or Average cost? Simplified: reduce quantity, keep average price same for PnL calculation purposes, 
            // but for simple portfolio tracking we just reduce quantity.
            // If we sell all, quantity becomes 0.

            // Check if user has enough quantity? (Should be done in Order Validation, but safe check here)
            // Assuming valid trade passed down.

            position.quantity -= quantity;
            if (position.quantity < 0) position.quantity = 0; // Should not happen if validated

            // On SELL, average price doesn't technically change in simple accounting, 
            // but realized PnL happens. usage: "Current Value" is derived.
            // We update totalCost proportionally to reduce it locally?
            // Actually, Average Price only changes on BUY.
            if (position.quantity === 0) {
                position.averagePrice = 0;
                position.totalCost = 0;
            } else {
                position.totalCost = position.quantity * position.averagePrice;
            }
        }

        if (position.quantity > 0) {
            this.portfolio.set(symbol, position);
        } else {
            this.portfolio.delete(symbol);
        }

        return position;
    }

    /**
     * Get user portfolio
     * @returns {Array} List of portfolio positions
     */
    getPortfolio() {
        const positions = [];
        for (const [symbol, position] of this.portfolio.entries()) {
            const instrument = instrumentService.getInstrumentBySymbol(symbol);
            const lastTradedPrice = instrument ? instrument.lastTradedPrice : 0;

            positions.push({
                symbol: position.symbol,
                quantity: position.quantity,
                averagePrice: parseFloat(position.averagePrice.toFixed(2)),
                currentValue: parseFloat((position.quantity * lastTradedPrice).toFixed(2))
            });
        }
        return positions;
    }

    /**
     * Get position for a symbol
     * @param {string} symbol 
     * @returns {Object|null} Position or null
     */
    getPosition(symbol) {
        return this.portfolio.get(symbol) || null;
    }
}

module.exports = new PortfolioService();
