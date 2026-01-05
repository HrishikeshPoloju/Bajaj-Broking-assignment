const express = require('express');
const portfolioController = require('./portfolio.controller');

const router = express.Router();

router.get('/', portfolioController.getPortfolio);

module.exports = router;
