const express = require('express');
const router = express.Router();
const { getCart, addToCart } = require('../controllers/cartController');
const auth = require('../middleware/auth');

router.get('/', auth, getCart);
router.post('/', auth, addToCart);
router.delete('/:id', auth, require('../controllers/cartController').removeFromCart);

module.exports = router;
