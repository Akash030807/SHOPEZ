import React, { useState } from 'react';
import { useCart } from '../context/CartContext';
import { useNavigate } from 'react-router-dom';

const Checkout = () => {
    const { cart, cartTotal, clearCart } = useCart();
    const [address, setAddress] = useState('');
    const [payment, setPayment] = useState('Credit Card');
    const navigate = useNavigate();

    const handlePlaceOrder = (e) => {
        e.preventDefault();
        // Here you would call the backend API /api/orders
        alert('Order Placed Successfully!');
        clearCart();
        navigate('/profile'); // Redirect to profile to see order
    };

    return (
        <div className="checkout">
            <h1>Order Details</h1>
            <div className="checkout-content">
                <form onSubmit={handlePlaceOrder}>
                    <div className="form-group">
                        <label>Shipping Address</label>
                        <textarea value={address} onChange={(e) => setAddress(e.target.value)} required />
                    </div>
                    <div className="form-group">
                        <label>Payment Method</label>
                        <select value={payment} onChange={(e) => setPayment(e.target.value)}>
                            <option>Credit Card</option>
                            <option>PayPal</option>
                            <option>Cash on Delivery</option>
                        </select>
                    </div>
                    <button type="submit" className="btn btn-primary">Place Order</button>
                </form>
                <div className="order-summary">
                    <h3>Review Order</h3>
                    {cart.map(item => (
                        <div key={item._id} className="summary-item">
                            <span>{item.name} x {item.quantity}</span>
                            <span>${item.price * item.quantity}</span>
                        </div>
                    ))}
                    <hr />
                    <div className="total">
                        <strong>Total: ${cartTotal}</strong>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Checkout;
