const express = require('express');
const Order = require('../models/Order');

const router = express.Router();

router.get('/orders', async (req, res) => {
    const orders = await Order.find().sort({ date: -1 });
    res.json(orders);
});

module.exports = router;
