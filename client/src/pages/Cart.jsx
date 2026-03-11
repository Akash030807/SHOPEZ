import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useNavigate, Link } from 'react-router-dom';

const Cart = () => {
    const [cartItems, setCartItems] = useState([]);
    const [loading, setLoading] = useState(true);
    const navigate = useNavigate();

    const fetchCart = async () => {
        const token = localStorage.getItem('token');
        if (!token) {
            setLoading(false);
            return;
        }
        try {
            const res = await axios.get('http://localhost:5000/api/cart', {
                headers: { 'x-auth-token': token }
            });
            setCartItems(res.data);
            setLoading(false);
        } catch (err) {
            console.error(err);
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchCart();
    }, []);

    const subtotal = cartItems.reduce((acc, item) => acc + (item.price * Number(item.quantity)), 0);
    const totalDiscount = cartItems.reduce((acc, item) => acc + (item.price * (item.discount/100) * Number(item.quantity)), 0);
    const total = subtotal - totalDiscount;

    if (loading) return <div className="container py-20 text-center">Loading your bag...</div>;

    return (
        <div className="container py-10">
            <div className="cart-layout">
                {/* Left Section - Items */}
                <div style={{background: 'white', padding: '1.5rem', borderRadius: '4px', border: '1px solid #e5e7eb'}}>
                    {cartItems.length === 0 ? (
                        <div style={{textAlign: 'center', padding: '2rem'}}>
                            <p className="text-muted">Your bag is empty.</p>
                            <Link to="/products" style={{color: 'var(--primary)', textDecoration: 'none'}}>Shop now</Link>
                        </div>
                    ) : (
                        cartItems.map(item => (
                            <div key={item._id} style={{display: 'flex', gap: '1.5rem', paddingBottom: '1.5rem', marginBottom: '1.5rem', borderBottom: '1px solid #f3f4f6'}}>
                                <img src={item.mainImg} alt={item.title} style={{width: '100px', height: '100px', objectFit: 'cover', borderRadius: '4px'}} />
                                <div style={{flex: '1'}}>
                                    <h3 style={{fontSize: '1.1rem', marginBottom: '4px'}}>{item.title}</h3>
                                    <p style={{fontSize: '0.85rem', color: '#6b7280', marginBottom: '8px'}}>{item.description}</p>
                                    <div style={{display: 'flex', gap: '1.5rem', fontSize: '0.9rem', color: '#4b5563', marginBottom: '10px'}}>
                                        <div><strong>Size:</strong> {item.size}</div>
                                        <div><strong>Quantity:</strong> {item.quantity}</div>
                                    </div>
                                    <div style={{fontWeight: '700'}}>Price: ₹ {item.price}</div>
                                    <button style={{marginTop: '10px', background: 'none', border: 'none', color: '#666', cursor: 'pointer', fontSize: '0.85rem'}}>Remove</button>
                                </div>
                            </div>
                        ))
                    )}
                </div>

                {/* Right Section - Price Details */}
                <div>
                    <div className="price-details-card">
                        <h3 style={{fontSize: '1.25rem', color: '#6b7280', fontWeight: '500', marginBottom: '1.5rem'}}>Price Details</h3>
                        <div className="price-row">
                            <span>Total MRP:</span>
                            <span>₹ {subtotal}</span>
                        </div>
                        <div className="price-row" style={{color: '#16a34a'}}>
                            <span>Discount on MRP:</span>
                            <span>- ₹ {Math.round(totalDiscount)}</span>
                        </div>
                        <div className="price-row">
                            <span>Delivery Charges:</span>
                            <span style={{color: '#ef4444'}}>+ ₹ 0</span>
                        </div>
                        
                        <div className="final-price flex justify-between">
                            <span>Final Price:</span>
                            <span>₹ {Math.round(total)}</span>
                        </div>
                        
                        <button 
                            onClick={() => navigate('/checkout')}
                            className="btn-primary" 
                            style={{marginTop: '1.5rem', background: '#5048E5'}}
                        >
                            Place order
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Cart;
