import React from 'react';

const AdminDashboard = () => {
    return (
        <div className="admin-dashboard">
            <h1>Admin Dashboard</h1>
            <p className="subtitle">Manage your store here.</p>
            <div className="admin-grid">
                <div className="admin-card">
                    <h3>Total Products</h3>
                    <p className="number">24</p>
                </div>
                <div className="admin-card">
                    <h3>Orders Today</h3>
                    <p className="number">12</p>
                </div>
                <div className="admin-card">
                    <h3>Revenue</h3>
                    <p className="number">$2,450</p>
                </div>
            </div>
            <div className="admin-actions mt-8">
                <button className="btn btn-primary">Add New Product</button>
            </div>
        </div>
    );
};

export default AdminDashboard;
