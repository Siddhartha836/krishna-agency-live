import { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { motion } from 'framer-motion';
import { Lock, ArrowRight, CheckCircle } from 'lucide-react';

const ResetPassword = () => {
    const { token } = useParams();
    const navigate = useNavigate();
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [loading, setLoading] = useState(false);
    const [message, setMessage] = useState('');
    const [error, setError] = useState('');

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (password !== confirmPassword) {
            setError('Passwords do not match');
            return;
        }
        setLoading(true);
        setError('');

        try {
            const { data } = await axios.put(`/api/auth/reset-password/${token}`, { password });
            setMessage(data.message);
            setTimeout(() => {
                navigate('/login');
            }, 3000);
        } catch (err) {
            setError(err.response?.data?.message || 'Password reset failed');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div style={container}>
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="glass-effect"
                style={card}
            >
                <h2 style={{ fontSize: '2rem', marginBottom: '1rem', fontWeight: 900 }}>RESET PASSWORD</h2>
                <p style={{ opacity: 0.6, marginBottom: '2rem' }}>Enter your new quantum passkey below.</p>

                {error && <div style={errorBox}>{error}</div>}
                {message && <div style={successBox}><CheckCircle size={16} /> {message}</div>}

                <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                    <div style={inputGroup}>
                        <Lock size={20} style={icon} />
                        <input
                            type="password"
                            placeholder="New Password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            style={input}
                            required
                            minLength={6}
                        />
                    </div>
                    <div style={inputGroup}>
                        <Lock size={20} style={icon} />
                        <input
                            type="password"
                            placeholder="Confirm New Password"
                            value={confirmPassword}
                            onChange={(e) => setConfirmPassword(e.target.value)}
                            style={input}
                            required
                        />
                    </div>

                    <button type="submit" className="btn-primary" style={{ justifyContent: 'center', padding: '15px' }} disabled={loading}>
                        {loading ? 'RESETTING...' : 'UPDATE PASSWORD'} <ArrowRight size={20} />
                    </button>
                </form>
            </motion.div>
        </div>
    );
};

const container = { minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'var(--grad-cosmic)', padding: '2rem' };
const card = { width: '100%', maxWidth: '450px', padding: '3rem', borderRadius: '30px', textAlign: 'center' };
const inputGroup = { position: 'relative', display: 'flex', alignItems: 'center' };
const icon = { position: 'absolute', left: '1rem', opacity: 0.5 };
const input = { width: '100%', padding: '1rem 1rem 1rem 3rem', background: 'rgba(255,255,255,0.05)', border: '1px solid var(--border)', borderRadius: '12px', color: 'white', outline: 'none' };
const errorBox = { padding: '1rem', background: 'rgba(239, 68, 68, 0.1)', color: '#ef4444', borderRadius: '8px', marginBottom: '1rem', fontSize: '0.9rem' };
const successBox = { padding: '1rem', background: 'rgba(16, 185, 129, 0.1)', color: '#10b981', borderRadius: '8px', marginBottom: '1rem', fontSize: '0.9rem', display: 'flex', alignItems: 'center', gap: '10px', justifyContent: 'center' };

export default ResetPassword;
