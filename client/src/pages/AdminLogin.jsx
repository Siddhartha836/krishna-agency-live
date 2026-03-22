import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { Phone, ShieldCheck, ArrowRight, Loader2, Sparkles, CheckCircle2 } from 'lucide-react';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';

const AdminLogin = () => {
    const [phone, setPhone] = useState('');
    const [otp, setOtp] = useState('');
    const [step, setStep] = useState(1); // 1: Phone, 2: OTP, 3: Waiting
    const [loading, setLoading] = useState(false);
    const [requesterId, setRequesterId] = useState(null);
    const [statusText, setStatusText] = useState('');
    const [receivedOTP, setReceivedOTP] = useState(null);

    const { loginWithData } = useAuth(); // We'll add this to context
    const navigate = useNavigate();

    // 1. Dispatch OTP
    const handleSendOTP = async (e) => {
        e.preventDefault();
        setLoading(true);
        try {
            const { data } = await axios.post('/api/users/admin/otp-request', { phone });
            setReceivedOTP(data.otp);
            setStep(2);
            setStatusText('Security passkey dispatched.');
        } catch (err) {
            alert(err.response?.data?.message || 'Authorization registry error.');
        } finally {
            setLoading(false);
        }
    };

    // 2. Verify OTP & Check Initial Access
    const handleVerifyOTP = async (e) => {
        e.preventDefault();
        setLoading(true);
        try {
            const { data } = await axios.post('/api/users/admin/otp-verify', { phone, otp });

            if (data.status === 'pending_approval') {
                setRequesterId(data.requesterId);
                setStep(3);
                setStatusText('Sibling authorization required.');
            } else {
                loginWithData(data);
                navigate('/admin/dashboard');
            }
        } catch (err) {
            alert(err.response?.data?.message || 'Verification anomaly.');
        } finally {
            setLoading(false);
        }
    };

    // 3. Polling for approval (if in step 3)
    useEffect(() => {
        let interval;
        if (step === 3 && requesterId) {
            interval = setInterval(async () => {
                try {
                    const { data } = await axios.get(`/api/users/admin/approval-status/${requesterId}`);
                    if (data.status === 'approved') {
                        loginWithData(data.user);
                        clearInterval(interval);
                        navigate('/admin/dashboard');
                    }
                } catch (err) {
                    console.error('Polling anomaly:', err);
                }
            }, 3000);
        }
        return () => clearInterval(interval);
    }, [step, requesterId, navigate, loginWithData]);

    return (
        <div style={container}>
            <div style={auroraBg}></div>

            <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                className="glass-effect"
                style={loginBox}
            >
                <div style={brandHeader}>
                    <div className="logo-container" style={logoBadge}>
                        <img src="/logo.png" alt="KA" style={{ width: '100%', height: '100%', borderRadius: '50%', objectFit: 'cover', transform: 'scale(1.2)' }} />
                    </div>
                    <div>
                        <h2 style={headText}>ADMIN PORTAL</h2>
                        <p style={subText}>Quantum Guardian Protocol Active</p>
                    </div>
                </div>

                <AnimatePresence mode="wait">
                    {step === 1 && (
                        <motion.form
                            key="step1"
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: 20 }}
                            onSubmit={handleSendOTP}
                            style={formStyle}
                        >
                            <div style={inputGroup}>
                                <label style={labelStyle}>ADMINISTRATOR PHONE (REGISTRY)</label>
                                <div style={inputWrapper}>
                                    <Phone size={16} style={iconStyle} />
                                    <input
                                        type="text"
                                        placeholder="+91 ••••• •••••"
                                        value={phone}
                                        onChange={(e) => setPhone(e.target.value)}
                                        style={inputStyle}
                                        required
                                    />
                                </div>
                            </div>
                            <button type="submit" className="btn-primary" style={submitBtn} disabled={loading}>
                                {loading ? <Loader2 className="spinning" /> : <>REQUEST ACCESS <ArrowRight size={18} /></>}
                            </button>
                        </motion.form>
                    )}

                    {step === 2 && (
                        <motion.form
                            key="step2"
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: 20 }}
                            onSubmit={handleVerifyOTP}
                            style={formStyle}
                        >
                            <div style={inputGroup}>
                                <label style={labelStyle}>SECURITY PASSKEY (OTP)</label>
                                <div style={inputWrapper}>
                                    <ShieldCheck size={16} style={iconStyle} />
                                    <input
                                        type="text"
                                        placeholder="••••••"
                                        value={otp}
                                        onChange={(e) => setOtp(e.target.value)}
                                        style={inputStyle}
                                        maxLength={6}
                                        required
                                    />
                                </div>
                                <p style={statusMsg}>{statusText}</p>
                            </div>
                            <button type="submit" className="btn-primary" style={submitBtn} disabled={loading}>
                                {loading ? <Loader2 className="spinning" /> : <>VERIFY IDENTITY <ArrowRight size={18} /></>}
                            </button>
                            <button type="button" onClick={() => setStep(1)} style={backBtn}>RE-ENTER REGISTRY</button>
                        </motion.form>
                    )}

                    {step === 3 && (
                        <motion.div
                            key="step3"
                            initial={{ opacity: 0, scale: 0.95 }}
                            animate={{ opacity: 1, scale: 1 }}
                            style={waitingBox}
                        >
                            <div className="pulse-glow" style={waitingOrb}>
                                <Loader2 size={40} className="spinning" color="var(--primary)" />
                            </div>
                            <h3 style={waitTitle}>ACCESS PENDING</h3>
                            <p style={waitText}>A sibling administrator is currently active. Waiting for quantum authorization to synchronize sessions.</p>
                            <div style={statusBanner}>
                                <Sparkles size={14} />
                                <span>STATUS: REQUIRING REMOTE APPROVAL</span>
                            </div>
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

                <div style={trustBanner}>
                    <ShieldCheck size={14} />
                    <span>KA QUANTUM SECURITY VERIFIED</span>
                </div>
            </motion.div>
        </div>
    );
};

// Styles
const container = { minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', background: '#050505', position: 'relative', overflow: 'hidden' };
const auroraBg = { position: 'absolute', width: '100%', height: '100%', background: 'radial-gradient(circle at center, rgba(139, 92, 246, 0.1) 0%, transparent 70%)', zIndex: 0 };
const loginBox = { position: 'relative', zIndex: 1, padding: '5rem', borderRadius: '40px', width: '550px' };
const brandHeader = { display: 'flex', alignItems: 'center', gap: '2rem', marginBottom: '4rem' };
const logoBadge = { width: '100px', height: '100px', background: 'rgba(255,255,255,0.03)', padding: '12px', borderRadius: '24px', border: '1px solid var(--border)' };
const headText = { fontSize: '2rem', fontWeight: 900, letterSpacing: '2px' };
const subText = { fontSize: '0.7rem', fontWeight: 800, opacity: 0.5, letterSpacing: '4px' };

const formStyle = { display: 'flex', flexDirection: 'column', gap: '2.5rem' };
const inputGroup = { display: 'flex', flexDirection: 'column', gap: '15px' };
const labelStyle = { fontSize: '0.65rem', fontWeight: 900, opacity: 0.4, letterSpacing: '2px' };
const inputWrapper = { position: 'relative', display: 'flex', alignItems: 'center' };
const iconStyle = { position: 'absolute', left: '25px', opacity: 0.3 };
const inputStyle = { width: '100%', background: 'rgba(255,255,255,0.03)', border: '1px solid var(--border)', padding: '22px 30px 22px 65px', borderRadius: '20px', color: 'white', fontSize: '1.2rem', outline: 'none', transition: '0.3s', letterSpacing: '2px' };

const submitBtn = { width: '100%', padding: '24px', justifyContent: 'center', fontSize: '1rem' };
const backBtn = { background: 'none', border: 'none', color: 'var(--primary)', fontSize: '0.8rem', fontWeight: 800, cursor: 'pointer', marginTop: '1rem' };
const statusMsg = { fontSize: '0.75rem', color: 'var(--primary)', fontWeight: 700 };

const waitingBox = { textAlign: 'center', padding: '2rem 0' };
const waitingOrb = { width: '100px', height: '100px', borderRadius: '50%', background: 'rgba(139,92,246,0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 2rem', border: '1px solid rgba(139,92,246,0.3)' };
const waitTitle = { fontSize: '1.8rem', fontWeight: 950, marginBottom: '1rem' };
const waitText = { fontSize: '1rem', opacity: 0.5, lineHeight: '1.6', marginBottom: '3rem' };
const statusBanner = { display: 'flex', alignItems: 'center', gap: '10px', justifyContent: 'center', color: 'var(--primary)', fontWeight: 900, fontSize: '0.7rem', letterSpacing: '1px' };

const trustBanner = { marginTop: '4rem', display: 'flex', alignItems: 'center', gap: '10px', justifyContent: 'center', fontSize: '0.6rem', fontWeight: 900, opacity: 0.2, letterSpacing: '2px' };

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

export default AdminLogin;
