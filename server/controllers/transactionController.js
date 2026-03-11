const Transaction = require('../models/Transaction');
const User = require('../models/User');
const Stock = require('../models/Stock');

exports.executeTrade = async (req, res) => {
    const { stockId, type, quantity } = req.body;
    const userId = req.user.id; // From auth middleware

    try {
        const user = await User.findById(userId);
        const stock = await Stock.findById(stockId);

        if (!user || !stock) return res.status(404).json({ msg: 'User or Stock not found' });

        const totalPrice = stock.currentPrice * quantity;

        if (type === 'BUY') {
            if (user.balance < totalPrice) {
                return res.status(400).json({ msg: 'Insufficient balance' });
            }

            // Update balance
            user.balance -= totalPrice;

            // Update portfolio
            const holdingIndex = user.portfolio.findIndex(h => h.stock.toString() === stockId);
            if (holdingIndex > -1) {
                // Update average price and quantity
                const currentHoldings = user.portfolio[holdingIndex];
                const newTotalQuantity = currentHoldings.quantity + quantity;
                const newAveragePrice = ((currentHoldings.averagePrice * currentHoldings.quantity) + (stock.currentPrice * quantity)) / newTotalQuantity;
                
                user.portfolio[holdingIndex].quantity = newTotalQuantity;
                user.portfolio[holdingIndex].averagePrice = newAveragePrice;
            } else {
                user.portfolio.push({ stock: stockId, quantity, averagePrice: stock.currentPrice });
            }
        } else if (type === 'SELL') {
            const holdingIndex = user.portfolio.findIndex(h => h.stock.toString() === stockId);
            if (holdingIndex === -1 || user.portfolio[holdingIndex].quantity < quantity) {
                return res.status(400).json({ msg: 'Insufficient stocks to sell' });
            }

            // Update balance
            user.balance += totalPrice;

            // Update portfolio
            user.portfolio[holdingIndex].quantity -= quantity;
            if (user.portfolio[holdingIndex].quantity === 0) {
                user.portfolio.splice(holdingIndex, 1);
            }
        }

        const transaction = new Transaction({
            user: userId,
            stock: stockId,
            type,
            quantity,
            pricePerStock: stock.currentPrice,
            totalPrice
        });

        await transaction.save();
        await user.save();

        res.json({ msg: 'Trade executed successfully', transaction, balance: user.balance, portfolio: user.portfolio });
    } catch (err) {
        console.error(err);
        res.status(500).json({ msg: 'Server error' });
    }
};

exports.getUserTransactions = async (req, res) => {
    try {
        const transactions = await Transaction.find({ user: req.user.id }).populate('stock').sort({ timestamp: -1 });
        res.json(transactions);
    } catch (err) {
        res.status(500).json({ msg: 'Server error' });
    }
};
