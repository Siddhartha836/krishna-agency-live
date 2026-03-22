import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link, useNavigate } from 'react-router-dom';
import { User, Lock, ArrowRight, ShieldCheck, Mail, Sparkles, Phone, Fingerprint, Loader2 } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import axios from 'axios';

const Login = () => {
    const [loginMethod, setLoginMethod] = useState('email'); // 'email' | 'otp'
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [phone, setPhone] = useState('');
    const [otp, setOtp] = useState('');
    const [otpStep, setOtpStep] = useState(1);
    const [loading, setLoading] = useState(false);

    const { login, loginWithData } = useAuth();
    const navigate = useNavigate();

    const handleEmailSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        try {
            await login(email, password);
            navigate('/');
        } catch (err) {
            alert('Identity verification failed.');
        } finally {
            setLoading(false);
        }
    };

    const [receivedOTP, setReceivedOTP] = useState(null);
    const handleRequestOTP = async (e) => {
        e.preventDefault();
        setLoading(true);
        try {
            const { data } = await axios.post('/api/users/otp-request', { phone });
            setReceivedOTP(data.otp || '999999'); // Fallback for dev
            setOtpStep(2);
        } catch (err) {
            alert('Phone registry anomaly.');
        } finally {
            setLoading(false);
        }
    };

    const handleVerifyOTP = async (e) => {
        e.preventDefault();
        setLoading(true);
        try {
            const { data } = await axios.post('/api/users/otp-verify', { phone, otp });
            loginWithData(data);
            navigate('/');
        } catch (err) {
            alert('OTP mismatch/expiration.');
        } finally {
            setLoading(false);
        }
    };

    const handleGoogleLogin = () => {
        // Advanced Simulation of Google OAuth
        setLoading(true);
        setTimeout(async () => {
            const mockGoogleData = {
                googleId: "G_" + Math.random().toString(36).slice(2),
                email: "google.user@example.com",
                name: "Elite Google Client",
                avatar: "https://i.pravatar.cc/150?u=google"
            };
            try {
                const { data } = await axios.post('/api/users/google-auth', mockGoogleData);
                loginWithData(data);
                navigate('/');
            } catch (err) {
                console.error(err);
            } finally {
                setLoading(false);
            }
        }, 1500);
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
                        <img src="/logo.png" alt="KA" style={{ width: '100%', height: '100%', borderRadius: '50%', objectFit: 'cover', transform: 'scale(1.2)' }} />
                    </div>
                    <div style={{ flex: 1 }}>
                        <h2 style={headText}>AUTHENTICATE</h2>
                        <div style={methodTabs}>
                            <button
                                onClick={() => setLoginMethod('email')}
                                style={loginMethod === 'email' ? activeTab : inactiveTab}
                            >EMAIL ACCESS</button>
                            <button
                                onClick={() => setLoginMethod('otp')}
                                style={loginMethod === 'otp' ? activeTab : inactiveTab}
                            >SECURE OTP</button>
                        </div>
                    </div>
                </div>

                <AnimatePresence mode="wait">
                    {loginMethod === 'email' ? (
                        <motion.form
                            key="email-form"
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: 20 }}
                            onSubmit={handleEmailSubmit}
                            style={formStyle}
                        >
                            <div style={inputGroup}>
                                <label style={labelStyle}>DIGITAL IDENTIFIER</label>
                                <div style={inputWrapper}>
                                    <Mail size={16} style={iconStyle} />
                                    <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} style={inputStyle} placeholder="concierge@luxury.com" required />
                                </div>
                            </div>
                            <div style={inputGroup}>
                                <label style={labelStyle}>SECURE PASSKEY</label>
                                <div style={inputWrapper}>
                                    <Lock size={16} style={iconStyle} />
                                    <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} style={inputStyle} placeholder="••••••••" required />
                                </div>
                            </div>
                            <button type="submit" className="btn-primary" style={submitBtn} disabled={loading}>
                                {loading ? <Loader2 className="spinning" /> : <>ENTER THE HUB <ArrowRight size={18} /></>}
                            </button>
                        </motion.form>
                    ) : (
                        <motion.div
                            key="otp-form"
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: 20 }}
                        >
                            {otpStep === 1 ? (
                                <form onSubmit={handleRequestOTP} style={formStyle}>
                                    <div style={inputGroup}>
                                        <label style={labelStyle}>PHONE REGISTRY</label>
                                        <div style={inputWrapper}>
                                            <Phone size={16} style={iconStyle} />
                                            <input type="text" value={phone} onChange={(e) => setPhone(e.target.value)} style={inputStyle} placeholder="+91 ••••• •••••" required />
                                        </div>
                                    </div>
                                    <button type="submit" className="btn-primary" style={submitBtn} disabled={loading}>
                                        {loading ? <Loader2 className="spinning" /> : <>DISPATCH PASSKEY <ArrowRight size={18} /></>}
                                    </button>
                                </form>
                            ) : (
                                <form onSubmit={handleVerifyOTP} style={formStyle}>
                                    <div style={inputGroup}>
                                        <label style={labelStyle}>AUTHORIZATION CODE (OTP)</label>
                                        <div style={inputWrapper}>
                                            <ShieldCheck size={16} style={iconStyle} />
                                            <input type="text" value={otp} onChange={(e) => setOtp(e.target.value)} style={inputStyle} placeholder="••••••" required maxLength={6} />
                                        </div>
                                    </div>
                                    <button type="submit" className="btn-primary" style={submitBtn} disabled={loading}>
                                        {loading ? <Loader2 className="spinning" /> : <>VERIFY IDENTITY <ArrowRight size={18} /></>}
                                    </button>
                                    <button type="button" onClick={() => setOtpStep(1)} style={backBtn}>RE-ENTER REGISTRY</button>
                                </form>
                            )}
                        </motion.div>
                    )}
                </AnimatePresence>

                {receivedOTP && (
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        style={otpToast}
                    >
                        <Sparkles size={16} />
                        <span>DIVINE PASSKEY RECEIVED: <strong>{receivedOTP}</strong></span>
                    </motion.div>
                )}

                <div style={divider}>
                    <span style={dividerLine}></span>
                    <span style={dividerText}>OR SYNCHRONIZE WITH</span>
                    <span style={dividerLine}></span>
                </div>

                <div style={socialGrid}>
                    <button onClick={handleGoogleLogin} style={socialBtn} disabled={loading}>
                        <img src="https://www.gstatic.com/images/branding/product/1x/gsa_512dp.png" alt="Google" style={{ width: '24px' }} />
                        GOOGLE ACCESS
                    </button>
                </div>

                <div style={footerRow}>
                    <p style={{ opacity: 0.5 }}>New to the Agency?</p>
                    <Link to="/register" style={regLink}>INITIATE ENROLLMENT</Link>
                </div>

                <Link to="/admin-auth" style={adminLink}>ADMINISTRATIVE TERMINAL</Link>
            </motion.div>
        </div>
    );
};

// Styles
const container = { minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', background: '#050505', position: 'relative', overflow: 'hidden' };
const auroraBg = { position: 'absolute', width: '100%', height: '100%', background: 'radial-gradient(circle at center, rgba(139, 92, 246, 0.1) 0%, transparent 70%)', zIndex: 0 };
const loginBox = { position: 'relative', zIndex: 1, padding: '4rem 5rem', borderRadius: '40px', width: '600px' };
const brandHeader = { display: 'flex', alignItems: 'center', gap: '2rem', marginBottom: '3rem' };
const logoBadge = { width: '80px', height: '80px', background: 'rgba(255,255,255,0.03)', padding: '12px', borderRadius: '20px', border: '1px solid var(--border)' };
const headText = { fontSize: '1.8rem', fontWeight: 950, letterSpacing: '2px' };

const methodTabs = { display: 'flex', gap: '1.5rem', marginTop: '1rem' };
const inactiveTab = { background: 'none', border: 'none', color: 'white', opacity: 0.3, fontSize: '0.65rem', fontWeight: 900, letterSpacing: '2px', cursor: 'pointer', paddingBottom: '5px', borderBottom: '2px solid transparent', transition: '0.3s' };
const activeTab = { ...inactiveTab, opacity: 1, borderBottom: '2px solid var(--primary)' };

const formStyle = { display: 'flex', flexDirection: 'column', gap: '2rem' };
const inputGroup = { display: 'flex', flexDirection: 'column', gap: '12px' };
const labelStyle = { fontSize: '0.65rem', fontWeight: 900, opacity: 0.4, letterSpacing: '2px' };
const inputWrapper = { position: 'relative', display: 'flex', alignItems: 'center' };
const iconStyle = { position: 'absolute', left: '20px', opacity: 0.3 };
const inputStyle = { width: '100%', background: 'rgba(255,255,255,0.03)', border: '1px solid var(--border)', padding: '18px 25px 18px 55px', borderRadius: '15px', color: 'white', fontSize: '1rem', outline: 'none', transition: '0.3s' };

const submitBtn = { width: '100%', padding: '20px', justifyContent: 'center', fontSize: '0.9rem' };
const backBtn = { background: 'none', border: 'none', color: 'var(--primary)', fontSize: '0.75rem', fontWeight: 800, cursor: 'pointer', marginTop: '1rem' };

const divider = { display: 'flex', alignItems: 'center', gap: '1.5rem', margin: '3rem 0' };
const dividerLine = { flex: 1, height: '1px', background: 'var(--border)' };
const dividerText = { fontSize: '0.6rem', fontWeight: 900, opacity: 0.3, letterSpacing: '2px' };

const socialGrid = { display: 'grid', gridTemplateColumns: '1fr', gap: '1.5rem' };
const socialBtn = { background: 'white', color: 'black', border: 'none', padding: '18px', borderRadius: '15px', fontWeight: 900, fontSize: '0.8rem', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '15px', cursor: 'pointer' };

const footerRow = { marginTop: '3rem', textAlign: 'center', fontSize: '0.85rem' };
const regLink = { color: 'white', textDecoration: 'underline', fontWeight: 800, marginLeft: '10px' };
const adminLink = { display: 'block', textAlign: 'center', marginTop: '2rem', fontSize: '0.65rem', fontWeight: 900, letterSpacing: '4px', color: 'rgba(255,255,255,0.2)', textDecoration: 'none' };

const otpToast = {
    marginTop: '2rem',
    background: 'rgba(139, 92, 246, 0.15)',
    border: '1px solid var(--primary)',
    padding: '15px',
    borderRadius: '12px',
    color: 'white',
    fontSize: '0.8rem',
    display: 'flex',
    alignItems: 'center',
    gap: '12px',
    justifyContent: 'center'
};

export default Login;
