const express = require('express');
const router = express.Router();
const stockController = require('../controllers/stockController');
const auth = require('../middleware/auth');

router.get('/', stockController.getStocks);
router.get('/:symbol', stockController.getStockBySymbol);
router.post('/', auth, stockController.upsertStock); // Should ideally be admin only

module.exports = router;
