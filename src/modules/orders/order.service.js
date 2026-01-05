const { v4: uuidv4 } = require('uuid');
const { ORDER_STATUS, ORDER_TYPE, ORDER_SIDE } = require('../../config/constants');
const { AppError } = require('../../middleware/errorHandler');
const instrumentService = require('../instruments/instrument.service');
const tradeService = require('../trades').service;
const portfolioService = require('../portfolio').service;

class OrderService {
    constructor() {
        this.orders = new Map();
    }

    /**
     * Place a new order
     * @param {Object} orderData 
     */
    async placeOrder(orderData) {
        // 1. Validate Instrument exists
        const instrument = instrumentService.getInstrumentBySymbol(orderData.symbol);
        if (!instrument) {
            throw new AppError(`Instrument not found: ${orderData.symbol}`, 404);
        }

        // 2. Validate Portfolio for SELL orders (Optional but good practice)
        if (orderData.side === ORDER_SIDE.SELL) {
            const position = portfolioService.getPosition(orderData.symbol);
            if (!position || position.quantity < orderData.quantity) {
                throw new AppError(`Insufficient position to sell ${orderData.quantity} ${orderData.symbol}`, 400);
            }
        }

        // 3. Create Order Object
        const order = {
            id: uuidv4(),
            timestamp: new Date(),
            status: ORDER_STATUS.NEW,
            filledQuantity: 0,
            ...orderData
        };

        // 4. Execution Simulation
        if (order.orderType === ORDER_TYPE.MARKET) {
            this.executeMarketOrder(order, instrument);
        } else {
            // LIMIT Order -> Remains PLACED
            order.status = ORDER_STATUS.PLACED;
            order.message = 'Order placed successfully';
        }

        this.orders.set(order.id, order);
        return order;
    }

    executeMarketOrder(order, instrument) {
        // Mock Execution: Immediate fill at Last Traded Price
        const executionPrice = instrument.lastTradedPrice;

        // Update Order
        order.status = ORDER_STATUS.EXECUTED;
        order.filledQuantity = order.quantity;
        order.price = executionPrice; // Record execution price
        order.message = 'Market order executed immediately';

        // Create Trade
        tradeService.createTrade({
            orderId: order.id,
            symbol: order.symbol,
            side: order.side,
            quantity: order.quantity, // Fully filled
            price: executionPrice
        });

        // Update Portfolio
        portfolioService.updatePortfolio(
            order.symbol,
            order.side,
            order.quantity,
            executionPrice
        );
    }

    getOrder(orderId) {
        return this.orders.get(orderId);
    }
}

module.exports = new OrderService();
