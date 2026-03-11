import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ShoppingCart, Search, User, LogOut } from 'lucide-react';

const Navbar = () => {
    const navigate = useNavigate();
    const token = localStorage.getItem('token');
    const user = JSON.parse(localStorage.getItem('user'));
    const isAdmin = user?.usertype === 'admin';

    const handleLogout = () => {
        localStorage.removeItem('token');
        localStorage.removeItem('user');
        navigate('/login');
    };

    return (
        <nav className="navbar">
            <div className="container">
                <Link to="/" className="logo">
                    {isAdmin ? 'ShopEZ (admin)' : 'ShopEZ'}
                </Link>

                <div className="search-container">
                    <input 
                        type="text" 
                        className="search-input" 
                        placeholder="Search Electronics, Fashion, mobiles, etc.," 
                    />
                    <Search className="search-icon" size={20} />
                </div>

                <div className="nav-actions">
                    <Link to="/products?category=Men" className="nav-link">Men</Link>
                    <Link to="/products?category=Women" className="nav-link">Women</Link>
                    
                    {isAdmin ? (
                        <>
                            <Link to="/admin" className="nav-link">Dashboard</Link>
                            <button onClick={handleLogout} className="nav-link" style={{background: 'none', border: 'none', cursor: 'pointer', display: 'flex', alignItems: 'center'}}><LogOut size={16} /></button>
                        </>
                    ) : token ? (
                        <>
                            <Link to="/profile" style={{display: 'flex', alignItems: 'center', gap: '8px', color: 'white', textDecoration: 'none'}}>
                                <User size={20} />
                                <span style={{fontSize: '0.9rem'}}>{user.username}</span>
                            </Link>
                            <Link to="/cart" style={{color: 'white', position: 'relative'}}>
                                <ShoppingCart size={24} />
                                <span style={{
                                    position: 'absolute', 
                                    top: '-10px', 
                                    right: '-10px', 
                                    background: '#ef4444', 
                                    border: '1px solid white',
                                    color: 'white', 
                                    fontSize: '10px', 
                                    padding: '1px 5px', 
                                    borderRadius: '50%'
                                }}>0</span>
                            </Link>
                            <button onClick={handleLogout} className="nav-link" style={{background: 'none', border: 'none', cursor: 'pointer'}}><LogOut size={16} /></button>
                        </>
                    ) : (
                        <Link to="/login" className="login-btn-header">Login</Link>
                    )}
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
