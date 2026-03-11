const { Orders, Cart } = require('../models/Schema');

exports.createOrder = async (req, res) => {
    try {
        const { name, email, mobile, address, pincode, paymentMethod } = req.body;
        const cartItems = await Cart.find({ userId: req.user.id });

        if (!cartItems || cartItems.length === 0) {
            return res.status(400).json({ msg: 'Cart is empty' });
        }

        const orders = [];
        for (const item of cartItems) {
            const newOrder = new Orders({
                userId: req.user.id,
                name: name || '',
                email: email || '',
                mobile: mobile || '',
                address: address || '',
                pincode: pincode || '',
                title: item.title,
                description: item.description,
                mainImg: item.mainImg,
                size: item.size,
                quantity: Number(item.quantity),
                price: item.price,
                discount: item.discount,
                paymentMethod: paymentMethod || 'COD',
                orderDate: new Date().toLocaleDateString(),
                deliveryDate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toLocaleDateString(), // 7 days later
                orderStatus: 'order placed'
            });
            const savedOrder = await newOrder.save();
            orders.push(savedOrder);
        }

        // Clear cart after order
        await Cart.deleteMany({ userId: req.user.id });

        res.json({ msg: 'Order placed successfully', orders });
    } catch (err) {
        console.error(err);
        res.status(500).send('Server error');
    }
};

exports.getUserOrders = async (req, res) => {
    try {
        const orders = await Orders.find({ userId: req.user.id }).sort({ orderDate: -1 });
        res.json(orders);
    } catch (err) {
        res.status(500).send('Server error');
    }
};

exports.getAllOrders = async (req, res) => {
    try {
        const orders = await Orders.find().sort({ orderDate: -1 });
        res.json(orders);
    } catch (err) {
        res.status(500).send('Server error');
    }
};
