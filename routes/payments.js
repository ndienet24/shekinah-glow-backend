const express = require('express');
const axios = require('axios');
const Order = require('../models/Order');
const nodemailer = require('nodemailer');

const router = express.Router();

// EMAIL TRANSPORT
const transporter = nodemailer.createTransport({
    service: 'gmail',
    auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS
    }
});

// PAYSTACK VERIFY
router.post('/verify-paystack', async (req, res) => {
    const { reference, customer } = req.body;

    try {
        const response = await axios.get(
            `https://api.paystack.co/transaction/verify/${reference}`,
            {
                headers: {
                    Authorization: `Bearer ${process.env.PAYSTACK_SECRET_KEY}`
                }
            }
        );

        if(response.data.data.status === "success") {

            const order = new Order({
                name: customer.name,
                email: customer.email,
                items: customer.items,
                amount: response.data.data.amount / 100,
                paymentMethod: "Paystack",
                reference
            });

            await order.save();

            await transporter.sendMail({
                from: process.env.EMAIL_USER,
                to: customer.email,
                subject: "Shekinah Glow Order Confirmation",
                text: `Thank you for your order! Reference: ${reference}`
            });

            res.json({ message: "Payment verified & order saved" });
        }

    } catch(error) {
        res.status(500).json({ error: error.message });
    }
});

module.exports = router;
