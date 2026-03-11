import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { CreditCard, Truck, ShieldCheck, CheckCircle } from 'lucide-react';

const Checkout = () => {
    const navigate = useNavigate();
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        mobile: '',
        address: '',
        pincode: '',
        paymentMethod: 'COD'
    });
    const [isSuccess, setIsSuccess] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();
        const token = localStorage.getItem('token');
        try {
            await axios.post('http://localhost:5000/api/orders', formData, {
                headers: { 'x-auth-token': token }
            });
            setIsSuccess(true);
        } catch (err) {
            alert('Checkout failed. Please check your details.');
        }
    };

    if (isSuccess) {
        return (
            <div className="container py-32 text-center animate-slide">
                <CheckCircle size={80} className="text-success mx-auto mb-8" />
                <h1 className="text-4xl mb-4">Order Placed Successfully!</h1>
                <p className="text-muted text-xl mb-12">Thank you for shopping with ShopEZ. Your order #EZ-{Math.floor(Math.random() * 90000) + 10000} is being processed.</p>
                <button onClick={() => navigate('/products')} className="btn btn-primary">Continue Shopping</button>
            </div>
        );
    }

    return (
        <div className="checkout-page container py-12">
            <h1 className="mb-12">Complete Your Purchase</h1>
            
            <div className="flex gap-12">
                <div style={{flex: '2'}}>
                    <form onSubmit={handleSubmit} className="summary-card" style={{padding: '3rem'}}>
                        <div className="section mb-12">
                            <h3 className="mb-6 flex items-center gap-2"><Truck size={20} className="text-primary" /> Shipping Details</h3>
                            <div className="grid grid-cols-2 gap-6">
                                <div>
                                    <label className="block text-sm font-bold mb-2">Full Name</label>
                                    <input 
                                        type="text" 
                                        required 
                                        className="w-full"
                                        style={{width: '100%', padding: '1rem', borderRadius: '12px', border: '1px solid var(--border)'}}
                                        value={formData.name}
                                        onChange={e => setFormData({...formData, name: e.target.value})}
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-bold mb-2">Email</label>
                                    <input 
                                        type="email" 
                                        required 
                                        className="w-full"
                                        style={{width: '100%', padding: '1rem', borderRadius: '12px', border: '1px solid var(--border)'}}
                                        value={formData.email}
                                        onChange={e => setFormData({...formData, email: e.target.value})}
                                    />
                                </div>
                                <div className="col-span-2">
                                    <label className="block text-sm font-bold mb-2">Mobile Number</label>
                                    <input 
                                        type="text" 
                                        required 
                                        className="w-full"
                                        style={{width: '100%', padding: '1rem', borderRadius: '12px', border: '1px solid var(--border)'}}
                                        value={formData.mobile}
                                        onChange={e => setFormData({...formData, mobile: e.target.value})}
                                    />
                                </div>
                                <div className="col-span-2">
                                    <label className="block text-sm font-bold mb-2">Delivery Address</label>
                                    <textarea 
                                        required 
                                        className="w-full"
                                        style={{width: '100%', padding: '1rem', borderRadius: '12px', border: '1px solid var(--border)', minHeight: '100px'}}
                                        value={formData.address}
                                        onChange={e => setFormData({...formData, address: e.target.value})}
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-bold mb-2">Pincode</label>
                                    <input 
                                        type="text" 
                                        required 
                                        className="w-full"
                                        style={{width: '100%', padding: '1rem', borderRadius: '12px', border: '1px solid var(--border)'}}
                                        value={formData.pincode}
                                        onChange={e => setFormData({...formData, pincode: e.target.value})}
                                    />
                                </div>
                            </div>
                        </div>

                        <div className="section mb-12">
                            <h3 className="mb-6 flex items-center gap-2"><CreditCard size={20} className="text-primary" /> Payment Method</h3>
                            <div className="flex gap-4">
                                <label 
                                    className={`flex-1 p-6 border-2 rounded-2xl cursor-pointer text-center transition ${formData.paymentMethod === 'COD' ? 'border-primary bg-fef2f2' : 'border-border'}`}
                                    onClick={() => setFormData({...formData, paymentMethod: 'COD'})}
                                >
                                    <input type="radio" className="hidden" />
                                    <div className="font-bold">Cash on Delivery</div>
                                    <div className="text-xs text-muted">Pay when you receive</div>
                                </label>
                                <label 
                                    className={`flex-1 p-6 border-2 rounded-2xl cursor-not-allowed text-center opacity-50 ${formData.paymentMethod === 'Online' ? 'border-primary bg-fef2f2' : 'border-border'}`}
                                >
                                    <div className="font-bold">Online Payment</div>
                                    <div className="text-xs text-muted">UPI/Card (Coming Soon)</div>
                                </label>
                            </div>
                        </div>

                        <button type="submit" className="btn btn-primary w-full" style={{padding: '1.5rem', fontSize: '1.2rem'}}>
                            Place My Order
                        </button>
                    </form>
                </div>

                <div style={{flex: '1'}}>
                    <div className="summary-card">
                        <h3 className="mb-6">Order Confidence</h3>
                        <div className="space-y-6">
                            <div className="flex gap-4">
                                <ShieldCheck size={24} className="text-success" />
                                <div>
                                    <div className="font-bold">Buyer Protection</div>
                                    <div className="text-xs text-muted">Full refund if product is not as described.</div>
                                </div>
                            </div>
                            <div className="flex gap-4">
                                <Truck size={24} className="text-primary" />
                                <div>
                                    <div className="font-bold">Contactless Delivery</div>
                                    <div className="text-xs text-muted">Your safety is our priority.</div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Checkout;
