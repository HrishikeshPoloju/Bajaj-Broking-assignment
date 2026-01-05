const tradeRoutes = require('./trade.routes');
const tradeService = require('./trade.service');

// Export functionality as well as routes for inter-module communication
module.exports = {
    routes: tradeRoutes,
    service: tradeService
};
