import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { ShoppingCart, Heart, ShieldCheck, Truck, ArrowLeft, Star, Share2 } from 'lucide-react';

const ProductDetail = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const [product, setProduct] = useState(null);
    const [selectedSize, setSelectedSize] = useState('');
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchProduct = async () => {
            try {
                const res = await axios.get(`http://localhost:5000/api/products/${id}`);
                setProduct(res.data);
                setSelectedSize(res.data.sizes?.[0] || '');
                setLoading(false);
            } catch (err) {
                console.error(err);
                setLoading(false);
            }
        };
        fetchProduct();
    }, [id]);

    const handleAddToCart = async () => {
        const token = localStorage.getItem('token');
        if (!token) {
            navigate('/login');
            return;
        }
        try {
            await axios.post('http://localhost:5000/api/cart', {
                productId: product._id,
                size: selectedSize,
                quantity: 1
            }, {
                headers: { 'x-auth-token': token }
            });
            alert('Selection added to your bag!');
            navigate('/cart');
        } catch (err) {
            alert('Failed to connect to cart');
        }
    };

    if (loading) return <div className="container py-20 text-center">Opening collection...</div>;
    if (!product) return <div className="container py-20 text-center">Product not found.</div>;

    const discountedPrice = product.price * (1 - (product.discount / 100));

    return (
        <div className="product-detail-page container py-12">
            <button onClick={() => navigate(-1)} className="nav-item mb-8" style={{background: 'none', border: 'none', cursor: 'pointer'}}>
                <ArrowLeft size={20} /> Back to Search
            </button>

            <div className="flex gap-16" style={{alignItems: 'flex-start'}}>
                <div className="image-gallery" style={{flex: '1.2'}}>
                    <img 
                        src={product.mainImg} 
                        alt={product.title} 
                        className="rounded-3xl w-full" 
                        style={{height: '700px', objectFit: 'cover', boxShadow: 'var(--shadow)'}} 
                    />
                </div>

                <div className="info-panel" style={{flex: '1'}}>
                    <div className="product-category mb-4">{product.category}</div>
                    <h1 className="text-4xl font-extrabold mb-4" style={{fontSize: '3rem', lineHeight: '1.1'}}>{product.title}</h1>
                    
                    <div className="flex items-center gap-2 mb-8 text-success font-bold">
                        <Star size={18} fill="currentColor" />
                        <Star size={18} fill="currentColor" />
                        <Star size={18} fill="currentColor" />
                        <Star size={18} fill="currentColor" />
                        <Star size={18} fill="transparent" />
                        <span className="text-muted ml-2">(128 Reviews)</span>
                    </div>

                    <div className="flex items-center gap-4 mb-8">
                        <span className="text-4xl font-extrabold text-primary">${discountedPrice.toFixed(2)}</span>
                        {product.discount > 0 && <span className="old-price text-2xl">${product.price.toFixed(2)}</span>}
                        {product.discount > 0 && <span className="discount-tag" style={{padding: '0.4rem 1rem'}}>{product.discount}% OFF</span>}
                    </div>

                    <p className="text-muted text-lg mb-10 leading-relaxed">
                        {product.description}
                    </p>

                    {product.sizes && product.sizes.length > 0 && (
                        <div className="sizes-section mb-10">
                            <h4 className="mb-4">Choose Size</h4>
                            <div className="flex gap-3">
                                {product.sizes.map(size => (
                                    <button 
                                        key={size}
                                        onClick={() => setSelectedSize(size)}
                                        className={`btn ${selectedSize === size ? 'btn-primary' : 'btn-outline'}`}
                                        style={{padding: '0.6rem 1.5rem', borderRadius: '12px', minWidth: '60px'}}
                                    >
                                        {size}
                                    </button>
                                ))}
                            </div>
                        </div>
                    )}

                    <div className="flex gap-4 mb-10">
                        <button onClick={handleAddToCart} className="btn btn-primary" style={{flex: '1', padding: '1.2rem'}}>
                            <ShoppingCart size={20} style={{marginRight: '0.75rem'}} /> Add to Shopping Bag
                        </button>
                        <button className="btn btn-outline" style={{padding: '1.2rem'}}>
                            <Heart size={20} />
                        </button>
                        <button className="btn btn-outline" style={{padding: '1.2rem'}}>
                            <Share2 size={20} />
                        </button>
                    </div>

                    <div className="trust-badges pt-10 border-t border-glass grid grid-cols-2 gap-6">
                        <div className="flex items-center gap-3 text-sm">
                            <div style={{background: '#f0fdf4', padding: '0.75rem', borderRadius: '12px'}}>
                                <Truck size={20} className="text-success" />
                            </div>
                            <div>
                                <div style={{fontWeight: '700'}}>Fast Shipping</div>
                                <div className="text-muted">Ships within 24 hours</div>
                            </div>
                        </div>
                        <div className="flex items-center gap-3 text-sm">
                            <div style={{background: '#fff1f2', padding: '0.75rem', borderRadius: '12px'}}>
                                <ShieldCheck size={20} className="text-primary" />
                            </div>
                            <div>
                                <div style={{fontWeight: '700'}}>Authentic Guarantee</div>
                                <div className="text-muted">100% genuine product</div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ProductDetail;
