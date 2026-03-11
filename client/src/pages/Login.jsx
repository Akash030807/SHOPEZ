import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import axios from 'axios';

const Login = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const navigate = useNavigate();

    const handleLogin = async (e) => {
        e.preventDefault();
        try {
            const res = await axios.post('http://localhost:5000/api/auth/login', { email, password });
            localStorage.setItem('token', res.data.token);
            localStorage.setItem('user', JSON.stringify(res.data.user));
            navigate('/');
        } catch (err) {
            setError(err.response?.data?.msg || 'Login failed');
        }
    };

    return (
        <div className="auth-wrapper">
            <div className="auth-card">
                <h2>Login</h2>
                {error && <div style={{color: 'red', marginBottom: '1rem'}}>{error}</div>}
                <form onSubmit={handleLogin}>
                    <div className="form-group">
                        <input 
                            type="email" 
                            className="input-field"
                            placeholder="Email address" 
                            value={email} 
                            onChange={(e) => setEmail(e.target.value)} 
                            required 
                        />
                    </div>
                    <div className="form-group" style={{marginBottom: '2rem'}}>
                        <input 
                            type="password" 
                            className="input-field"
                            placeholder="Password" 
                            value={password} 
                            onChange={(e) => setPassword(e.target.value)} 
                            required 
                        />
                    </div>
                    <button type="submit" className="btn-primary" style={{marginBottom: '1rem'}}>Login</button>
                    <p style={{fontSize: '0.85rem', color: '#666'}}>
                        Don't have an account? <Link to="/register" style={{color: '#3b82f6', textDecoration: 'none'}}>Register</Link>
                    </p>
                </form>
            </div>
        </div>
    );
};

export default Login;
