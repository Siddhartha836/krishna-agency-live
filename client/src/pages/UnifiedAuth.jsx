import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Mail, Lock, User, Phone, ArrowRight, Sparkles } from 'lucide-react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { GoogleOAuthProvider, GoogleLogin } from '@react-oauth/google';
import axios from 'axios';

const UnifiedAuth = ({ isAdmin = false }) => {
    const [mode, setMode] = useState('login'); // 'login' or 'register'
    const [authMethod, setAuthMethod] = useState('email'); // 'email', 'otp-email', 'otp-phone'
    const [step, setStep] = useState(1); // For OTP: 1 = send OTP, 2 = verify OTP

    const [formData, setFormData] = useState({
        name: '',
        email: '',
        phone: '',
        password: '',
        otp: ''
    });

    const [loading, setLoading] = useState(false);
    const [message, setMessage] = useState('');
    const [error, setError] = useState('');

    const navigate = useNavigate();
    const location = useLocation();
    const { login } = useAuth();

    const from = location.state?.from?.pathname || (isAdmin ? '/admin/dashboard' : '/');

    // Handle traditional email/password auth
    const handleEmailAuth = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError('');

        try {
            const endpoint = mode === 'login' ? '/api/auth/login' : '/api/auth/register';
            const payload = mode === 'login'
                ? { email: formData.email, password: formData.password, isAdmin }
                : { ...formData, isAdmin };

            const { data } = await axios.post(endpoint, payload);
            login(data);
            navigate(from, { replace: true });
        } catch (err) {
            setError(err.response?.data?.message || 'Authentication failed');
        } finally {
            setLoading(false);
        }
    };

    // Send OTP
    const handleSendOTP = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError('');

        try {
            const identifier = authMethod === 'otp-email' ? formData.email : formData.phone;
            const type = authMethod === 'otp-email' ? 'email' : 'phone';

            const { data } = await axios.post('/api/auth/send-otp', {
                identifier,
                type,
                purpose: mode,
                isAdmin
            });

            setMessage(data.message);
            // In dev mode, show OTP
            if (data.otp) {
                setMessage(`OTP sent! (Dev: ${data.otp})`);
            }
            setStep(2);
        } catch (err) {
            setError(err.response?.data?.message || 'Failed to send OTP');
        } finally {
            setLoading(false);
        }
    };

    // Verify OTP
    const handleVerifyOTP = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError('');

        try {
            const identifier = authMethod === 'otp-email' ? formData.email : formData.phone;

            const { data } = await axios.post('/api/auth/verify-otp', {
                identifier,
                otp: formData.otp,
                name: formData.name || 'User',
                isAdmin
            });

            login(data);
            navigate(from, { replace: true });
        } catch (err) {
            setError(err.response?.data?.message || 'OTP verification failed');
        } finally {
            setLoading(false);
        }
    };

    // Handle Google Login
    const handleGoogleSuccess = async (credentialResponse) => {
        setLoading(true);
        setError('');

        try {
            const { data } = await axios.post('/api/auth/google', {
                credential: credentialResponse.credential,
                isAdmin
            });

            login(data);
            navigate(from, { replace: true });
        } catch (err) {
            setError(err.response?.data?.message || 'Google authentication failed');
        } finally {
            setLoading(false);
        }
    };

    const resetForm = () => {
        setFormData({ name: '', email: '', phone: '', password: '', otp: '' });
        setStep(1);
        setMessage('');
        setError('');
    };

    const switchMode = () => {
        setMode(mode === 'login' ? 'register' : 'login');
        resetForm();
    };

    const switchAuthMethod = (method) => {
        setAuthMethod(method);
        resetForm();
    };

    const handleForgotPassword = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError('');
        setMessage('');
        try {
            const { data } = await axios.post('/api/auth/forgot-password', { email: formData.email });
            setMessage(data.message);
        } catch (err) {
            setError(err.response?.data?.message || 'Failed to send reset email');
        } finally {
            setLoading(false);
        }
    };

    return (
        <GoogleOAuthProvider clientId={import.meta.env.VITE_GOOGLE_CLIENT_ID || '764621601357-do88q1vauop0925g79cjkt9r76709rca.apps.googleusercontent.com'}>
            <div style={container}>
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    style={authCard}
                    className="glass-effect"
                >
                    {/* Header */}
                    <div style={header}>
                        {isAdmin && <Sparkles size={24} color="var(--primary)" />}
                        <h1 style={title}>
                            {isAdmin ? 'ADMIN ' : ''}{mode === 'login' ? 'LOGIN' : (mode === 'register' ? 'REGISTER' : 'RECOVER')}
                        </h1>
                        <p style={subtitle}>
                            {mode === 'forgot-password' ? 'Reset your quantum passkey' : (isAdmin ? 'Administrative Access Portal' : 'Welcome to Krishna Agency')}
                        </p>
                    </div>

                    {/* Auth Method Tabs */}
                    <div style={tabsContainer}>
                        <button
                            style={authMethod === 'email' ? activeTab : tab}
                            onClick={() => switchAuthMethod('email')}
                        >
                            <Mail size={18} /> Email/Password
                        </button>
                        <button
                            style={authMethod === 'otp-email' ? activeTab : tab}
                            onClick={() => switchAuthMethod('otp-email')}
                        >
                            <Mail size={18} /> Email OTP
                        </button>
                        <button
                            style={authMethod === 'otp-phone' ? activeTab : tab}
                            onClick={() => switchAuthMethod('otp-phone')}
                        >
                            <Phone size={18} /> Phone OTP
                        </button>
                    </div>

                    {/* Error/Success Messages */}
                    <AnimatePresence>
                        {error && (
                            <motion.div
                                initial={{ opacity: 0, y: -10 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0 }}
                                style={errorBox}
                            >
                                {error}
                            </motion.div>
                        )}
                        {message && (
                            <motion.div
                                initial={{ opacity: 0, y: -10 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0 }}
                                style={successBox}
                            >
                                {message}
                            </motion.div>
                        )}
                    </AnimatePresence>

                    {/* Email/Password Form */}
                    {authMethod === 'email' && (
                        <form onSubmit={handleEmailAuth} style={form}>
                            {mode === 'register' && (
                                <div style={inputGroup}>
                                    <User size={20} style={icon} />
                                    <input
                                        type="text"
                                        placeholder="Full Name"
                                        value={formData.name}
                                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                        style={input}
                                        required
                                    />
                                </div>
                            )}
                            <div style={inputGroup}>
                                <Mail size={20} style={icon} />
                                <input
                                    type="email"
                                    placeholder="Email Address"
                                    value={formData.email}
                                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                    style={input}
                                    required
                                />
                            </div>
                            <div style={inputGroup}>
                                <Lock size={20} style={icon} />
                                <input
                                    type="password"
                                    placeholder="Password"
                                    value={formData.password}
                                    onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                                    style={input}
                                    required
                                />
                            </div>
                            <div style={{ textAlign: 'right' }}>
                                <button type="button" onClick={() => setMode('forgot-password')} style={{ background: 'none', border: 'none', color: 'rgba(255,255,255,0.5)', fontSize: '0.8rem', cursor: 'pointer' }}>
                                    Forgot Password?
                                </button>
                            </div>
                            <button type="submit" style={submitButton} disabled={loading}>
                                {loading ? 'Processing...' : (mode === 'login' ? 'Login' : 'Register')}
                                <ArrowRight size={20} />
                            </button>
                        </form>
                    )}

                    {/* Forgot Password Form */}
                    {mode === 'forgot-password' && (
                        <form onSubmit={handleForgotPassword} style={form}>
                            <div style={inputGroup}>
                                <Mail size={20} style={icon} />
                                <input
                                    type="email"
                                    placeholder="Email Address"
                                    value={formData.email}
                                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                    style={input}
                                    required
                                />
                            </div>
                            <button type="submit" style={submitButton} disabled={loading}>
                                {loading ? 'Sending...' : 'Send Reset Link'}
                                <ArrowRight size={20} />
                            </button>
                            <button type="button" onClick={() => setMode('login')} style={secondaryButton}>
                                Back to Login
                            </button>
                        </form>
                    )}

                    {/* OTP Forms */}
                    {(authMethod === 'otp-email' || authMethod === 'otp-phone') && (
                        <>
                            {step === 1 ? (
                                <form onSubmit={handleSendOTP} style={form}>
                                    {mode === 'register' && (
                                        <div style={inputGroup}>
                                            <User size={20} style={icon} />
                                            <input
                                                type="text"
                                                placeholder="Full Name"
                                                value={formData.name}
                                                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                                style={input}
                                                required
                                            />
                                        </div>
                                    )}
                                    <div style={inputGroup}>
                                        {authMethod === 'otp-email' ? <Mail size={20} style={icon} /> : <Phone size={20} style={icon} />}
                                        <input
                                            type={authMethod === 'otp-email' ? 'email' : 'tel'}
                                            placeholder={authMethod === 'otp-email' ? 'Email Address' : 'Phone Number'}
                                            value={authMethod === 'otp-email' ? formData.email : formData.phone}
                                            onChange={(e) => setFormData({
                                                ...formData,
                                                [authMethod === 'otp-email' ? 'email' : 'phone']: e.target.value
                                            })}
                                            style={input}
                                            required
                                        />
                                    </div>
                                    <button type="submit" style={submitButton} disabled={loading}>
                                        {loading ? 'Sending...' : 'Send OTP'}
                                        <ArrowRight size={20} />
                                    </button>
                                </form>
                            ) : (
                                <form onSubmit={handleVerifyOTP} style={form}>
                                    <div style={inputGroup}>
                                        <Lock size={20} style={icon} />
                                        <input
                                            type="text"
                                            placeholder="Enter 6-digit OTP"
                                            value={formData.otp}
                                            onChange={(e) => setFormData({ ...formData, otp: e.target.value })}
                                            style={input}
                                            maxLength={6}
                                            required
                                        />
                                    </div>
                                    <button type="submit" style={submitButton} disabled={loading}>
                                        {loading ? 'Verifying...' : 'Verify OTP'}
                                        <ArrowRight size={20} />
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() => setStep(1)}
                                        style={secondaryButton}
                                    >
                                        Resend OTP
                                    </button>
                                </form>
                            )}
                        </>
                    )}

                    {/* Google Login */}
                    <div style={divider}>
                        <span>OR</span>
                    </div>

                    <div style={googleContainer}>
                        <GoogleLogin
                            onSuccess={handleGoogleSuccess}
                            onError={() => setError('Google login failed')}
                            theme="filled_black"
                            size="large"
                            text={mode === 'login' ? 'signin_with' : 'signup_with'}
                            width="100%"
                        />
                    </div>

                    {/* Switch Mode */}
                    <div style={footer}>
                        {mode === 'login' ? "Don't have an account?" : 'Already have an account?'}
                        <button onClick={switchMode} style={linkButton}>
                            {mode === 'login' ? 'Register' : 'Login'}
                        </button>
                    </div>
                </motion.div>
            </div>
        </GoogleOAuthProvider>
    );
};

// Styles
const container = {
    minHeight: '100vh',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    padding: '2rem',
    background: 'var(--grad-cosmic)'
};

const authCard = {
    width: '100%',
    maxWidth: '500px',
    padding: '3rem',
    borderRadius: '24px',
    border: '1px solid rgba(255,255,255,0.1)'
};

const header = {
    textAlign: 'center',
    marginBottom: '2rem'
};

const title = {
    fontSize: '2.5rem',
    fontWeight: 900,
    color: 'white',
    marginBottom: '0.5rem'
};

const subtitle = {
    fontSize: '0.9rem',
    color: 'rgba(255,255,255,0.6)'
};

const tabsContainer = {
    display: 'flex',
    gap: '0.5rem',
    marginBottom: '2rem',
    background: 'rgba(255,255,255,0.05)',
    padding: '0.5rem',
    borderRadius: '12px'
};

const tab = {
    flex: 1,
    padding: '0.75rem',
    background: 'transparent',
    border: 'none',
    color: 'rgba(255,255,255,0.6)',
    fontSize: '0.75rem',
    fontWeight: 600,
    borderRadius: '8px',
    cursor: 'pointer',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '0.5rem',
    transition: '0.3s'
};

const activeTab = {
    ...tab,
    background: 'var(--primary)',
    color: 'white'
};

const form = {
    display: 'flex',
    flexDirection: 'column',
    gap: '1rem'
};

const inputGroup = {
    position: 'relative',
    display: 'flex',
    alignItems: 'center'
};

const icon = {
    position: 'absolute',
    left: '1rem',
    color: 'rgba(255,255,255,0.4)'
};

const input = {
    width: '100%',
    padding: '1rem 1rem 1rem 3rem',
    background: 'rgba(255,255,255,0.05)',
    border: '1px solid rgba(255,255,255,0.1)',
    borderRadius: '12px',
    color: 'white',
    fontSize: '1rem',
    outline: 'none',
    transition: '0.3s'
};

const submitButton = {
    width: '100%',
    padding: '1rem',
    background: 'var(--primary)',
    border: 'none',
    borderRadius: '12px',
    color: 'white',
    fontSize: '1rem',
    fontWeight: 700,
    cursor: 'pointer',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '0.5rem',
    transition: '0.3s'
};

const secondaryButton = {
    ...submitButton,
    background: 'rgba(255,255,255,0.1)',
    marginTop: '0.5rem'
};

const divider = {
    display: 'flex',
    alignItems: 'center',
    gap: '1rem',
    margin: '2rem 0',
    color: 'rgba(255,255,255,0.4)',
    fontSize: '0.85rem'
};

const googleContainer = {
    display: 'flex',
    justifyContent: 'center'
};

const footer = {
    textAlign: 'center',
    marginTop: '2rem',
    color: 'rgba(255,255,255,0.6)',
    fontSize: '0.9rem'
};

const linkButton = {
    background: 'none',
    border: 'none',
    color: 'var(--primary)',
    fontWeight: 700,
    cursor: 'pointer',
    marginLeft: '0.5rem'
};

const errorBox = {
    padding: '1rem',
    background: 'rgba(239, 68, 68, 0.1)',
    border: '1px solid rgba(239, 68, 68, 0.3)',
    borderRadius: '8px',
    color: '#ef4444',
    fontSize: '0.9rem',
    marginBottom: '1rem'
};

const successBox = {
    padding: '1rem',
    background: 'rgba(16, 185, 129, 0.1)',
    border: '1px solid rgba(16, 185, 129, 0.3)',
    borderRadius: '8px',
    color: '#10b981',
    fontSize: '0.9rem',
    marginBottom: '1rem'
};

export default UnifiedAuth;
