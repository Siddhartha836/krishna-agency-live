import { motion } from 'framer-motion';
import { Gift, CreditCard, Send, Check, Sparkles, ChevronRight } from 'lucide-react';
import { useState } from 'react';

const GiftCards = () => {
    const [amount, setAmount] = useState(5000);
    const [recipient, setRecipient] = useState('');

    return (
        <div style={{ color: 'white', paddingBottom: '10rem', background: 'var(--grad-cosmic)' }}>
            <section style={hero}>
                <div style={shimmer}></div>
                <div style={content}>
                    <motion.div
                        animate={{ y: [0, -20, 0] }}
                        transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
                    >
                        <Gift size={80} color="#fcd34d" style={{ marginBottom: '2rem', filter: 'drop-shadow(0 0 30px rgba(253, 186, 116, 0.4))' }} />
                    </motion.div>
                    <h1 style={title}>DIGITAL <span className="text-gradient">GIFTING</span></h1>
                    <p style={sub}>The currency of choice. Instant delivery to the inbox of your esteemed recipient.</p>
                </div>
            </section>

            <section style={cardSection}>
                <motion.div
                    initial={{ x: -50, opacity: 0 }}
                    whileInView={{ x: 0, opacity: 1 }}
                    style={cardPreview}
                >
                    <div style={cardArt}>
                        <div style={glowBg}></div>
                        <div style={{ position: 'relative', zIndex: 2, height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                <div style={logo}>KA</div>
                                <Sparkles size={24} color="#fcd34d" />
                            </div>
                            <div>
                                <div style={cardAmount}>₹{amount.toLocaleString()}</div>
                                <div style={cardLabel}>PREMIER GIFT CARD</div>
                            </div>
                            <div style={{ display: 'flex', justifyContent: 'space-between', opacity: 0.6, fontSize: '0.8rem', letterSpacing: '2px' }}>
                                <span>VALID THRU 12/30</span>
                                <span>XXX-XXXX-XXXX</span>
                            </div>
                        </div>
                    </div>
                </motion.div>

                <motion.div
                    initial={{ x: 50, opacity: 0 }}
                    whileInView={{ x: 0, opacity: 1 }}
                    className="glass-effect"
                    style={formSection}
                >
                    <h2 style={{ fontSize: '2rem', fontWeight: 900, marginBottom: '2rem' }}>Configure Value</h2>

                    <div style={amountGrid}>
                        {[1000, 5000, 10000, 25000, 50000].map(val => (
                            <motion.button
                                key={val}
                                whileHover={{ scale: 1.05 }}
                                whileTap={{ scale: 0.95 }}
                                onClick={() => setAmount(val)}
                                style={{
                                    ...amountBtn,
                                    border: amount === val ? '2px solid var(--accent)' : '1px solid rgba(255,255,255,0.1)',
                                    background: amount === val ? 'rgba(253, 186, 116, 0.1)' : 'transparent',
                                    color: amount === val ? 'var(--accent)' : 'white'
                                }}
                            >
                                ₹{val.toLocaleString()}
                            </motion.button>
                        ))}
                    </div>

                    <div style={inputGroup}>
                        <label style={label}>RECIPIENT EMAIL</label>
                        <input
                            type="email"
                            placeholder="recipient@example.com"
                            value={recipient}
                            onChange={(e) => setRecipient(e.target.value)}
                            style={input}
                        />
                    </div>

                    <div style={inputGroup}>
                        <label style={label}>PERSONAL MESSAGE (OPTIONAL)</label>
                        <textarea placeholder="Enjoy your shopping..." rows="3" style={{ ...input, resize: 'none' }}></textarea>
                    </div>

                    <button className="btn-primary" style={{ width: '100%', marginTop: '2rem', justifyContent: 'center' }}>
                        PROCEED TO CHECKOUT <ChevronRight size={20} />
                    </button>

                    <p style={{ fontSize: '0.8rem', color: 'rgba(255,255,255,0.4)', marginTop: '2rem', textAlign: 'center', lineHeight: 1.6 }}>
                        Valid for 1 year from date of purchase. Redeemable on all collections including electronics and furniture.
                    </p>
                </motion.div>
            </section>
        </div>
    );
};

const hero = { padding: '10rem 0 5rem', textAlign: 'center', position: 'relative', overflow: 'hidden' };
const shimmer = { position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', background: 'radial-gradient(circle at center, rgba(251, 191, 36, 0.1) 0%, transparent 70%)' };
const content = { position: 'relative', zIndex: 2 };
const title = { fontSize: '5rem', fontWeight: 950, letterSpacing: '-2px', lineHeight: 0.9, marginBottom: '1rem' };
const sub = { fontSize: '1.2rem', color: 'rgba(255,255,255,0.6)', maxWidth: '500px', margin: '1rem auto' };

const cardSection = { display: 'flex', gap: '5rem', maxWidth: '1400px', margin: '0 auto', padding: '4rem 8%', alignItems: 'center', flexWrap: 'wrap', justifyContent: 'center' };
const cardPreview = { flex: 1, minWidth: '350px', maxWidth: '500px' };
const cardArt = {
    background: '#000',
    borderRadius: '30px', aspectRatio: '1.586/1', padding: '3rem',
    position: 'relative', border: '1px solid rgba(255,255,255,0.1)', overflow: 'hidden',
    boxShadow: '0 50px 100px -20px rgba(0,0,0,0.5)'
};
const glowBg = { position: 'absolute', top: '-50%', left: '-50%', width: '200%', height: '200%', background: 'conic-gradient(from 0deg, transparent 0deg, rgba(251, 191, 36, 0.1) 180deg, transparent 360deg)', animation: 'spin 10s linear infinite' };
const logo = { fontSize: '2rem', fontWeight: 900, letterSpacing: '4px' };
const cardAmount = { fontSize: '4rem', fontWeight: 900, color: 'var(--accent)', margin: '1rem 0' };
const cardLabel = { fontSize: '0.9rem', letterSpacing: '6px', opacity: 0.5, fontWeight: 700 };

const formSection = { flex: 1, minWidth: '350px', maxWidth: '600px', padding: '4rem', borderRadius: '40px' };
const amountGrid = { display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '1rem', marginBottom: '2rem' };
const amountBtn = { padding: '15px', borderRadius: '16px', fontWeight: '800', cursor: 'pointer', fontSize: '1rem' };
const inputGroup = { marginBottom: '1.5rem' };
const label = { fontSize: '0.75rem', fontWeight: 900, letterSpacing: '2px', opacity: 0.5, marginBottom: '10px', display: 'block' };
const input = { width: '100%', padding: '18px', background: 'rgba(0,0,0,0.3)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '16px', color: 'white', marginTop: '0.5rem', outline: 'none', fontSize: '1rem' };

export default GiftCards;
