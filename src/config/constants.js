// Order Sides
const ORDER_SIDE = {
    BUY: 'BUY',
    SELL: 'SELL'
};

// Order Types
const ORDER_TYPE = {
    MARKET: 'MARKET',
    LIMIT: 'LIMIT'
};

// Order Statuses
const ORDER_STATUS = {
    NEW: 'NEW',
    PLACED: 'PLACED',
    EXECUTED: 'EXECUTED',
    CANCELLED: 'CANCELLED',
    REJECTED: 'REJECTED'
};

module.exports = {
    ORDER_SIDE,
    ORDER_TYPE,
    ORDER_STATUS
};
