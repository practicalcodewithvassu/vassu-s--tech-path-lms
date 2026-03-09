import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import './Signup.css';

const Login = () => {
    const [loginData, setLoginData] = useState({ email: '', password: '' });
    const navigate = useNavigate();

    const handleChange = (e) => {
        setLoginData({ ...loginData, [e.target.name]: e.target.value });
    };

    const handleLogin = async (e) => {
        e.preventDefault();
        try {
            const res = await axios.post('http://localhost:5000/api/login', loginData);
            alert("Login Success!");
            navigate('/dashboard');
        } catch (err) {
            alert("Wrong Email or Password!");
        }
    };

    return (
        <div className="signup-container">
            <div className="main-card">
                <div className="design-section">
                    <div className="outer-ring">
                        <div className="inner-avatar-area">
                            <img src="https://cdn-icons-png.flaticon.com/512/3135/3135715.png" alt="User" />
                            <h2 className="skills-text">WELCOME <br/> <span>BACK</span></h2>
                        </div>
                    </div>
                </div>
                <div className="form-section">
                    <h1 className="brand-name">VASSU'S <span>TECH PATH</span></h1>
                    <p className="form-sub">Login to Continue</p>
                    <form onSubmit={handleLogin}>
                        <div className="field-box"><input type="email" name="email" placeholder="Email" required onChange={handleChange} /></div>
                        <div className="field-box"><input type="password" name="password" placeholder="Password" required onChange={handleChange} /></div>
                        <button type="submit" className="submit-btn">LOGIN</button>
                    </form>
                    <p className="login-link-text">New user? <span onClick={() => navigate('/signup')}>Create Account</span></p>
                </div>
            </div>
        </div>
    );
};

export default Login;