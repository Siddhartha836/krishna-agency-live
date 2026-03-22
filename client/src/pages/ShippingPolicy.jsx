import { motion } from 'framer-motion';
import { Truck, Package, Clock, ShieldCheck, Map, ArrowRight } from 'lucide-react';
import { useState } from 'react';

const ShippingPolicy = () => {
    const [trackingId, setTrackingId] = useState('');

    return (
        <div style={{ color: 'white', paddingBottom: '10rem', background: 'var(--grad-cosmic)' }}>
            <section style={hero}>
                <div style={shimmer}></div>
                <div style={{ position: 'relative', zIndex: 2 }}>
                    <motion.div
                        initial={{ x: -100, opacity: 0 }}
                        animate={{ x: 0, opacity: 1 }}
                        transition={{ duration: 1 }}
                    >
                        <h1 style={title}>LOGISTICS <span className="text-gradient">MANIFESTO</span></h1>
                        <p style={sub}>The promise of integrity, speed, and precision in every consignment.</p>
                    </motion.div>
                </div>
            </section>

            <section style={trackingSection}>
                <div className="glass-effect" style={trackingBox}>
                    <h3 style={{ fontSize: '1.5rem', fontWeight: 900, marginBottom: '2rem' }}>TRACE CONSIGNMENT</h3>
                    <div style={inputGroup}>
                        <input
                            type="text"
                            placeholder="Enter Manifest ID (e.g., KA-9921)"
                            value={trackingId}
                            onChange={(e) => setTrackingId(e.target.value)}
                            style={input}
                        />
                        <button className="btn-primary">TRACE <ArrowRight size={18} /></button>
                    </div>
                </div>
            </section>

            <section style={policyGrid}>
                {[
                    { icon: <Truck size={40} />, title: "Standard Dispatch", desc: "Within 24 hours for all in-stock electronics. Furniture pieces are dispatched within 48-72 hours post quality-check.", color: "#10b981" },
                    { icon: <Package size={40} />, title: "Packaging Protocol", desc: "Triple-layer protection for fragile items. Wooden crating for large glass and mirror furniture.", color: "#3b82f6" },
                    { icon: <Clock size={40} />, title: "Delivery Timelines", desc: "Metro Cities: 2-4 Days\nRest of India: 5-7 Days\nOdisha Local: Same/Next Day", color: "#f59e0b" },
                    { icon: <ShieldCheck size={40} />, title: "Insurance", desc: "Full transit insurance included. Any damage during shipping is our liability, not yours.", color: "#ef4444" }
                ].map((item, i) => (
                    <motion.div
                        key={i}
                        whileHover={{ scale: 1.05 }}
                        className="glass-effect"
                        style={{ ...policyCard, borderTop: `4px solid ${item.color}` }}
                    >
                        <div style={{ color: item.color, marginBottom: '1.5rem' }}>{item.icon}</div>
                        <h3 style={cardTitle}>{item.title}</h3>
                        <p style={cardDesc}>{item.desc}</p>
                    </motion.div>
                ))}
            </section>

            <section style={{ padding: '8rem 8%', textAlign: 'center' }}>
                <Map size={60} color="rgba(255,255,255,0.2)" style={{ margin: '0 auto 2rem' }} />
                <h2 style={{ fontSize: '3rem', fontWeight: 900 }}>NATIONWIDE <span className="text-gradient">REACH</span></h2>
                <p style={{ maxWidth: '600px', margin: '1rem auto 0', opacity: 0.6 }}>From the deepest interiors of Koraput to the metropolises of Mumbai. KA delivers excellence everywhere.</p>
            </section>
        </div>
    );
};

const hero = { padding: '10rem 8% 6rem', textAlign: 'center', position: 'relative', overflow: 'hidden' };
const shimmer = { position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', background: 'linear-gradient(45deg, transparent 40%, rgba(255,255,255,0.02) 50%, transparent 60%)', animation: 'shimmer 5s infinite linear' };
const title = { fontSize: '5rem', fontWeight: 950, letterSpacing: '-2px' };
const sub = { fontSize: '1.2rem', color: 'rgba(255,255,255,0.6)', marginTop: '1rem' };

const trackingSection = { display: 'flex', justifyContent: 'center', marginBottom: '6rem', padding: '0 8%' };
const trackingBox = { padding: '3rem', borderRadius: '30px', maxWidth: '800px', width: '100%', textAlign: 'center' };
const inputGroup = { display: 'flex', gap: '1rem', flexWrap: 'wrap' };
const input = { flex: 1, padding: '18px 25px', borderRadius: '12px', border: '1px solid rgba(255,255,255,0.1)', background: 'rgba(0,0,0,0.4)', color: 'white', fontSize: '1rem', minWidth: '250px', outline: 'none' };

const policyGrid = { display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem', padding: '0 8%' };
const policyCard = { padding: '3rem', borderRadius: '24px', transition: '0.3s' };
const cardTitle = { fontSize: '1.5rem', fontWeight: 800, marginBottom: '1rem' };
const cardDesc = { fontSize: '1rem', lineHeight: 1.6, color: 'rgba(255,255,255,0.7)', whiteSpace: 'pre-line' };

export default ShippingPolicy;
