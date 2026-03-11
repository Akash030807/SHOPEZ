const express = require('express');
const router = express.Router();
const User = require('../models/User');
const auth = require('../middleware/auth');

router.get('/', auth, async (req, res) => {
    try {
        const user = await User.findById(req.user.id).populate('portfolio.stock');
        res.json({
            balance: user.balance,
            portfolio: user.portfolio
        });
    } catch (err) {
        res.status(500).json({ msg: 'Server error' });
    }
});

module.exports = router;
