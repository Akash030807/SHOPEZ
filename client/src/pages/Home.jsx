import React from 'react';
import { Link } from 'react-router-dom';

const Home = () => {
    return (
        <div className="hero">
            <h1>Welcome to Shop-Ez</h1>
            <p>Your one-stop shop for everything you need.</p>
            <Link to="/products" className="btn btn-primary">Browse Products</Link>
        </div>
    );
};

export default Home;
