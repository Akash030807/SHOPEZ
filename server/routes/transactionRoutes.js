const express = require('express');
const router = express.Router();
const transactionController = require('../controllers/transactionController');
const auth = require('../middleware/auth');

router.post('/trade', auth, transactionController.executeTrade);
router.get('/history', auth, transactionController.getUserTransactions);

module.exports = router;
