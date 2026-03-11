import React from 'react';

const Footer = () => {
    return (
        <footer style={{
            background: 'white', 
            borderTop: '1px solid #e5e7eb', 
            padding: '2rem 0', 
            marginTop: '4rem',
            textAlign: 'center',
            color: '#9ca3af',
            fontSize: '0.9rem'
        }}>
            <div className="container">
                © 2026 ShopEZ E-commerce. All rights reserved.
            </div>
        </footer>
    );
};

export default Footer;
