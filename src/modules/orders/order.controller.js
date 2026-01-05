const orderService = require('./order.service');
const { createOrderSchema } = require('./order.validation');
const { AppError } = require('../../middleware/errorHandler');

class OrderController {
    /**
     * Place Order
     */
    async placeOrder(req, res, next) {
        try {
            // Validate Input
            const { error, value } = createOrderSchema.validate(req.body);
            if (error) {
                throw new AppError(error.details[0].message, 400);
            }

            const order = await orderService.placeOrder(value);
            res.status(201).json(order);
        } catch (error) {
            next(error);
        }
    }

    /**
     * Get Order Status
     */
    getOrder(req, res, next) {
        try {
            const { orderId } = req.params;
            const order = orderService.getOrder(orderId);

            if (!order) {
                throw new AppError('Order not found', 404);
            }

            res.status(200).json(order);
        } catch (error) {
            next(error);
        }
    }
}

module.exports = new OrderController();
