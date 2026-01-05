const tradeService = require('./trade.service');

class TradeController {
    /**
     * Get executed trades
     * @param {import('express').Request} req 
     * @param {import('express').Response} res 
     * @param {import('express').NextFunction} next 
     */
    getTrades(req, res, next) {
        try {
            const trades = tradeService.getAllTrades();
            res.status(200).json(trades);
        } catch (error) {
            next(error);
        }
    }
}

module.exports = new TradeController();
