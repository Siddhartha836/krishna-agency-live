
import { motion } from 'framer-motion';
import { Smartphone, Monitor, Headphones, Camera, Watch, ArrowRight, Zap, Cpu } from 'lucide-react';
import { Link } from 'react-router-dom';

const TechSeries = () => {
    return (
        <div style={{ color: 'white', paddingBottom: '10rem', background: 'var(--grad-cosmic)' }}>

            {/* Hero */}
            <section style={hero}>
                <div style={heroOverlay}></div>
                <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.8 }}
                    style={{ position: 'relative', zIndex: 2 }}
                >
                    <span style={label}>KA ELECTRONICS</span>
                    <h1 style={title}>THE TECH <span className="text-gradient">SERIES</span></h1>
                    <p style={sub}>Engineering meets Art. Explore the pinnacle of silicon innovation.</p>
                </motion.div>

                <motion.div
                    initial={{ y: 50, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ delay: 0.4 }}
                    style={statsRow}
                >
                    <div style={statItem}>
                        <div style={statVal}>4K+</div>
                        <div style={statLabel}>Curated Devices</div>
                    </div>
                    <div style={{ width: '1px', height: '40px', background: 'rgba(255,255,255,0.1)' }}></div>
                    <div style={statItem}>
                        <div style={statVal}>24/7</div>
                        <div style={statLabel}>Tech Support</div>
                    </div>
                    <div style={{ width: '1px', height: '40px', background: 'rgba(255,255,255,0.1)' }}></div>
                    <div style={statItem}>
                        <div style={statVal}>1yr</div>
                        <div style={statLabel}>KA Gold Shield</div>
                    </div>
                </motion.div>
            </section>

            {/* Categories */}
            <section style={{ padding: '4rem 8%' }}>
                <div style={grid}>
                    {[
                        { icon: <Smartphone size={40} />, title: 'Mobile', desc: 'Flagships from Apple, Samsung, and OnePlus.', link: '/products?cat=Mobiles', grad: 'linear-gradient(135deg, #1e3a8a 0%, #3b82f6 100%)' },
                        { icon: <Monitor size={40} />, title: 'Computing', desc: 'Workstations and gaming rigs for the elite.', link: '/products?cat=Laptops', grad: 'linear-gradient(135deg, #4c1d95 0%, #8b5cf6 100%)' },
                        { icon: <Headphones size={40} />, title: 'Audio Labs', desc: 'High-fidelity distinct soundscapes.', link: '/products?cat=Audio', grad: 'linear-gradient(135deg, #be185d 0%, #ec4899 100%)' },
                        { icon: <Camera size={40} />, title: 'Optics', desc: 'Capture life with Leica and Sony Alpha.', link: '/products?cat=Cameras', grad: 'linear-gradient(135deg, #0f766e 0%, #14b8a6 100%)' },
                        { icon: <Watch size={40} />, title: 'Wearables', desc: 'Health and connectivity on your wrist.', link: '/products?cat=Electronics', grad: 'linear-gradient(135deg, #b45309 0%, #f59e0b 100%)' },
                        { icon: <Zap size={40} />, title: 'Smart Home', desc: 'Automate your sanctuary.', link: '/products?cat=Smart%20Home', grad: 'linear-gradient(135deg, #15803d 0%, #22c55e 100%)' }
                    ].map((item, i) => (
                        <Link to={item.link} key={i} style={{ textDecoration: 'none' }}>
                            <motion.div
                                whileHover={{ y: -10, scale: 1.02 }}
                                className="glass-effect"
                                style={{ ...card, background: `linear-gradient(to bottom, rgba(255,255,255,0.02), rgba(0,0,0,0)), ${item.grad}` }} // Blend gradient slightly
                            >
                                <div style={{ marginBottom: '1.5rem', opacity: 0.9 }}>{item.icon}</div>
                                <h3 style={cardTitle}>{item.title}</h3>
                                <p style={cardDesc}>{item.desc}</p>
                                <div style={arrowBox}><ArrowRight size={20} /></div>
                            </motion.div>
                        </Link>
                    ))}
                </div>
            </section>

            {/* Feature Highlight */}
            <section style={{ padding: '8rem 8%', display: 'flex', alignItems: 'center', gap: '5rem', flexWrap: 'wrap' }}>
                <div style={{ flex: 1 }}>
                    <Cpu size={60} color="var(--primary)" style={{ marginBottom: '2rem' }} />
                    <h2 style={{ fontSize: '3rem', fontWeight: 900, marginBottom: '2rem' }}>PERFORMANCE <br /> UNLEASHED</h2>
                    <p style={{ lineHeight: 1.8, fontSize: '1.1rem', opacity: 0.7, marginBottom: '2rem' }}>
                        Every device in the TECH SERIES undergoes rigorous benchmarking. We verify thermal efficiency, display color accuracy, and battery longevity before it earns the KA Seal of Approval.
                    </p>
                    <Link to="/products?cat=Electronics">
                        <button className="btn-primary">EXPLORE COLLECTION</button>
                    </Link>
                </div>
                <div style={{ flex: 1, height: '500px', borderRadius: '40px', overflow: 'hidden', position: 'relative' }}>
                    <img src="https://images.unsplash.com/photo-1550745165-9bc0b252726f?q=80&w=2070&auto=format&fit=crop" style={{ width: '100%', height: '100%', objectFit: 'cover' }} alt="Tech" />
                    <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, #020617, transparent)' }}></div>
                </div>
            </section>
        </div>
    );
};

const hero = { padding: '12rem 8% 6rem', textAlign: 'center', position: 'relative', overflow: 'hidden' };
const heroOverlay = { position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', background: 'radial-gradient(circle at 50% 30%, rgba(59, 130, 246, 0.15), transparent 70%)' };
const label = { fontSize: '0.9rem', letterSpacing: '4px', fontWeight: 900, color: 'var(--primary)', marginBottom: '1rem', display: 'block' };
const title = { fontSize: '6rem', fontWeight: 950, lineHeight: 0.9, marginBottom: '2rem' };
const sub = { fontSize: '1.3rem', opacity: 0.6, maxWidth: '600px', margin: '0 auto' };

const statsRow = { display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '3rem', marginTop: '4rem', background: 'rgba(255,255,255,0.03)', padding: '2rem', borderRadius: '20px', display: 'inline-flex', backdropFilter: 'blur(10px)' };
const statItem = { textAlign: 'center' };
const statVal = { fontSize: '1.5rem', fontWeight: 900, color: 'white' };
const statLabel = { fontSize: '0.8rem', opacity: 0.5, letterSpacing: '1px' };

const grid = { display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))', gap: '2rem' };
const card = { padding: '3rem', borderRadius: '30px', border: '1px solid rgba(255,255,255,0.1)', height: '100%', position: 'relative', overflow: 'hidden', color: 'white' };
const cardTitle = { fontSize: '2rem', fontWeight: 800, marginBottom: '0.5rem' };
const cardDesc = { fontSize: '1rem', opacity: 0.8, maxWidth: '80%' };
const arrowBox = { position: 'absolute', bottom: '30px', right: '30px', width: '40px', height: '40px', borderRadius: '50%', background: 'rgba(255,255,255,0.2)', display: 'flex', alignItems: 'center', justifyContent: 'center' };

export default TechSeries;
