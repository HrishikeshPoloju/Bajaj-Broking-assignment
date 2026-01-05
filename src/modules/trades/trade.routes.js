const express = require('express');
const tradeController = require('./trade.controller');

const router = express.Router();

router.get('/', tradeController.getTrades);

module.exports = router;
