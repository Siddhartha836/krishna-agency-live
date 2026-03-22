import { motion } from 'framer-motion';
import { Award, ShieldCheck, Heart, Sparkles, Globe, Zap, Quote } from 'lucide-react';

const About = () => {
    return (
        <div style={{ color: 'white', paddingBottom: '10rem' }}>

            {/* Cinematic Header */}
            <section style={headerSection}>
                <div style={headerOverlay}></div>
                <motion.div
                    initial={{ opacity: 0, y: 50 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 1 }}
                    style={{ textAlign: 'center', position: 'relative', zIndex: 2 }}
                >
                    <span style={subLabel}>THE BRAND STORY</span>
                    <h1 style={mainTitle}>DEFINING <br /> <span style={{ color: 'var(--primary)' }}>LUXURY</span> SINCE 2010</h1>
                </motion.div>
            </section>

            {/* Philosophy Section */}
            <section style={{ padding: '10rem 8%' }}>
                <div style={philGrid} className="mobile-stack">
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        style={philContent}
                    >
                        <h2 style={sectionTitle}>OUR PHILOSOPHY</h2>
                        <p style={paraText}>
                            At Krishna Agency, we don't just sell products; we curate experiences. Our journey began in Balasore with a simple vision: to bring world-class innovation to the doorsteps of Odisha.
                        </p>
                        <p style={paraText}>
                            Every technical piece in our collection undergoes a 24-point KA Gold audit. Every furniture ensemble is a tribute to Odisha's rich woodworking heritage, reimagined for the modern villa.
                        </p>
                    </motion.div>
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        style={philGraphic}
                        className="nav-desktop"
                    >
                        <img src="https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=2069&auto=format&fit=crop" style={boxImg} alt="Office" />
                    </motion.div>
                </div>
            </section>

            {/* Values Grid */}
            <section style={{ background: 'rgba(255,255,255,0.02)', padding: '10rem 8%' }}>
                <div style={matrixGrid} className="mobile-grid-1">
                    {[
                        { icon: <ShieldCheck size={40} />, title: "Precision", desc: "Our technical labs ensure every device operates at peak performance before acquisition." },
                        { icon: <Award size={40} />, title: "Excellence", desc: "Recognized as Odisha's #1 Premium Tech Hub for three consecutive years." },
                        { icon: <Globe size={40} />, title: "Heritage", desc: "Rooted in the culture of Balasore, serving a million dreams across the state." }
                    ].map((v, i) => (
                        <motion.div
                            key={i}
                            whileHover={{ y: -15 }}
                            className="glass-effect"
                            style={valueCard}
                        >
                            <div style={iconBox}>{v.icon}</div>
                            <h3>{v.title}</h3>
                            <p style={{ opacity: 0.6, lineHeight: '1.6' }}>{v.desc}</p>
                        </motion.div>
                    ))}
                </div>
            </section>

            {/* Founder Quote */}
            <section style={{ padding: '10rem 8%', textAlign: 'center' }}>
                <Quote size={60} color="var(--primary)" style={{ opacity: 0.2, margin: '0 auto 3rem' }} />
                <h2 style={{ fontSize: '3.5rem', fontWeight: 900, maxWidth: '900px', margin: '0 auto', lineHeight: '1.2' }}>
                    "Our goal is not to be the biggest, but to be the most trusted name in every household we enter."
                </h2>
                <div style={{ marginTop: '3rem' }}>
                    <p style={{ fontWeight: 800, fontSize: '1.2rem', letterSpacing: '2px' }}>RADHE SHYAM</p>
                    <p style={{ opacity: 0.5, fontSize: '0.8rem' }}>FOUNDER & CHAIRMAN</p>
                </div>
            </section>

            {/* Institutional Heritage (NEW) */}
            <section style={{ padding: '10rem 8%' }}>
                <div style={sectionHeadingCenter}>
                    <h2 style={sectionTitle}>INSTITUTIONAL HERITAGE</h2>
                    <p style={paraText}>A decade of defining excellence in Odisha.</p>
                </div>
                <div style={timelineWrapper}>
                    {[
                        { year: "2010", title: "THE GENESIS", desc: "Krishna Agency opens its first boutique in Balasore with a 50-product tech curation." },
                        { year: "2015", title: "ARTISAN ALLIANCE", desc: "Launch of the 'Heritage' furniture line, merging tech with artisanal Odisha teak." },
                        { year: "2018", title: "STATEWIDE SYNC", desc: "Became Odisha's largest independent tech hub with 10 distribution nodes." },
                        { year: "2024", title: "THE QUANTUM SHIFT", desc: "Introduction of the digital-first 'KA Signature' ecosystem with 1000+ elite manifests." }
                    ].map((milestone, i) => (
                        <div key={i} style={timelineItem}>
                            <div style={yearBox}>{milestone.year}</div>
                            <div style={lineBox}><div style={dot}></div></div>
                            <div style={contentBox}>
                                <h4 style={milestoneTitle}>{milestone.title}</h4>
                                <p style={milestoneDesc}>{milestone.desc}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </section>

        </div>
    );
};

// Styles
const headerSection = { height: '80vh', display: 'flex', alignItems: 'center', justifyContent: 'center', position: 'relative' };
const headerOverlay = { position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', background: 'radial-gradient(circle, rgba(139, 92, 246, 0.1), transparent 70%)' };
const subLabel = { fontSize: '0.8rem', fontWeight: 900, letterSpacing: '5px', opacity: 0.5 };
const mainTitle = { fontSize: '6rem', fontWeight: 950, marginTop: '2rem', lineHeight: '1' };

const philGrid = { display: 'grid', gridTemplateColumns: '1.2fr 1fr', gap: '6rem', alignItems: 'center' };
const philContent = { display: 'flex', flexDirection: 'column', gap: '1rem' };
const sectionTitle = { fontSize: '3.5rem', fontWeight: 900, marginBottom: '3rem' };
const paraText = { fontSize: '1.2rem', color: 'rgba(255,255,255,0.6)', lineHeight: '1.8', marginBottom: '2rem' };
const philGraphic = { borderRadius: '40px', overflow: 'hidden', height: '600px' };
const boxImg = { width: '100%', height: '100%', objectFit: 'cover' };

const matrixGrid = { display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '3rem' };
const valueCard = { padding: '4rem 3rem', borderRadius: '40px', textAlign: 'center' };
const iconBox = { width: '80px', height: '80px', borderRadius: '24px', background: 'rgba(139, 92, 246, 0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 2.5rem', color: 'var(--primary)' };

const sectionHeadingCenter = { textAlign: 'center', marginBottom: '6rem' };
const timelineWrapper = { display: 'flex', flexDirection: 'column', gap: '4rem', paddingLeft: '2rem', borderLeft: '1px solid var(--border)' };
const timelineItem = { display: 'flex', gap: '3rem', position: 'relative' };
const yearBox = { fontSize: '2rem', fontWeight: 950, color: 'var(--accent)', minWidth: '100px' };
const lineBox = { position: 'absolute', left: '-41px', top: '10px', width: '20px', height: '20px', borderRadius: '50%', background: 'var(--bg-dark)', border: '2px solid var(--primary)', display: 'flex', alignItems: 'center', justifyContent: 'center' };
const dot = { width: '8px', height: '8px', background: 'var(--primary)', borderRadius: '50%' };
const contentBox = { flex: 1 };
const milestoneTitle = { fontSize: '1.5rem', fontWeight: 900, marginBottom: '0.5rem' };
const milestoneDesc = { fontSize: '1rem', opacity: 0.6, lineHeight: '1.6' };

export default About;
