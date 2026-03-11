import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';

const ProductDetail = () => {
    const { id } = useParams();
    const [product, setProduct] = useState(null);
    const { addToCart } = useCart();
    const navigate = useNavigate();

    useEffect(() => {
        // Mocking finding product
        setProduct({ _id: id, name: 'Premium Product', price: 199, description: 'Detailed description of the premium item.', image: 'https://via.placeholder.com/300' });
    }, [id]);

    const handleShopNow = () => {
        addToCart(product, 1);
        navigate('/checkout'); // Direct to checkout as per request
    };

    if (!product) return <div>Loading...</div>;

    return (
        <div className="product-detail">
            <img src={product.image} alt={product.name} />
            <div className="info">
                <h1>{product.name}</h1>
                <p className="price">${product.price}</p>
                <p className="description">{product.description}</p>
                <button onClick={handleShopNow} className="btn btn-primary">Shop Now</button>
            </div>
        </div>
    );
};

export default ProductDetail;
