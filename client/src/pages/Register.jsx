import { useState } from 'react';
import { motion } from 'framer-motion';
import { Link, useNavigate } from 'react-router-dom';
import { User, Lock, ArrowRight, ShieldCheck, Mail, Sparkles, Phone, Smartphone, Globe } from 'lucide-react'; // Added Icons
import { useAuth } from '../context/AuthContext';
import axios from 'axios';

const Register = () => {
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [phone, setPhone] = useState('');
    const [password, setPassword] = useState('');
    const { login } = useAuth();
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            // Actual registration logic
            const { data } = await axios.post('/api/users', { name, email, password, phone });
            // Login after registration
            await login(email, password);
            navigate('/');
        } catch (error) {
            console.error(error);
            alert(error.response?.data?.message || 'Registration failed');
        }
    };

    const handleGoogleLogin = () => {
        // Placeholder for Google OAuth
        alert('Redirecting to Institutional Google Gateway...');
    };

    const handleOTP = () => {
        if (!phone) {
            alert('Please provide a Mobile Reference first.');
            return;
        }
        alert(`OTP Protocol initiated for ${phone}.`);
    };

    return (
        <div style={container}>
            <div style={auroraBg}></div>

            <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="glass-effect"
                style={loginBox}
            >
                <div style={brandHeader}>
                    <div className="logo-container" style={logoBadge}>
                        <img src="/logo.png" alt="KA" style={{ width: '100%', height: '100%', objectFit: 'contain' }} />
                    </div>
                    <div>
                        <h2 style={headText}>ENROLLMENT</h2>
                        <p style={subText}>Initiate Exclusive Partnership</p>
                    </div>
                </div>

                <form onSubmit={handleSubmit} style={formStyle}>
                    <div style={inputGroup}>
                        <label style={labelStyle}>IDENTITY (LEGAL NAME)</label>
                        <div style={inputWrapper}>
                            <User size={16} style={iconStyle} />
                            <input
                                type="text"
                                value={name}
                                onChange={(e) => setName(e.target.value)}
                                style={inputStyle}
                                placeholder="Aryan Dev"
                                required
                            />
                        </div>
                    </div>

                    <div style={rowGrid}>
                        <div style={inputGroup}>
                            <label style={labelStyle}>COMMUNICATION CHANNEL</label>
                            <div style={inputWrapper}>
                                <Mail size={16} style={iconStyle} />
                                <input
                                    type="email"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    style={inputStyle}
                                    placeholder="concierge@luxury.com"
                                    required
                                />
                            </div>
                        </div>
                        <div style={inputGroup}>
                            <label style={labelStyle}>MOBILE REFERENCE</label>
                            <div style={inputWrapper}>
                                <Phone size={16} style={iconStyle} />
                                <input
                                    type="tel"
                                    value={phone}
                                    onChange={(e) => setPhone(e.target.value)}
                                    style={inputStyle}
                                    placeholder="+91 90000..."
                                />
                                <button type="button" onClick={handleOTP} style={otpBtn} title="Verify via OTP">
                                    <Smartphone size={16} />
                                </button>
                            </div>
                        </div>
                    </div>

                    <div style={inputGroup}>
                        <label style={labelStyle}>ESTABLISH PASSKEY</label>
                        <div style={inputWrapper}>
                            <Lock size={16} style={iconStyle} />
                            <input
                                type="password"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                style={inputStyle}
                                placeholder="••••••••"
                                required
                            />
                        </div>
                    </div>

                    <div style={termsRow}>
                        <ShieldCheck size={14} color="var(--primary)" />
                        <p>I agree to the <Link to="/terms" style={termsLink}>Terms of Acquisition</Link> and <Link to="/privacy" style={termsLink}>Privacy Protocols</Link>.</p>
                    </div>

                    <button type="submit" className="btn-primary" style={submitBtn}>
                        INITIATE MEMBERSHIP <Sparkles size={18} style={{ marginLeft: '10px' }} />
                    </button>

                    <div style={divider}>
                        <span style={dividerText}>OR UNIFY WITH</span>
                    </div>

                    <button type="button" onClick={handleGoogleLogin} style={googleBtn}>
                        <Globe size={18} /> GOOGLE INSTITUTIONAL ACCESS
                    </button>
                </form>

                <div style={footerRow}>
                    <p style={{ opacity: 0.5 }}>Already recognized by the Agency?</p>
                    <Link to="/login" style={regLink}>IDENTITY AUTHENTICATION</Link>
                </div>
            </motion.div>
        </div>
    );
};

// Styles
const container = { minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', background: '#050505', position: 'relative', overflow: 'hidden', padding: '5rem 0' };
const auroraBg = { position: 'absolute', width: '100%', height: '100%', background: 'radial-gradient(circle at center, rgba(139, 92, 246, 0.1) 0%, transparent 70%)', zIndex: 0 };

const loginBox = { position: 'relative', zIndex: 1, padding: '5rem', borderRadius: '40px', width: '600px' };
const brandHeader = { display: 'flex', alignItems: 'center', gap: '2rem', marginBottom: '4rem' };
const logoBadge = { width: '80px', height: '80px', background: 'rgba(255,255,255,0.03)', padding: '12px', borderRadius: '24px', border: '1px solid var(--border)' };
const headText = { fontSize: '2rem', fontWeight: 900, letterSpacing: '2px' };
const subText = { fontSize: '0.7rem', fontWeight: 800, opacity: 0.5, letterSpacing: '4px' };

const formStyle = { display: 'flex', flexDirection: 'column', gap: '2rem' };
const rowGrid = { display: 'grid', gridTemplateColumns: '1.2fr 1fr', gap: '1.5rem' }; // New grid for Email + Mobile
const inputGroup = { display: 'flex', flexDirection: 'column', gap: '10px' };
const labelStyle = { fontSize: '0.65rem', fontWeight: 900, opacity: 0.4, letterSpacing: '2px' };
const inputWrapper = { position: 'relative', display: 'flex', alignItems: 'center' };
const iconStyle = { position: 'absolute', left: '25px', opacity: 0.3 };
const inputStyle = { width: '100%', background: 'rgba(255,255,255,0.03)', border: '1px solid var(--border)', padding: '20px 30px 20px 65px', borderRadius: '18px', color: 'white', fontSize: '1rem', outline: 'none', transition: '0.3s' };
const otpBtn = { position: 'absolute', right: '10px', background: 'rgba(255,255,255,0.1)', border: 'none', color: 'var(--primary)', padding: '10px', borderRadius: '12px', cursor: 'pointer' };

const termsRow = { display: 'flex', gap: '15px', fontSize: '0.75rem', opacity: 0.6, marginTop: '1rem' };
const termsLink = { color: 'white', fontWeight: 700 };

const submitBtn = { width: '100%', padding: '24px', justifyContent: 'center', fontSize: '1rem' };

const divider = { display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '1rem 0', opacity: 0.3 };
const dividerText = { background: '#050505', padding: '0 10px', fontSize: '0.6rem', fontWeight: 900, letterSpacing: '2px' };

const googleBtn = { width: '100%', padding: '20px', borderRadius: '18px', background: 'white', color: 'black', border: 'none', fontSize: '0.9rem', fontWeight: 800, cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '10px' };

const footerRow = { marginTop: '4rem', textAlign: 'center', fontSize: '0.85rem', borderTop: '1px solid var(--border)', paddingTop: '3rem' };
const regLink = { color: 'white', textDecoration: 'underline', fontWeight: 800, marginLeft: '10px' };

export default Register;
