import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

const AdminDashboard = () => {
    const [view, setView] = useState('dashboard'); 
    const [orders, setOrders] = useState([]);
    const [stats, setStats] = useState({ users: 1, products: 12, orders: 0 });
    const navigate = useNavigate();

    const handleLogout = () => {
        localStorage.removeItem('token');
        localStorage.removeItem('user');
        navigate('/login');
    };

    useEffect(() => {
        if (view === 'orders') {
            fetchOrders();
        }
        // Mocking stats for the UI look in SS
        setStats({ users: 1, products: 14, orders: 6 });
    }, [view]);

    const fetchOrders = async () => {
        const token = localStorage.getItem('token');
        try {
            const res = await axios.get('http://localhost:5000/api/orders/all', {
                headers: { 'x-auth-token': token }
            });
            setOrders(res.data);
        } catch (err) {
            console.error('Error fetching admin orders:', err);
        }
    };

    const DashboardView = () => (
        <div className="container py-10 animate-slide">
            <div className="admin-stats-grid">
                <div className="stat-card">
                    <h3>Total users</h3>
                    <div className="value">{stats.users}</div>
                    <button className="btn-view" onClick={() => setView('users')}>View all</button>
                </div>
                <div className="stat-card">
                    <h3>All Products</h3>
                    <div className="value">{stats.products}</div>
                    <button className="btn-view" onClick={() => setView('products')}>View all</button>
                </div>
                <div className="stat-card">
                    <h3>All Orders</h3>
                    <div className="value">{stats.orders}</div>
                    <button className="btn-view" onClick={() => setView('orders')}>View all</button>
                </div>
                <div className="stat-card">
                    <h3>Add Product</h3>
                    <div className="value">(new)</div>
                    <button className="btn-view" onClick={() => setView('new-product')}>Add now</button>
                </div>
            </div>

            <div className="summary-card" style={{maxWidth: '500px', background: '#252d3d', color: 'white', padding: '2rem'}}>
                <h3 style={{marginBottom: '1.5rem', textAlign: 'center', fontSize: '1.5rem'}}>Update banner</h3>
                <input 
                    type="text" 
                    placeholder="Banner url" 
                    style={{width: '100%', padding: '12px', background: '#1c222d', border: '1px solid #374151', color: 'white', marginBottom: '1.5rem', borderRadius: '4px'}}
                />
                <div style={{textAlign: 'center'}}>
                    <button className="btn-view" style={{borderColor: '#f97316', color: '#f97316', padding: '10px 30px'}}>Update</button>
                </div>
            </div>
        </div>
    );

    const OrdersView = () => (
        <div className="container py-10 animate-slide">
            <h2 style={{color: '#9ca3af', marginBottom: '2rem', fontSize: '2rem'}}>Orders</h2>
            {orders.length === 0 ? (
                <p style={{color: '#9ca3af'}}>No orders found.</p>
            ) : (
                <div className="space-y-8">
                    {orders.map(order => (
                        <div key={order._id} style={{background: '#1c222d', borderRadius: '8px', padding: '2rem', display: 'flex', gap: '2rem', marginBottom: '2rem', color: 'white'}}>
                            <img src={order.mainImg} alt={order.title} style={{width: '180px', height: '180px', objectFit: 'cover', borderRadius: '4px'}} />
                            <div style={{flex: '1', fontSize: '1rem'}}>
                                <h3 style={{color: '#3b82f6', fontSize: '1.3rem', marginBottom: '8px'}}>{order.title}</h3>
                                <p style={{color: '#9ca3af', marginBottom: '15px'}}>{order.description}</p>
                                <div style={{display: 'flex', gap: '30px', marginBottom: '15px'}}>
                                    <div><strong style={{color: '#6b7280'}}>Size:</strong> {order.size}</div>
                                    <div><strong style={{color: '#6b7280'}}>Quantity:</strong> {order.quantity}</div>
                                    <div><strong style={{color: '#6b7280'}}>Price:</strong> ₹ {order.price}</div>
                                    <div><strong style={{color: '#6b7280'}}>Payment method:</strong> {order.paymentMethod}</div>
                                </div>
                                <div style={{display: 'grid', gridTemplateColumns: '1fr 1fr 1fr 1fr', gap: '20px', marginBottom: '15px', color: '#9ca3af', background: '#252d3d', padding: '10px', borderRadius: '4px'}}>
                                    <div><strong>UserId:</strong> <br/> {order.userId}</div>
                                    <div><strong>Name:</strong> <br/> {order.name || 'Simon'}</div>
                                    <div><strong>Email:</strong> <br/> {order.email || 'simon@gmail.com'}</div>
                                    <div><strong>Mobile:</strong> <br/> {order.mobile || '8798790898'}</div>
                                </div>
                                <div style={{display: 'flex', gap: '30px', marginBottom: '20px', color: '#9ca3af'}}>
                                    <div><strong>Ordered on:</strong> {order.orderDate}</div>
                                    <div><strong>Address:</strong> {order.address}</div>
                                    <div><strong>Pincode:</strong> {order.pincode}</div>
                                </div>
                                <div style={{display: 'flex', alignItems: 'center', gap: '15px', borderTop: '1px solid #374151', paddingTop: '20px'}}>
                                    <strong>Order status:</strong> 
                                    <span style={{color: '#10b981', fontWeight: '700'}}>{order.orderStatus}</span>
                                    <select 
                                        style={{background: 'white', padding: '8px', borderRadius: '4px', border: 'none', marginLeft: '20px'}}
                                    >
                                        <option value="">Update order status</option>
                                        <option value="In-transit">In-transit</option>
                                        <option value="Delivered">Delivered</option>
                                    </select>
                                    <button style={{background: '#3b82f6', color: 'white', border: 'none', padding: '8px 20px', borderRadius: '4px', cursor: 'pointer'}}>Update</button>
                                    <button style={{background: '#ef4444', color: 'white', border: 'none', padding: '8px 20px', borderRadius: '4px', cursor: 'pointer'}}>Cancel</button>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );

    return (
        <div style={{background: '#111827', minHeight: 'calc(100vh - 70px)', transition: 'all 0.3s'}}>
            {/* Inner Admin Nav */}
            <div className="container" style={{display: 'flex', justifyContent: 'flex-end', gap: '25px', padding: '20px 0', borderBottom: '1px solid #1f2937'}}>
                <button onClick={() => setView('dashboard')} style={{background: 'none', border: 'none', color: view === 'dashboard' ? 'white' : '#9ca3af', cursor: 'pointer', fontSize: '1rem', fontWeight: view === 'dashboard' ? '700' : '400'}}>Home</button>
                <button onClick={() => setView('users')} style={{background: 'none', border: 'none', color: view === 'users' ? 'white' : '#9ca3af', cursor: 'pointer', fontSize: '1rem'}}>Users</button>
                <button onClick={() => setView('orders')} style={{background: 'none', border: 'none', color: view === 'orders' ? 'white' : '#9ca3af', cursor: 'pointer', fontSize: '1rem', fontWeight: view === 'orders' ? '700' : '400'}}>Orders</button>
                <button onClick={() => setView('products')} style={{background: 'none', border: 'none', color: view === 'products' ? 'white' : '#9ca3af', cursor: 'pointer', fontSize: '1rem'}}>Products</button>
                <button onClick={() => setView('new-product')} style={{background: 'none', border: 'none', color: view === 'new-product' ? 'white' : '#9ca3af', cursor: 'pointer', fontSize: '1rem'}}>New Product</button>
                <button onClick={handleLogout} style={{background: 'none', border: 'none', color: '#ef4444', cursor: 'pointer', fontSize: '1rem'}}>Logout</button>
            </div>

            {view === 'dashboard' && <DashboardView />}
            {view === 'orders' && <OrdersView />}
            {(view === 'users' || view === 'products' || view === 'new-product') && (
                <div className="container py-20 text-center text-white">
                    <h2>{view.charAt(0).toUpperCase() + view.slice(1)} management is coming soon.</h2>
                </div>
            )}
        </div>
    );
};

export default AdminDashboard;
