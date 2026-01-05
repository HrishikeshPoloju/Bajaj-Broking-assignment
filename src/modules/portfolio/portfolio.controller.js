const portfolioService = require('./portfolio.service');

class PortfolioController {
    /**
     * Get user portfolio
     * @param {import('express').Request} req 
     * @param {import('express').Response} res 
     * @param {import('express').NextFunction} next 
     */
    getPortfolio(req, res, next) {
        try {
            const portfolio = portfolioService.getPortfolio();
            res.status(200).json(portfolio);
        } catch (error) {
            next(error);
        }
    }
}

module.exports = new PortfolioController();
