import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import './Signup.css';

const Signup = () => {
    const [formData, setFormData] = useState({ fullName: '', email: '', password: '' });
    const navigate = useNavigate();

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSignup = async (e) => {
        e.preventDefault();
        try {
            const res = await axios.post('http://localhost:5000/api/signup', formData);
            alert(res.data.message);
            navigate('/login');
        } catch (err) {
            alert(err.response?.data?.message || "Signup failed");
        }
    };

    return (
        <div className="signup-container">
            <div className="main-card">
                <div className="design-section">
                    <div className="outer-ring">
                        <div className="inner-avatar-area">
                            <img src="https://cdn-icons-png.flaticon.com/512/3135/3135715.png" alt="User" />
                            <h2 className="skills-text">BUILD YOUR <br/> <span>SKILLS</span></h2>
                        </div>
                        <div className="tech-node node-1">JS</div>
                        <div className="tech-node node-2">React</div>
                        <div className="tech-node node-3">HTML</div>
                        <div className="tech-node node-4">Node</div>
                        <div className="tech-node node-5">DB</div>
                        <div className="tech-node node-6">CSS</div>
                    </div>
                </div>
                <div className="form-section">
                    <h1 className="brand-name">VASSU'S <span>TECH PATH</span></h1>
                    <p className="form-sub">Create Account</p>
                    <form onSubmit={handleSignup}>
                        <div className="field-box"><input type="text" name="fullName" placeholder="Full Name" required onChange={handleChange} /></div>
                        <div className="field-box"><input type="email" name="email" placeholder="Email Address" required onChange={handleChange} /></div>
                        <div className="field-box"><input type="password" name="password" placeholder="Password" required onChange={handleChange} /></div>
                        <button type="submit" className="submit-btn">SIGN UP</button>
                    </form>
                    <p className="login-link-text">Already have an account? <span onClick={() => navigate('/login')}>Login</span></p>
                </div>
            </div>
        </div>
    );
};

export default Signup;