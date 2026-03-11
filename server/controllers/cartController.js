const { Cart, Product } = require('../models/Schema');

exports.getCart = async (req, res) => {
    try {
        const cartItems = await Cart.find({ userId: req.user.id });
        res.json(cartItems);
    } catch (err) {
        res.status(500).send('Server error');
    }
};

exports.addToCart = async (req, res) => {
    try {
        const { productId, size, quantity } = req.body;
        const product = await Product.findById(productId);
        
        if (!product) return res.status(404).json({ msg: 'Product not found' });

        const newCartItem = new Cart({
            userId: req.user.id,
            title: product.title,
            description: product.description,
            mainImg: product.mainImg,
            size: size || 'M',
            quantity: quantity.toString(),
            price: product.price,
            discount: product.discount
        });

        await newCartItem.save();
        res.json(newCartItem);
    } catch (err) {
        res.status(500).send('Server error');
    }
};

exports.removeFromCart = async (req, res) => {
    try {
        await Cart.findByIdAndDelete(req.params.id);
        res.json({ msg: 'Item removed from cart' });
    } catch (err) {
        res.status(500).send('Server error');
    }
};
