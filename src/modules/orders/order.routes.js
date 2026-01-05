const express = require('express');
const orderController = require('./order.controller');

const router = express.Router();

router.post('/', orderController.placeOrder);
router.get('/:orderId', orderController.getOrder);

module.exports = router;
