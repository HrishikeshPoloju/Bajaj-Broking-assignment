const request = require('supertest');
const app = require('../src/app');

describe('Instruments API', () => {
    it('GET /api/v1/instruments - should return list of instruments', async () => {
        const response = await request(app).get('/api/v1/instruments');

        expect(response.status).toBe(200);
        expect(Array.isArray(response.body)).toBe(true);
        expect(response.body.length).toBeGreaterThan(0);

        const firstInstrument = response.body[0];
        expect(firstInstrument).toHaveProperty('symbol');
        expect(firstInstrument).toHaveProperty('exchange');
        expect(firstInstrument).toHaveProperty('instrumentType');
        expect(firstInstrument).toHaveProperty('lastTradedPrice');
    });
});
