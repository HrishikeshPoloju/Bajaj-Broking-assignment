const morgan = require('morgan');

/**
 * Configure logging middleware
 */
const setupLogger = (app) => {
    // Log format: method url status response-time ms - content-length
    app.use(morgan('combined'));
};

module.exports = setupLogger;
