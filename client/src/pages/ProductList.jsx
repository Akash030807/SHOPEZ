import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Link, useLocation } from 'react-router-dom';

const ProductList = () => {
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const location = useLocation();
    
    // Get category from query param
    const query = new URLSearchParams(location.search);
    const categoryFilter = query.get('category');

    useEffect(() => {
        const fetchProducts = async () => {
            try {
                const res = await axios.get('http://localhost:5000/api/products');
                let data = res.data;
                
                if (categoryFilter) {
                    // Filter by category or description mapping
                    data = data.filter(p => 
                        p.category.toLowerCase() === categoryFilter.toLowerCase() ||
                        p.gender?.toLowerCase() === categoryFilter.toLowerCase()
                    );
                }
                
                setProducts(data);
                setLoading(false);
            } catch (err) {
                console.error(err);
                setLoading(false);
            }
        };
        fetchProducts();
    }, [categoryFilter]);

    if (loading) return <div className="container py-20 text-center">Loading marketplace...</div>;

    return (
        <div className="container py-10">
            <h1 style={{marginBottom: '2rem', fontSize: '2rem', color: '#111827'}}>
                {categoryFilter ? `${categoryFilter} Collection` : 'Our Collection'}
            </h1>
            
            {products.length === 0 ? (
                <div style={{textAlign: 'center', padding: '5rem'}}>
                    <p style={{color: '#6b7280', fontSize: '1.2rem'}}>No products found in this category.</p>
                    <Link to="/products" style={{color: 'var(--primary)', fontWeight: '600'}}>Clear filters</Link>
                </div>
            ) : (
                <div style={{display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))', gap: '2.5rem'}}>
                    {products.map(product => (
                        <Link to={`/product/${product._id}`} key={product._id} style={{textDecoration: 'none', color: 'inherit'}}>
                            <div style={{background: 'white', border: '1px solid #e5e7eb', borderRadius: '8px', padding: '1rem', transition: 'all 0.3s'}} onMouseOver={e => {
                                e.currentTarget.style.transform = 'translateY(-10px)';
                                e.currentTarget.style.boxShadow = '0 10px 25px rgba(0,0,0,0.1)';
                            }} onMouseOut={e => {
                                e.currentTarget.style.transform = 'translateY(0)';
                                e.currentTarget.style.boxShadow = 'none';
                            }}>
                                <img src={product.mainImg} alt={product.title} style={{width: '100%', height: '280px', objectFit: 'cover', borderRadius: '4px', marginBottom: '1rem'}} />
                                <div style={{fontSize: '0.8rem', color: '#3b82f6', fontWeight: '700', textTransform: 'uppercase', marginBottom: '5px'}}>{product.category}</div>
                                <h3 style={{fontSize: '1.1rem', marginBottom: '10px', color: '#111827', height: '2.5rem', overflow: 'hidden'}}>{product.title}</h3>
                                <div style={{display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '1rem'}}>
                                    <span style={{fontSize: '1.3rem', fontWeight: '800', color: '#111827'}}>₹ {product.price}</span>
                                    {product.discount > 0 && <span style={{textDecoration: 'line-through', color: '#9ca3af', fontSize: '0.9rem'}}>₹ {Math.round(product.price * 1.25)}</span>}
                                </div>
                                <button className="btn-primary" style={{background: '#4f46e5', border: 'none', width: '100%', borderRadius: '4px', cursor: 'pointer'}}>Add to cart</button>
                            </div>
                        </Link>
                    ))}
                </div>
            )}
        </div>
    );
};

export default ProductList;
