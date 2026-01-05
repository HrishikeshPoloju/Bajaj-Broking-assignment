const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const setupLogger = require('./middleware/logger');
const { errorHandler } = require('./middleware/errorHandler');
const setupSwagger = require('./config/swagger');

// Import Modules
const instrumentRoutes = require('./modules/instruments');
const orderRoutes = require('./modules/orders');
const tradeRoutes = require('./modules/trades').routes;
const portfolioRoutes = require('./modules/portfolio').routes;

const app = express();

// Security & Utility Middleware
app.use(helmet());
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Logging
setupLogger(app);

// Swagger Documentation
setupSwagger(app);

// Health Check
app.get('/health', (req, res) => {
    res.status(200).json({ status: 'UP', timestamp: new Date() });
});

// Routes
app.use('/api/v1/instruments', instrumentRoutes);
app.use('/api/v1/orders', orderRoutes);
app.use('/api/v1/trades', tradeRoutes);
app.use('/api/v1/portfolio', portfolioRoutes);

// 404 Handler
app.use((req, res, next) => {
    res.status(404).json({
        success: false,
        error: {
            code: 404,
            message: 'Endpoint not found'
        }
    });
});

// Global Error Handler
app.use(errorHandler);

module.exports = app;
