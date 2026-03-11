import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';

const Home = () => {
    const [products, setProducts] = useState([]);

    useEffect(() => {
        const fetchProducts = async () => {
            try {
                const res = await axios.get('http://localhost:5000/api/products');
                setProducts(res.data.slice(0, 8)); // Show first 8
            } catch (err) {
                console.error(err);
            }
        };
        fetchProducts();
    }, []);

    return (
        <div className="home-page">
            {/* Simple Hero/Banner */}
            <div style={{
                background: '#f3f4f6', 
                height: '400px', 
                display: 'flex', 
                alignItems: 'center', 
                justifyContent: 'center',
                marginBottom: '3rem'
            }}>
                <div className="container" style={{textAlign: 'center'}}>
                    <h1 style={{fontSize: '3rem', color: '#111827', marginBottom: '1rem'}}>Welcome to ShopEZ</h1>
                    <p style={{fontSize: '1.2rem', color: '#6b7280', marginBottom: '2rem'}}>Premium quality, curated for your lifestyle.</p>
                    <Link to="/products" className="btn-primary" style={{padding: '12px 40px', borderRadius: '25px', textDecoration: 'none'}}>Start Shopping</Link>
                </div>
            </div>

            <div className="container">
                <h2 style={{marginBottom: '2rem', fontSize: '1.5rem', color: '#374151'}}>Featured Collections</h2>
                <div className="product-grid" style={{display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '2rem'}}>
                    {products.map(product => (
                        <Link to={`/product/${product._id}`} key={product._id} style={{textDecoration: 'none', color: 'inherit'}}>
                            <div style={{background: 'white', borderRadius: '8px', padding: '1rem', border: '1px solid #e5e7eb', height: '100%'}}>
                                <img src={product.mainImg} alt={product.title} style={{width: '100%', height: '250px', objectFit: 'cover', borderRadius: '4px', marginBottom: '1rem'}} />
                                <h3 style={{fontSize: '1rem', marginBottom: '5px'}}>{product.title}</h3>
                                <div style={{fontWeight: '700', color: 'var(--primary)', fontSize: '1.2rem'}}>₹ {product.price}</div>
                            </div>
                        </Link>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default Home;
