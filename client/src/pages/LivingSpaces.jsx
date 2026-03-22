
import { motion } from 'framer-motion';
import { Armchair, Sofa, Bed, Table, Ruler, Leaf, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const LivingSpaces = () => {
    return (
        <div style={{ color: 'white', paddingBottom: '10rem', background: 'var(--bg-dark)' }}>

            {/* Hero */}
            <section style={hero}>
                <div style={heroOverlay}></div>
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 1 }}
                    style={{ position: 'relative', zIndex: 2, textAlign: 'center', maxWidth: '800px', margin: '0 auto' }}
                >
                    <span style={label}>KA HERITAGE</span>
                    <h1 style={title}>LIVING <span className="text-gradient" style={{ backgroundImage: 'var(--grad-wood)' }}>SPACES</span></h1>
                    <p style={sub}>Curating the sanctity of your home with timber, textile, and timeless design.</p>
                </motion.div>
            </section>

            {/* Collections */}
            <section style={{ padding: '0 8% 8rem' }}>
                <div style={masonryGrid}>
                    <motion.div whileHover={{ scale: 0.98 }} className="glass-effect" style={{ ...largeCard, gridArea: 'sofa' }}>
                        <Sofa size={50} color="#d97706" style={{ marginBottom: '1.5rem' }} />
                        <h3 style={cardTitle}>The Lounge Collection</h3>
                        <p style={cardDesc}>Hand-stitched Italian leather recliners and sectionals.</p>
                        <Link to="/products?cat=Furniture" className="btn-text">EXPLORE <ArrowRight size={16} /></Link>
                    </motion.div>

                    <motion.div whileHover={{ scale: 0.98 }} className="glass-effect" style={{ ...smallCard, gridArea: 'bed' }}>
                        <Bed size={40} color="#059669" />
                        <h3 style={cardTitleSmall}>Sleep Suites</h3>
                        <Link to="/products?cat=Furniture" className="btn-icon"><ArrowRight size={20} /></Link>
                    </motion.div>

                    <motion.div whileHover={{ scale: 0.98 }} className="glass-effect" style={{ ...smallCard, gridArea: 'dining' }}>
                        <Table size={40} color="#7c3aed" />
                        <h3 style={cardTitleSmall}>Dining Halls</h3>
                        <Link to="/products?cat=Furniture" className="btn-icon"><ArrowRight size={20} /></Link>
                    </motion.div>

                    <motion.div whileHover={{ scale: 0.98 }} className="glass-effect" style={{ ...tallCard, gridArea: 'office' }}>
                        <Armchair size={50} color="#2563eb" style={{ marginBottom: 'auto' }} />
                        <div>
                            <h3 style={cardTitle}>Office Elite</h3>
                            <p style={cardDesc}>Ergonomic mastery for the modern executive.</p>
                            <Link to="/products?cat=Office" className="btn-text">PROFESSIONAL <ArrowRight size={16} /></Link>
                        </div>
                    </motion.div>
                </div>
            </section>

            {/* Material Story */}
            <section style={{ background: 'rgba(255,255,255,0.02)', padding: '6rem 8%' }}>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '4rem', alignItems: 'center' }}>
                    <div>
                        <Leaf size={50} color="#10b981" style={{ marginBottom: '2rem' }} />
                        <h2 style={{ fontSize: '3rem', fontWeight: 900, marginBottom: '1.5rem' }}>SUSTAINABLE <br /> LUXURY</h2>
                        <p style={{ lineHeight: 1.8, fontSize: '1.1rem', opacity: 0.7, marginBottom: '2rem' }}>
                            We source our teak and mahogany from certified renewable plantations in Odisha and Madhya Pradesh. Every piece is finished with eco-friendly, non-toxic varnishes safe for your family.
                        </p>
                    </div>
                    <div style={{ position: 'relative', height: '400px', borderRadius: '40px', overflow: 'hidden' }}>
                        <img src="https://images.unsplash.com/photo-1618220179428-22790b461013?q=80&w=2027&auto=format&fit=crop" style={{ width: '100%', height: '100%', objectFit: 'cover' }} alt="Furniture" />
                    </div>
                </div>
            </section>
        </div>
    );
};

const hero = { padding: '12rem 8% 8rem', textAlign: 'center', position: 'relative', overflow: 'hidden' };
const heroOverlay = { position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', background: 'radial-gradient(circle at 50% 0%, rgba(245, 158, 11, 0.1), transparent 60%)' };
const label = { fontSize: '0.9rem', letterSpacing: '4px', fontWeight: 900, color: '#f59e0b', marginBottom: '1rem', display: 'block' };
const title = { fontSize: '6rem', fontWeight: 950, lineHeight: 0.9, marginBottom: '2rem' };
const sub = { fontSize: '1.3rem', opacity: 0.6, maxWidth: '600px', margin: '0 auto' };

const masonryGrid = {
    display: 'grid',
    gridTemplateAreas: `
        "sofa sofa office"
        "bed dining office"
    `,
    gridTemplateColumns: '1.5fr 1fr 1fr',
    gap: '2rem',
    height: '600px'
};

/* Responsive Grid for mobile would need media queries, keeping inline for simplicity or assume external CSS handles mobile-stack class if applied */
/* For now, this grid is desktop optimized. */

const baseCard = { padding: '3rem', borderRadius: '30px', border: '1px solid rgba(255,255,255,0.05)', position: 'relative', overflow: 'hidden' };
const largeCard = { ...baseCard, display: 'flex', flexDirection: 'column', justifyContent: 'center' };
const smallCard = { ...baseCard, display: 'flex', flexDirection: 'column', justifyContent: 'space-between' };
const tallCard = { ...baseCard, display: 'flex', flexDirection: 'column' };

const cardTitle = { fontSize: '2rem', fontWeight: 800, marginBottom: '1rem' };
const cardTitleSmall = { fontSize: '1.5rem', fontWeight: 800 };
const cardDesc = { fontSize: '1.1rem', opacity: 0.7, marginBottom: '2rem', maxWidth: '80%' };

export default LivingSpaces;
