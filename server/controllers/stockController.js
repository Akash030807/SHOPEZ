const Stock = require('../models/Stock');

// Get all stocks
exports.getStocks = async (req, res) => {
    try {
        const stocks = await Stock.find();
        res.json(stocks);
    } catch (err) {
        res.status(500).json({ msg: 'Server error' });
    }
};

// Get stock by symbol
exports.getStockBySymbol = async (req, res) => {
    try {
        const stock = await Stock.findOne({ symbol: req.params.symbol.toUpperCase() });
        if (!stock) return res.status(404).json({ msg: 'Stock not found' });
        res.json(stock);
    } catch (err) {
        res.status(500).json({ msg: 'Server error' });
    }
};

// Create/Update stock (Admin only)
exports.upsertStock = async (req, res) => {
    const { symbol, name, currentPrice } = req.body;
    try {
        let stock = await Stock.findOne({ symbol: symbol.toUpperCase() });
        if (stock) {
            stock.currentPrice = currentPrice;
            stock.lastUpdated = Date.now();
            await stock.save();
        } else {
            stock = new Stock({ symbol: symbol.toUpperCase(), name, currentPrice });
            await stock.save();
        }
        res.json(stock);
    } catch (err) {
        res.status(500).json({ msg: 'Server error' });
    }
};
