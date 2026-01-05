const axios = require('axios');

class TradingSDK {
    /**
     * Initialize SDK
     * @param {string} baseURL - Base URL of the API (default: http://localhost:3000)
     */
    constructor(baseURL = 'http://localhost:3000') {
        this.client = axios.create({
            baseURL: baseURL,
            headers: {
                'Content-Type': 'application/json'
            }
        });
    }

    /**
     * Get list of tradable instruments
     * @returns {Promise<Array>} List of instruments
     */
    async getInstruments() {
        try {
            const response = await this.client.get('/api/v1/instruments');
            return response.data;
        } catch (error) {
            this._handleError(error);
        }
    }

    /**
     * Place a new order
     * @param {Object} orderPayload 
     * @returns {Promise<Object>} Created order
     */
    async placeOrder(orderPayload) {
        try {
            const response = await this.client.post('/api/v1/orders', orderPayload);
            return response.data;
        } catch (error) {
            this._handleError(error);
        }
    }

    /**
     * Get order status
     * @param {string} orderId 
     * @returns {Promise<Object>} Order details
     */
    async getOrderStatus(orderId) {
        try {
            const response = await this.client.get(`/api/v1/orders/${orderId}`);
            return response.data;
        } catch (error) {
            this._handleError(error);
        }
    }

    /**
     * Get executed trades
     * @returns {Promise<Array>} List of trades
     */
    async getTrades() {
        try {
            const response = await this.client.get('/api/v1/trades');
            return response.data;
        } catch (error) {
            this._handleError(error);
        }
    }

    /**
     * Get portfolio
     * @returns {Promise<Array>} Portfolio positions
     */
    async getPortfolio() {
        try {
            const response = await this.client.get('/api/v1/portfolio');
            return response.data;
        } catch (error) {
            this._handleError(error);
        }
    }

    /**
     * Internal error handler
     * @param {Error} error 
     */
    _handleError(error) {
        if (error.response) {
            // Server responded with a status code outside 2xx
            const message = error.response.data.error ? error.response.data.error.message : error.response.statusText;
            throw new Error(`API Error: ${error.response.status} - ${message}`);
        } else if (error.request) {
            // No response received
            throw new Error('Network Error: No response received from server');
        } else {
            // Request setup error
            throw new Error(`SDK Error: ${error.message}`);
        }
    }
}

module.exports = TradingSDK;
