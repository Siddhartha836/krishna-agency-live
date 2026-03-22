import { motion } from 'framer-motion';
import { Crown, Star, ShieldCheck, Truck, Zap, Gift, Check, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const Membership = () => {
    return (
        <div style={{ paddingBottom: '10rem', color: 'white' }}>
            {/* Hero */}
            <section style={heroSection}>
                <div style={heroOverlay}></div>
                <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.8 }}
                    style={{ position: 'relative', zIndex: 2, textAlign: 'center', maxWidth: '800px', margin: '0 auto' }}
                >
                    <motion.div
                        animate={{ rotate: 360 }}
                        transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                        style={{ display: 'inline-block', marginBottom: '2rem' }}
                    >
                        <Crown size={80} color="#fbbf24" style={{ filter: 'drop-shadow(0 0 20px rgba(251, 191, 36, 0.5))' }} />
                    </motion.div>
                    <h1 style={heroTitle}>THE INNER <span className="text-gradient">CIRCLE</span></h1>
                    <p style={heroSub}>
                        An invocation to the elite. Unlock a realm of privileges, reserved for the distinguished patrons of Krishna Agency.
                    </p>
                    <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        className="btn-primary"
                        style={{ marginTop: '3rem', margin: '3rem auto 0' }}
                    >
                        REQUEST INVITATION <ArrowRight size={20} />
                    </motion.button>
                </motion.div>
            </section>

            {/* Benefits Grid */}
            <section style={{ padding: '8rem 8%' }}>
                <div style={grid3}>
                    {[
                        { icon: <Zap size={30} />, title: 'Early Access', desc: 'Secure limited edition drops 48 hours before the public manifesto.', grad: 'var(--grad-main)' },
                        { icon: <Truck size={30} />, title: 'White-Glove Logistics', desc: 'Complimentary expedited shipping and assembly on all furniture suites.', grad: 'var(--grad-eco)' },
                        { icon: <ShieldCheck size={30} />, title: 'Extended Guardianship', desc: 'An additional 2-year warranty on all electronics and appliances.', grad: 'var(--grad-gaming)' },
                        { icon: <Gift size={30} />, title: 'Anniversary Curation', desc: 'A bespoke gift curated by our designers on your membership anniversary.', grad: 'var(--grad-gold)' },
                        { icon: <Star size={30} />, title: 'Priority Concierge', desc: 'Direct line to our senior support specialists, 24/7.', grad: 'var(--grad-premium)' },
                        { icon: <Crown size={30} />, title: 'Private Showings', desc: 'Invitations to closed-door previews of new collections in Odisha.', grad: 'var(--grad-aurora)' }
                    ].map((item, i) => (
                        <motion.div
                            key={i}
                            whileHover={{ y: -10 }}
                            className="glass-effect"
                            style={{ ...card, background: item.grad }}
                        >
                            <div style={{ color: 'white', marginBottom: '1.5rem', opacity: 0.9 }}>{item.icon}</div>
                            <h3 style={cardTitle}>{item.title}</h3>
                            <p style={cardDesc}>{item.desc}</p>
                        </motion.div>
                    ))}
                </div>
            </section>

            {/* Tiers */}
            <section style={{ padding: '8rem 8%', background: 'var(--grad-aurora)' }}>
                <div style={{ textAlign: 'center', marginBottom: '6rem' }}>
                    <h2 style={{ fontSize: '3.5rem', fontWeight: 900 }}>CHOOSE YOUR <span className="text-gradient">LEGACY</span></h2>
                    <p style={{ opacity: 0.6, marginTop: '1rem', fontSize: '1.2rem' }}>Tiers designed for your lifestyle velocity.</p>
                </div>

                <div style={{ display: 'flex', gap: '3rem', justifyContent: 'center', flexWrap: 'wrap' }}>
                    {/* Tier 1 */}
                    <motion.div whileHover={{ y: -20 }} style={tierCard}>
                        <h3 style={tierName}>MEMBER</h3>
                        <div style={price}>COMPLIMENTARY</div>
                        <ul style={featureList}>
                            <li style={li}><Check size={18} color="var(--primary)" /> Standard Support</li>
                            <li style={li}><Check size={18} color="var(--primary)" /> Order Tracking</li>
                            <li style={li}><Check size={18} color="var(--primary)" /> Newsletter Access</li>
                        </ul>
                        <button style={tierBtnOutline}>JOIN NOW</button>
                    </motion.div>

                    {/* Tier 2 */}
                    <motion.div whileHover={{ y: -20 }} style={{ ...tierCard, border: '1px solid var(--primary)', background: 'linear-gradient(135deg, rgba(124, 58, 237, 0.1) 0%, rgba(0,0,0,0) 100%)', boxShadow: '0 20px 50px rgba(139, 92, 246, 0.2)' }}>
                        <div style={popularBadge}>MOST COVETED</div>
                        <h3 style={{ ...tierName, color: 'var(--primary)' }}>ELITE</h3>
                        <div style={price}>₹4,999<span style={{ fontSize: '1rem', opacity: 0.5 }}>/year</span></div>
                        <ul style={featureList}>
                            <li style={li}><Check size={18} color="var(--primary)" /> <b>Everything in Member</b></li>
                            <li style={li}><Check size={18} color="var(--primary)" /> Free Express Delivery</li>
                            <li style={li}><Check size={18} color="var(--primary)" /> Early Access Drops</li>
                            <li style={li}><Check size={18} color="var(--primary)" /> 5% Store Credit Back</li>
                        </ul>
                        <button className="btn-primary" style={{ width: '100%', justifyContent: 'center' }}>BECOME ELITE</button>
                    </motion.div>

                    {/* Tier 3 */}
                    <motion.div whileHover={{ y: -20 }} style={{ ...tierCard, border: '1px solid #fbbf24' }}>
                        <h3 style={{ ...tierName, color: '#fbbf24' }}>VISIONARY</h3>
                        <div style={{ ...price, color: '#fbbf24' }}>INVITE ONLY</div>
                        <ul style={featureList}>
                            <li style={li}><Check size={18} color="#fbbf24" /> <b>Everything in Elite</b></li>
                            <li style={li}><Check size={18} color="#fbbf24" /> Personal Shopper</li>
                            <li style={li}><Check size={18} color="#fbbf24" /> Custom Furniture Design</li>
                            <li style={li}><Check size={18} color="#fbbf24" /> Lifetime Warranty</li>
                        </ul>
                        <button style={{ ...tierBtnOutline, borderColor: '#fbbf24', color: '#fbbf24' }}>REQUEST ACCESS</button>
                    </motion.div>
                </div>
            </section>
        </div>
    );
};

// Styles
const heroSection = { minHeight: '80vh', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '0 8%', background: 'radial-gradient(circle at 50% 0%, #1a103c 0%, transparent 70%)', position: 'relative', overflow: 'hidden' };
const heroOverlay = { position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', backgroundImage: 'url("https://www.transparenttextures.com/patterns/cubes.png")', opacity: 0.05 };
const heroTitle = { fontSize: '6rem', fontWeight: 950, marginBottom: '2rem', lineHeight: 0.9 };
const heroSub = { fontSize: '1.3rem', lineHeight: 1.6, color: 'rgba(255,255,255,0.7)', maxWidth: '600px', margin: '0 auto' };

const grid3 = { display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))', gap: '2rem' };
const card = { padding: '3rem', borderRadius: '30px', transition: '0.3s', border: '1px solid rgba(255,255,255,0.1)', overflow: 'hidden' };
const cardTitle = { fontSize: '1.5rem', fontWeight: 800, marginBottom: '1rem' };
const cardDesc = { fontSize: '1rem', lineHeight: 1.6, color: 'rgba(255,255,255,0.8)' };

const tierCard = { flex: 1, minWidth: '320px', maxWidth: '400px', background: 'rgba(255,255,255,0.02)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '40px', padding: '3rem', position: 'relative', display: 'flex', flexDirection: 'column', backdropFilter: 'blur(10px)' };
const tierName = { fontSize: '1.5rem', fontWeight: 900, letterSpacing: '4px', marginBottom: '1rem', color: 'rgba(255,255,255,0.5)' };
const price = { fontSize: '2.5rem', fontWeight: 900, marginBottom: '3rem' };
const featureList = { listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '1.5rem', marginBottom: '3rem', flex: 1 };
const li = { display: 'flex', alignItems: 'center', gap: '15px', fontSize: '1rem', fontWeight: 500 };
const tierBtnOutline = { background: 'transparent', border: '1px solid rgba(255,255,255,0.2)', color: 'white', padding: '18px', borderRadius: '16px', fontWeight: 800, cursor: 'pointer', width: '100%', transition: '0.3s' };
const popularBadge = { position: 'absolute', top: -15, left: '50%', transform: 'translateX(-50%)', background: 'var(--grad-main)', color: 'white', padding: '8px 20px', borderRadius: '20px', fontSize: '0.8rem', fontWeight: 900, boxShadow: '0 10px 20px rgba(0,0,0,0.3)' };

export default Membership;
