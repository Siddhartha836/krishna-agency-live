import { motion } from 'framer-motion';
import { Headset, MessageSquare, Phone, Mail, Clock, ShieldCheck, Search, ChevronDown, CheckCircle2 } from 'lucide-react';

const HelpCenter = () => {
    return (
        <div style={{ color: 'white', paddingBottom: '10rem', background: 'var(--grad-cosmic)' }}>

            {/* Hero */}
            <section style={hero}>
                <div style={heroGlow}></div>
                <div style={{ position: 'relative', zIndex: 2 }}>
                    <motion.div
                        initial={{ scale: 0.8, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        transition={{ duration: 0.8 }}
                    >
                        <ShieldCheck size={60} color="#8b5cf6" style={{ marginBottom: '2rem' }} />
                    </motion.div>
                    <h1 style={title}>WHITE-GLOVE <span className="text-gradient">SUPPORT</span></h1>
                    <p style={sub}>Dedicated concierges for your technical and lifestyle queries.</p>

                    <div style={searchBox}>
                        <Search size={20} color="rgba(255,255,255,0.5)" />
                        <input type="text" placeholder="How may we assist you today?" style={searchInput} />
                    </div>
                </div>
            </section>

            {/* Contact Grid */}
            <section style={gridSection}>
                {[
                    { icon: <Phone size={30} />, title: "Priority Line", val: "+91 8895930739", sub: "Mon-Sun, 9AM - 9PM IST", color: "#3b82f6" },
                    { icon: <Mail size={30} />, title: "Digital Correspondence", val: "concierge@ka.luxury", sub: "Response within 2 hours", color: "#ec4899" },
                    { icon: <MessageSquare size={30} />, title: "Live Chat", val: "Available on Desktop", sub: "Instant Connection", color: "#10b981" }
                ].map((item, i) => (
                    <motion.div
                        key={i}
                        whileHover={{ y: -10 }}
                        className="glass-effect"
                        style={contactCard}
                    >
                        <div style={{ ...iconBox, color: item.color, borderColor: item.color }}>{item.icon}</div>
                        <h3 style={cardTitle}>{item.title}</h3>
                        <p style={cardVal}>{item.val}</p>
                        <span style={cardSub}>{item.sub}</span>
                    </motion.div>
                ))}
            </section>

            {/* Common Inquiries */}
            <section style={faqPreview}>
                <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
                    <h2 style={{ fontSize: '3rem', fontWeight: 900 }}>COMMON <span className="text-gradient">INQUIRIES</span></h2>
                    <p style={{ opacity: 0.6 }}>Curated solutions for frequent requests.</p>
                </div>

                <div style={faqGrid}>
                    {[
                        { q: "How do I track my furniture delivery?", a: "Use the Manifest Tracking page with your Order ID. Furniture deliveries include live GPS tracking on the day of arrival." },
                        { q: "Is installation included?", a: "Yes, for all major appliances and furniture suites. Our technicians will coordinate a slot post-delivery." },
                        { q: "What is the return window?", a: "7 days for electronics, 14 days for furniture. Items must be in pristine condition with original tags." },
                        { q: "Do you offer international shipping?", a: "Currently, our white-glove service is exclusive to India, with priority lanes in Odisha." },
                        { q: "Can I customize the wood finish?", a: "Select furniture pieces in the 'Living Spaces' collection offer bespoke finish options." },
                        { q: "How do I claim warranty?", a: "Your digital invoice serves as the warranty card. Contact Priority Line for immediate claims." }
                    ].map((item, i) => (
                        <motion.div
                            key={i}
                            whileHover={{ scale: 1.02 }}
                            className="glass-effect"
                            style={faqItem}
                        >
                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1rem' }}>
                                <h4 style={qText}>{item.q}</h4>
                                <CheckCircle2 size={20} color="var(--primary)" style={{ opacity: 0.5 }} />
                            </div>
                            <p style={aText}>{item.a}</p>
                        </motion.div>
                    ))}
                </div>
            </section>
        </div>
    );
};

const hero = { padding: '10rem 8% 6rem', textAlign: 'center', position: 'relative', overflow: 'hidden' };
const heroGlow = { position: 'absolute', top: '-50%', left: '50%', transform: 'translateX(-50%)', width: '80%', height: '80%', background: 'radial-gradient(ellipse at center, rgba(139, 92, 246, 0.15) 0%, transparent 70%)', zIndex: 0 };
const title = { fontSize: '5rem', fontWeight: 950, lineHeight: 1 };
const sub = { fontSize: '1.2rem', color: 'rgba(255,255,255,0.6)', marginTop: '1.5rem', marginBottom: '3rem' };

const searchBox = { display: 'flex', alignItems: 'center', gap: '15px', background: 'rgba(255,255,255,0.05)', padding: '15px 25px', borderRadius: '50px', maxWidth: '600px', margin: '0 auto', border: '1px solid rgba(255,255,255,0.1)' };
const searchInput = { background: 'transparent', border: 'none', fontSize: '1.1rem', color: 'white', width: '100%', outline: 'none' };

const gridSection = { display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem', padding: '0 8% 8rem', maxWidth: '1400px', margin: '0 auto' };
const contactCard = { padding: '3rem', borderRadius: '30px', textAlign: 'center', display: 'flex', flexDirection: 'column', alignItems: 'center' };
const iconBox = { width: '70px', height: '70px', borderRadius: '20px', border: '1px solid', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '2rem', background: 'rgba(255,255,255,0.02)' };
const cardTitle = { fontSize: '1.2rem', fontWeight: 800, marginBottom: '0.5rem' };
const cardVal = { fontSize: '1.5rem', fontWeight: 500, marginBottom: '0.5rem', color: 'rgba(255,255,255,0.9)' };
const cardSub = { fontSize: '0.9rem', opacity: 0.5, letterSpacing: '1px' };

const faqPreview = { padding: '0 8%' };
const faqGrid = { display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))', gap: '2rem' };
const faqItem = { padding: '2.5rem', borderRadius: '24px', cursor: 'pointer', transition: '0.3s' };
const qText = { fontSize: '1.1rem', fontWeight: 700, lineHeight: 1.4 };
const aText = { fontSize: '1rem', color: 'rgba(255,255,255,0.6)', lineHeight: 1.6 };

export default HelpCenter;
