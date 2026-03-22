import { motion } from 'framer-motion';
import { Award, Zap, Heart, Sparkles, Quote, Calendar, ArrowRight } from 'lucide-react';

const Legacy = () => {
    return (
        <div style={{ color: 'white', paddingBottom: '10rem', background: 'var(--grad-cosmic)' }}>

            {/* Cinematic Header */}
            <section style={headerSection}>
                <div style={headerOverlay}></div>
                <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 1 }}
                    style={{ textAlign: 'center', position: 'relative', zIndex: 2 }}
                >
                    <span style={subLabel}>ESTABLISHED 2010</span>
                    <h1 style={mainTitle}>A LEGACY OF <span className="text-gradient">EXCELLENCE</span></h1>
                    <p style={{ maxWidth: '600px', margin: '2rem auto 0', opacity: 0.7, fontSize: '1.2rem', lineHeight: 1.6 }}>
                        From a humble boutique to Odisha's premier luxury ecosystem. The journey of Krishna Agency is written in trust and innovation.
                    </p>
                </motion.div>
            </section>

            {/* Timeline Manifest */}
            <section style={{ padding: '8rem 8%', position: 'relative' }}>
                <div style={timelineWall}>
                    <div style={timelineLine}></div>

                    {[
                        { year: '2010', title: 'The Genesis', desc: 'Krishna Agency opens its first boutique in Balasore, focusing on premium electronics.', color: '#3b82f6' },
                        { year: '2014', title: 'Artisanal Expansion', desc: 'Introduced the Heritage furniture line, sourcing wood exclusively from Odisha teak forests.', color: '#eab308' },
                        { year: '2018', title: 'Digital Transformation', desc: 'Partnered with global tech giants to bring the latest computing series to the state.', color: '#a855f7' },
                        { year: '2021', title: 'Sustainability Pillar', desc: 'Launched the Green Odisha initiative, planting a tree for every furniture curated.', color: '#10b981' },
                        { year: '2024', title: 'Divine Luxury', desc: 'Rebranding to KA: The pinnacle of tech-furniture lifestyle ecosystem.', color: '#f43f5e' }
                    ].map((step, i) => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, x: i % 2 === 0 ? -50 : 50 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            style={{
                                display: 'flex',
                                flexDirection: 'column',
                                alignItems: i % 2 === 0 ? 'flex-end' : 'flex-start',
                                width: '50%',
                                alignSelf: i % 2 === 0 ? 'flex-start' : 'flex-end',
                                textAlign: i % 2 === 0 ? 'right' : 'left',
                                padding: '0 40px',
                                boxSizing: 'border-box',
                                position: 'relative'
                            }}
                        >
                            {/* Dot */}
                            <div style={{
                                position: 'absolute',
                                top: '40px',
                                [i % 2 === 0 ? 'right' : 'left']: '-7px',
                                width: '14px',
                                height: '14px',
                                borderRadius: '50%',
                                background: step.color,
                                boxShadow: `0 0 15px ${step.color}`,
                                zIndex: 10
                            }}></div>

                            <div className="glass-effect" style={{ ...timeCard, borderTop: `2px solid ${step.color}` }}>
                                <span style={{ ...yearBadge, color: step.color }}>{step.year}</span>
                                <h3 style={timeTitle}>{step.title}</h3>
                                <p style={timeDesc}>{step.desc}</p>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </section>

            {/* Legacy Metrics */}
            <section style={metricSection}>
                <div style={metricGrid}>
                    <motion.div whileHover={{ scale: 1.1 }} style={metricItem}>
                        <h2 className="text-gradient" style={metricVal}>14+</h2>
                        <p style={metricLab}>Years of Trust</p>
                    </motion.div>
                    <motion.div whileHover={{ scale: 1.1 }} style={metricItem}>
                        <h2 className="text-gradient" style={metricVal}>250k+</h2>
                        <p style={metricLab}>Homes Transformed</p>
                    </motion.div>
                    <motion.div whileHover={{ scale: 1.1 }} style={metricItem}>
                        <h2 className="text-gradient" style={metricVal}>100%</h2>
                        <p style={metricLab}>Authenticity</p>
                    </motion.div>
                </div>
            </section>

        </div>
    );
};

// Styles
const headerSection = { padding: '15rem 8% 10rem', display: 'flex', alignItems: 'center', justifyContent: 'center', position: 'relative', overflow: 'hidden' };
const headerOverlay = { position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', background: 'radial-gradient(circle at 50% 0%, rgba(139, 92, 246, 0.15) 0%, transparent 60%)' };
const subLabel = { fontSize: '0.9rem', fontWeight: 900, letterSpacing: '8px', opacity: 0.5, color: '#fdb931' };
const mainTitle = { fontSize: '6rem', fontWeight: 950, lineHeight: '0.9', marginTop: '1.5rem' };

const timelineWall = { position: 'relative', display: 'flex', flexDirection: 'column', gap: '0', maxWidth: '1000px', margin: '0 auto' };
const timelineLine = { position: 'absolute', left: '50%', top: 0, bottom: 0, width: '2px', background: 'rgba(255,255,255,0.1)', transform: 'translateX(-50%)' };

const timeCard = { padding: '3rem', borderRadius: '30px', background: 'rgba(255,255,255,0.02)', transition: '0.3s' };
const yearBadge = { fontSize: '3rem', fontWeight: 900, display: 'block', marginBottom: '0.5rem', opacity: 0.8, lineHeight: 1 };
const timeTitle = { fontSize: '1.8rem', fontWeight: 800, marginBottom: '1rem' };
const timeDesc = { fontSize: '1.1rem', opacity: 0.6, lineHeight: '1.6' };

const metricSection = { padding: '8rem 0', background: 'rgba(0,0,0,0.2)', marginBottom: '-5rem' };
const metricGrid = { display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '4rem', textAlign: 'center', maxWidth: '1200px', margin: '0 auto' };
const metricItem = { cursor: 'pointer' };
const metricVal = { fontSize: '5rem', fontWeight: 950 };
const metricLab = { fontSize: '1rem', fontWeight: 700, letterSpacing: '2px', opacity: 0.5, marginTop: '1rem' };

export default Legacy;
