import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, Globe, Clock, MessageSquare, ShieldCheck, ArrowRight, Map } from 'lucide-react';

const Contact = () => {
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
                    <span style={subLabel}>ACQUISITION SUPPORT</span>
                    <h1 style={mainTitle}>EXPERIENCE <br /> <span style={{ color: 'var(--primary)' }}>HUB</span></h1>
                </motion.div>
            </section>

            {/* Contact Matrix */}
            <section style={{ padding: '8rem 8%' }}>
                <div style={matrixGrid}>
                    <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        style={{ flex: 1 }}
                    >
                        <h2 style={sectionTitle}>GET IN TOUCH</h2>
                        <p style={subText}>Our concierge team is available for premium consultations and technical assistance.</p>

                        <div style={infoStack}>
                            {[
                                { icon: <Phone size={20} />, label: "Direct Support", val: "+91 8895930739" },
                                { icon: <Mail size={20} />, label: "Luxury Inquiries", val: "concierge@krishnaagency.luxury" },
                                { icon: <MapPin size={20} />, label: "Main Boutique", val: "Gopalpur, Balasore, Odisha" },
                                { icon: <Clock size={20} />, label: "Experience Hours", val: "10:00 AM - 09:00 PM IST" }
                            ].map((item, i) => (
                                <div key={i} style={infoItem}>
                                    <div style={iconCircle}>{item.icon}</div>
                                    <div>
                                        <p style={{ opacity: 0.5, fontSize: '0.7rem', fontWeight: 800, letterSpacing: '2px' }}>{item.label}</p>
                                        <p style={{ fontSize: '1.2rem', fontWeight: 600 }}>{item.val}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </motion.div>

                    {/* Glass Form */}
                    <motion.div
                        initial={{ opacity: 0, x: 30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        className="glass-effect"
                        style={formContainer}
                    >
                        <div style={{ marginBottom: '3rem' }}>
                            <h3 style={{ fontSize: '1.5rem', marginBottom: '0.5rem' }}>Send a Manifest</h3>
                            <p style={{ opacity: 0.5 }}>Expected response time: Under 2 hours.</p>
                        </div>

                        <form style={contactForm}>
                            <div style={formRow}>
                                <div style={inputGroup}>
                                    <label style={labelStyle}>IDENTITY</label>
                                    <input type="text" placeholder="Your Name" style={inputStyle} />
                                </div>
                                <div style={inputGroup}>
                                    <label style={labelStyle}>CHANNEL</label>
                                    <input type="email" placeholder="Email Address" style={inputStyle} />
                                </div>
                            </div>
                            <div style={inputGroup}>
                                <label style={labelStyle}>INQUIRY NATURE</label>
                                <select style={selectStyle}>
                                    <option>General Acquisition</option>
                                    <option>Technical Support</option>
                                    <option>Furniture Customization</option>
                                    <option>Business Collaboration</option>
                                </select>
                            </div>
                            <div style={inputGroup}>
                                <label style={labelStyle}>MESSAGE</label>
                                <textarea placeholder="How can we assist your curation?" style={textAreaStyle}></textarea>
                            </div>
                            <button className="btn-primary" style={{ marginTop: '2rem' }}>
                                TRANSMIT MESSAGE <ArrowRight size={20} />
                            </button>
                        </form>
                    </motion.div>
                </div>
            </section>

            {/* Showroom Map Section */}
            <section style={{ padding: '0 8% 10rem' }}>
                <div className="glass-effect" style={mapWrapper}>
                    <div style={mapContent}>
                        <Map size={40} color="var(--primary)" />
                        <h2 style={{ fontSize: '3rem', fontWeight: 900, margin: '2rem 0' }}>VISIT OUR <br /> SHOWROOM</h2>
                        <p style={{ opacity: 0.6, fontSize: '1.1rem', maxWidth: '400px', lineHeight: '1.6' }}>
                            Experience the KA collection in person. Our Balasore flagship boutique features the complete tech series and heritage furniture lines.
                        </p>
                        <button className="btn-primary" style={{ marginTop: '3rem' }}>GET DIRECTIONS</button>
                    </div>
                </div>
            </section>

        </div>
    );
};

// Styles
const headerSection = { height: '80vh', display: 'flex', alignItems: 'center', justifyContent: 'center', position: 'relative' };
const headerOverlay = { position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', background: 'radial-gradient(circle, rgba(139, 92, 246, 0.1), transparent 70%)' };
const subLabel = { fontSize: '0.8rem', fontWeight: 900, letterSpacing: '5px', opacity: 0.5 };
const mainTitle = { fontSize: '6rem', fontWeight: 950, marginTop: '2rem', lineHeight: '1', textAlign: 'center' };

const matrixGrid = { display: 'flex', gap: '8rem', alignItems: 'flex-start' };
const sectionTitle = { fontSize: '3.5rem', fontWeight: 900, marginBottom: '2rem' };
const subText = { fontSize: '1.2rem', opacity: 0.6, maxWidth: '500px', marginBottom: '4rem' };

const infoStack = { display: 'flex', flexDirection: 'column', gap: '3rem' };
const infoItem = { display: 'flex', gap: '20px', alignItems: 'center' };
const iconCircle = { width: '50px', height: '50px', borderRadius: '50%', background: 'rgba(139, 92, 246, 0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--primary)' };

const formContainer = { flex: 1.2, padding: '5rem', borderRadius: '40px' };
const contactForm = { display: 'flex', flexDirection: 'column', gap: '2rem' };
const formRow = { display: 'flex', gap: '2rem' };
const inputGroup = { display: 'flex', flexDirection: 'column', gap: '1rem', flex: 1 };
const labelStyle = { fontSize: '0.7rem', fontWeight: 900, letterSpacing: '2px', opacity: 0.4 };
const inputStyle = { background: 'rgba(255,255,255,0.03)', border: '1px solid var(--border)', padding: '15px 20px', borderRadius: '12px', color: 'white', fontSize: '1rem', outline: 'none' };
const selectStyle = { ...inputStyle, appearance: 'none' };
const textAreaStyle = { ...inputStyle, minHeight: '150px', resize: 'none' };

const mapWrapper = { height: '600px', borderRadius: '50px', display: 'flex', alignItems: 'center', padding: '0 8%', background: 'url("https://images.unsplash.com/photo-1522204538344-922f76cee05a?q=80&w=2070&auto=format&fit=crop") center/cover' };
const mapContent = { background: 'rgba(5, 5, 5, 0.8)', padding: '5rem', borderRadius: '40px', backdropFilter: 'blur(20px)', border: '1px solid var(--border)' };

export default Contact;
