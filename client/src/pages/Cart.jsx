import React from 'react';
import { useCart } from '../context/CartContext';
import { Link } from 'react-router-dom';
import { Trash2 } from 'lucide-react';

const Cart = () => {
    const { cart, removeFromCart, cartTotal } = useCart();

    if (cart.length === 0) {
        return (
            <div className="cart-empty">
                <h2>Your cart is empty</h2>
                <Link to="/products" className="btn btn-primary">Go Shopping</Link>
            </div>
        );
    }

    return (
        <div className="cart-page">
            <h1>Your Shopping Cart</h1>
            <div className="cart-container">
                <div className="cart-items">
                    {cart.map(item => (
                        <div key={item._id} className="cart-item">
                            <img src={item.image} alt={item.name} />
                            <div className="item-info">
                                <h3>{item.name}</h3>
                                <p>${item.price}</p>
                            </div>
                            <div className="item-actions">
                                <span>Qty: {item.quantity}</span>
                                <button onClick={() => removeFromCart(item._id)} className="btn-icon">
                                    <Trash2 size={18} />
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
                <div className="cart-summary">
                    <h3>Summary</h3>
                    <div className="summary-row">
                        <span>Total:</span>
                        <span>${cartTotal}</span>
                    </div>
                    <Link to="/checkout" className="btn btn-primary w-full">Proceed to Checkout</Link>
                </div>
            </div>
        </div>
    );
};

export default Cart;
