import React from 'react';

const Profile = () => {
    // Mock user orders
    const orders = [
        { _id: 'ORD123', status: 'Processing', total: 199, date: '2024-03-11' }
    ];

    return (
        <div className="profile">
            <h1>User Profile</h1>
            <h3>Order History</h3>
            <div className="orders-list">
                {orders.map(order => (
                    <div key={order._id} className="order-card">
                        <p><strong>Order ID:</strong> {order._id}</p>
                        <p><strong>Date:</strong> {order.date}</p>
                        <p><strong>Total:</strong> ${order.total}</p>
                        <p><strong>Status:</strong> <span className="status">{order.status}</span></p>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default Profile;
