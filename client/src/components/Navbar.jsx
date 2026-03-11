import React from 'react';
import { ShoppingCart, User, Package, LogOut } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';

const Navbar = () => {
    const { cart } = useCart();
    const cartCount = cart.reduce((count, item) => count + item.quantity, 0);

    return (
        <nav className="navbar">
            <div className="container">
                <Link to="/" className="logo">Shop-Ez</Link>
                <div className="nav-links">
                    <Link to="/products" className="nav-item">Products</Link>
                    <Link to="/cart" className="nav-item relative">
                        <ShoppingCart size={20} />
                        {cartCount > 0 && <span className="badge">{cartCount}</span>}
                    </Link>
                    <Link to="/profile" className="nav-item"><User size={20} /></Link>
                    <Link to="/admin" className="nav-item"><Package size={20} /></Link>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
