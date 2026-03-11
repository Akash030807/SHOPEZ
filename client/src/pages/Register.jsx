import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import axios from 'axios';

const Register = () => {
    const [username, setUsername] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [usertype, setUsertype] = useState('Customer');
    const [error, setError] = useState('');
    const navigate = useNavigate();

    const handleRegister = async (e) => {
        e.preventDefault();
        try {
            const res = await axios.post('http://localhost:5000/api/auth/register', { 
                username, 
                email, 
                password,
                usertype: usertype.toLowerCase()
            });
            localStorage.setItem('token', res.data.token);
            localStorage.setItem('user', JSON.stringify(res.data.user));
            navigate('/');
        } catch (err) {
            setError(err.response?.data?.msg || 'Registration failed');
        }
    };

    return (
        <div className="auth-wrapper">
            <div className="auth-card">
                <h2>Register</h2>
                {error && <div className="error-msg" style={{color: 'red', marginBottom: '1rem'}}>{error}</div>}
                <form onSubmit={handleRegister}>
                    <div className="form-group">
                        <input 
                            type="text" 
                            className="input-field"
                            placeholder="Username" 
                            value={username} 
                            onChange={(e) => setUsername(e.target.value)} 
                            required 
                        />
                    </div>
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
                    <div className="form-group">
                        <input 
                            type="password" 
                            className="input-field"
                            placeholder="Password" 
                            value={password} 
                            onChange={(e) => setPassword(e.target.value)} 
                            required 
                        />
                    </div>
                    <div className="form-group">
                        <select 
                            className="select-field"
                            value={usertype} 
                            onChange={(e) => setUsertype(e.target.value)}
                        >
                            <option value="Customer">Customer</option>
                            <option value="Admin">Admin</option>
                        </select>
                    </div>
                    <p style={{fontSize: '0.85rem', marginBottom: '1.5rem', color: '#666'}}>
                        Already registered? <Link to="/login" style={{color: '#3b82f6', textDecoration: 'none'}}>Login</Link>
                    </p>
                    {/* Note: Submit button is implied as Place order or similar, but for Register usually a button at bottom */}
                </form>
            </div>
        </div>
    );
};

export default Register;
