const Order = require('../models/Order');
const Cart = require('../models/Cart');

exports.createOrder = async (req, res) => {
    try {
        const { shippingAddress, paymentMethod, productRequirements } = req.body;
        const cart = await Cart.findOne({ user: req.user.id }).populate('items.product');
        if (!cart || cart.items.length === 0) return res.status(400).json({ msg: 'Cart is empty' });

        const totalAmount = cart.items.reduce((acc, item) => acc + (item.product.price * item.quantity), 0);

        const newOrder = new Order({
            user: req.user.id,
            products: cart.items.map(item => ({
                product: item.product._id,
                quantity: item.quantity,
                price: item.product.price
            })),
            totalAmount,
            shippingAddress,
            paymentMethod,
            productRequirements
        });

        const order = await newOrder.save();
        await Cart.findOneAndDelete({ user: req.user.id }); // Clear cart after order
        res.json(order);
    } catch (err) {
        res.status(500).send('Server error');
    }
};

exports.getUserOrders = async (req, res) => {
    try {
        const orders = await Order.find({ user: req.user.id }).sort({ createdAt: -1 });
        res.json(orders);
    } catch (err) {
        res.status(500).send('Server error');
    }
};
