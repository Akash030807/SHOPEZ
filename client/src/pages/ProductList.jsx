import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';

const ProductList = () => {
    const [products, setProducts] = useState([]);

    useEffect(() => {
        // Placeholder or actual API call
        // axios.get('http://localhost:5000/api/products').then(res => setProducts(res.data));
        
        // Mock data for initial UI
        setProducts([
            { _id: '1', name: 'Premium Watch', price: 199, description: 'Elegant and durable.', image: 'https://via.placeholder.com/150' },
            { _id: '2', name: 'Wireless Earbuds', price: 89, description: 'Crystal clear sound.', image: 'https://via.placeholder.com/150' },
        ]);
    }, []);

    return (
        <div className="product-grid">
            {products.map(product => (
                <div key={product._id} className="product-card">
                    <img src={product.image} alt={product.name} />
                    <h3>{product.name}</h3>
                    <p>${product.price}</p>
                    <Link to={`/product/${product._id}`} className="btn">View Details</Link>
                </div>
            ))}
        </div>
    );
};

export default ProductList;
