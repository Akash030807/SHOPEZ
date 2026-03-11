import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

const Profile = () => {
    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(true);
    const user = JSON.parse(localStorage.getItem('user'));
    const navigate = useNavigate();

    useEffect(() => {
        const fetchOrders = async () => {
            const token = localStorage.getItem('token');
            try {
                const res = await axios.get('http://localhost:5000/api/orders', {
                    headers: { 'x-auth-token': token }
                });
                setOrders(res.data);
                setLoading(false);
            } catch (err) {
                console.error(err);
                setLoading(false);
            }
        };
        fetchOrders();
    }, []);

    const handleLogout = () => {
        localStorage.removeItem('token');
        localStorage.removeItem('user');
        navigate('/login');
    };

    if (loading) return <div className="container py-20 text-center">Loading orders...</div>;

    return (
        <div className="container py-10">
            <div style={{display: 'flex', gap: '2rem'}}>
                {/* Left Section - User Details */}
                <div style={{flex: '0 0 300px'}}>
                    <div className="summary-card" style={{padding: '1.5rem', background: '#f9fafb', borderRadius: '8px', border: '1px solid #e5e7eb'}}>
                        <div style={{marginBottom: '10px'}}><strong>Username:</strong> {user.username}</div>
                        <div style={{marginBottom: '10px'}}><strong>Email:</strong> {user.email}</div>
                        <div style={{marginBottom: '20px'}}><strong>Orders:</strong> {orders.length}</div>
                        <button onClick={handleLogout} className="btn-danger" style={{width: '100%'}}>Logout</button>
                    </div>
                </div>

                {/* Right Section - Orders */}
                <div style={{flex: '1'}}>
                    <h2 style={{marginBottom: '1.5rem', fontSize: '1.5rem', color: '#374151'}}>Orders</h2>
                    <div className="space-y-6">
                        {orders.map(order => (
                            <div key={order._id} className="summary-card" style={{display: 'flex', gap: '1.5rem', padding: '1.5rem', marginBottom: '1.5rem'}}>
                                <img src={order.mainImg} alt={order.title} style={{width: '120px', height: '120px', objectFit: 'cover', borderRadius: '4px'}} />
                                <div style={{flex: '1', fontSize: '0.9rem', color: '#4b5563'}}>
                                    <h3 style={{fontSize: '1.1rem', color: '#111827', marginBottom: '8px'}}>{order.title}</h3>
                                    <p style={{marginBottom: '15px', color: '#6b7280'}}>{order.description}</p>
                                    <div style={{display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '10px', marginBottom: '10px'}}>
                                        <div><strong>Size:</strong> {order.size}</div>
                                        <div><strong>Quantity:</strong> {order.quantity}</div>
                                        <div><strong>Price:</strong> ₹ {order.price}</div>
                                    </div>
                                    <div style={{display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px', marginBottom: '10px'}}>
                                        <div><strong>Payment method:</strong> {order.paymentMethod}</div>
                                        <div><strong>Address:</strong> {order.address}</div>
                                    </div>
                                    <div style={{display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px', marginBottom: '15px'}}>
                                        <div><strong>Pincode:</strong> {order.pincode}</div>
                                        <div><strong>Ordered on:</strong> {order.orderDate}</div>
                                    </div>
                                    <div style={{marginBottom: '15px'}}><strong>Order status:</strong> {order.orderStatus}</div>
                                    <button className="btn-danger" style={{padding: '5px 15px', fontSize: '0.85rem'}}>Cancel</button>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Profile;
