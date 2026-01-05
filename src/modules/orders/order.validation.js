const Joi = require('joi');
const { ORDER_SIDE, ORDER_TYPE } = require('../../config/constants');

const createOrderSchema = Joi.object({
    symbol: Joi.string().required().uppercase(),
    side: Joi.string().valid(...Object.values(ORDER_SIDE)).required(),
    orderType: Joi.string().valid(...Object.values(ORDER_TYPE)).required(),
    quantity: Joi.number().integer().min(1).required(),
    price: Joi.when('orderType', {
        is: ORDER_TYPE.LIMIT,
        then: Joi.number().positive().required(),
        otherwise: Joi.optional()
    })
});

module.exports = {
    createOrderSchema
};
