const request = require('supertest');
const app = require('../src/app');
const { ORDER_SIDE, ORDER_TYPE, ORDER_STATUS } = require('../src/config/constants');
const tradeService = require('../src/modules/trades').service;
const portfolioService = require('../src/modules/portfolio').service;

describe('Orders API', () => {
    // Clear state before running
    // Note: Since we use in-memory singletons, we rely on restarting or manual clearing. 
    // For unit tests, we'd mock services, but here we do Integration testing on the real app.

    it('POST /api/v1/orders - Validation Error (Missing Quantity)', async () => {
        const response = await request(app)
            .post('/api/v1/orders')
            .send({
                symbol: 'AAPL',
                side: ORDER_SIDE.BUY,
                orderType: ORDER_TYPE.MARKET
                // missing quantity
            });

        expect(response.status).toBe(400);
        expect(response.body.success).toBe(false);
    });

    it('POST /api/v1/orders - MARKET BUY executes immediately', async () => {
        const payload = {
            symbol: 'AAPL',
            side: ORDER_SIDE.BUY,
            orderType: ORDER_TYPE.MARKET,
            quantity: 10
        };

        const response = await request(app)
            .post('/api/v1/orders')
            .send(payload);

        expect(response.status).toBe(201);
        expect(response.body.status).toBe(ORDER_STATUS.EXECUTED);
        expect(response.body.filledQuantity).toBe(10);

        const orderId = response.body.id;

        // Verify Trade Created
        const trades = tradeService.getTradesByOrderId(orderId);
        expect(trades.length).toBe(1);
        expect(trades[0].quantity).toBe(10);

        // Verify Portfolio Updated
        const position = portfolioService.getPosition('AAPL');
        expect(position).not.toBeNull();
        expect(position.quantity).toBeGreaterThanOrEqual(10);
    });

    it('POST /api/v1/orders - LIMIT BUY remains PLACED', async () => {
        const payload = {
            symbol: 'GOOGL',
            side: ORDER_SIDE.BUY,
            orderType: ORDER_TYPE.LIMIT,
            quantity: 5,
            price: 2500.00
        };

        const response = await request(app)
            .post('/api/v1/orders')
            .send(payload);

        expect(response.status).toBe(201);
        expect(response.body.status).toBe(ORDER_STATUS.PLACED);

        // Verify Message
        expect(response.body.message).toBe('Order placed successfully');
    });

    it('GET /api/v1/orders/:orderId - Fetch Order Status', async () => {
        // Create an order first
        const payload = {
            symbol: 'TSLA',
            side: ORDER_SIDE.BUY,
            orderType: ORDER_TYPE.MARKET,
            quantity: 1
        };

        const createRes = await request(app).post('/api/v1/orders').send(payload);
        const orderId = createRes.body.id;

        const response = await request(app).get(`/api/v1/orders/${orderId}`);

        expect(response.status).toBe(200);
        expect(response.body.id).toBe(orderId);
        expect(response.body.symbol).toBe('TSLA');
    });
});
