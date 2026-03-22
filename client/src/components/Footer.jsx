import { Link } from 'react-router-dom';
import { useState } from 'react';
import {
    Facebook, Twitter, Instagram, Youtube,
    Mail, Phone, MapPin, Globe,
    ShieldCheck, ArrowUpRight, Sparkles
} from 'lucide-react';

const Footer = () => {
    const [email, setEmail] = useState('');

    const handleSubscribe = () => {
        if (email) {
            alert(`Thank you! ${email} has been added to our exclusive acquisition list.`);
            setEmail('');
        }
    };

    return (
        <footer style={footerContainer}>
            <div style={auroraBg}></div>

            <div style={megaGrid}>
                {/* 1. Brand Integrity Column */}
                <div style={brandCol}>
                    <Link to="/" style={brandLead}>
                        <div className="logo-container" style={footerLogo}>
                            <img src="/logo.png" alt="Krishna Agency" style={{ width: '100%', height: '100%', borderRadius: '50%', objectFit: 'cover', transform: 'scale(1.2)' }} />
                        </div>
                        <div style={brandTextStack}>
                            <span style={fName}>KRISHNA</span>
                            <span style={lName}>AGENCY</span>
                        </div>
                    </Link>
                    <p style={brandHeritage}>
                        The pinnacle of Balasore's luxury ecosystem. We bridge the gap between world-class technology and artisanal craftsmanship since 2010.
                    </p>
                    <div style={socialMatrix}>
                        <a href="#" style={socialOrb}><Facebook size={18} /></a>
                        <a href="#" style={socialOrb}><Twitter size={18} /></a>
                        <a href="#" style={socialOrb}><Instagram size={18} /></a>
                        <a href="#" style={socialOrb}><Youtube size={18} /></a>
                    </div>
                </div>

                {/* 2. Precision Navigation Matrix */}
                <div style={navMatrix}>
                    <div style={linkCluster}>
                        <h4 style={clusterHead}>ECOSYSTEM</h4>
                        <Link to="/tech-series" style={navLink}>TECH SERIES <ArrowUpRight size={10} /></Link>
                        <Link to="/living-spaces" style={navLink}>LIVING SPACES <ArrowUpRight size={10} /></Link>
                        <Link to="/legacy" style={navLink}>BRAND JOURNEY</Link>
                        <Link to="/about" style={navLink}>OUR PHILOSOPHY</Link>
                        <Link to="/contact" style={navLink}>EXPERIENCE HUB</Link>
                    </div>
                    <div style={linkCluster}>
                        <h4 style={clusterHead}>CURATIONS</h4>
                        <Link to="/products?cat=Smart%20Home" style={navLink}>SMART HOME</Link>
                        <Link to="/products?cat=Furniture" style={navLink}>DESIGNER SUITES</Link>
                        <Link to="/products" style={navLink}>KA SIGNATURE</Link>
                        <Link to="/membership" style={navLink}>INNER CIRCLE</Link>
                        <Link to="/gift-cards" style={navLink}>DIGITAL GIFTING</Link>
                        <Link to="/products?cat=Audio" style={navLink}>AUDIO LABS</Link>
                        <Link to="/products?cat=Office" style={navLink}>OFFICE ELITE</Link>
                    </div>
                    <div style={linkCluster}>
                        <h4 style={clusterHead}>CLIENT CARE</h4>
                        <Link to="/help" style={navLink}>WHITE-GLOVE SUPPORT</Link>
                        <Link to="/shipping" style={navLink}>LOGISTICS MANIFESTO</Link>
                        <Link to="/shipping" style={navLink}>MANIFEST TRACKING</Link>
                        <Link to="/faq" style={navLink}>ACQUISITION FAQ</Link>
                        <Link to="/privacy" style={navLink}>DATA GOVERNANCE</Link>
                    </div>
                </div>

                {/* 3. Global Reach & Insight */}
                <div style={insightCol}>
                    <h4 style={clusterHead}>THE BOUTIQUE</h4>
                    <div style={addressBlock}>
                        <MapPin size={18} color="var(--primary)" />
                        <p>Gopalpur, Balasore<br />Odisha, India 756044</p>
                    </div>
                    <div style={contactBlock}>
                        <div style={conItem}><Phone size={14} /> +91 8895930739</div>
                        <div style={conItem}><Mail size={14} /> concierge@ka.luxury</div>
                    </div>

                    <div style={newsletterBox}>
                        <p style={newsTitle}>INSIDER CHANNEL</p>
                        <div style={subGroup}>
                            <input
                                type="email"
                                placeholder="Acquisition Alerts..."
                                style={subInput}
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                            />
                            <button style={subBtn} onClick={handleSubscribe}><Sparkles size={14} /></button>
                        </div>
                    </div>
                </div>
            </div>

            {/* 4. Legal & Certification */}
            <div style={lowerBar}>
                <div style={legalGroup}>
                    <p style={copyText}>&copy; {new Date().getFullYear()} KRISHNA AGENCY AND FURNITURE PVT LTD.</p>
                    <div style={techStack}>
                        <div style={techItem}><ShieldCheck size={12} /> VERIFIED PARTNER</div>
                        <div style={techItem}><Globe size={12} /> NATIONWIDE REACH</div>
                    </div>
                </div>
                <div style={footerBottomLinks}>
                    <Link to="/terms" style={botLink}>TERMS OF ACQUISITION</Link>
                    <Link to="/privacy" style={botLink}>PRIVACY PROTOCOL</Link>
                    <Link to="/cookies" style={botLink}>DIGITAL FOOTPRINT</Link>
                </div>
            </div>
        </footer>
    );
};


// --- STYLES ---
const footerContainer = {
    padding: '10rem 8% 5rem', background: '#050505',
    borderTop: '1px solid var(--border)', position: 'relative', overflow: 'hidden'
};

const auroraBg = {
    position: 'absolute', top: '-300px', left: '50%', width: '100%', height: '600px',
    background: 'radial-gradient(ellipse at center, rgba(139, 92, 246, 0.05) 0%, transparent 70%)',
    transform: 'translateX(-50%)', zIndex: 0
};

const megaGrid = {
    position: 'relative', display: 'grid', gridTemplateColumns: '1fr 1.5fr 1fr',
    gap: '6rem', zIndex: 1
};

const brandCol = { display: 'flex', flexDirection: 'column', gap: '2rem' };
const brandLead = { display: 'flex', alignItems: 'center', gap: '15px', textDecoration: 'none' };
const footerLogo = { height: '80px', width: '80px', borderRadius: '50%', border: '1px solid rgba(255,255,255,0.1)' };
const brandTextStack = { display: 'flex', flexDirection: 'column', lineHeight: '1' };
const fName = { fontSize: '1.8rem', fontWeight: 900, color: 'white', letterSpacing: '1px' };
const lName = { fontSize: '0.7rem', fontWeight: 800, color: 'var(--primary)', letterSpacing: '6px', marginTop: '2px' };

const brandHeritage = { fontSize: '0.95rem', lineHeight: '1.8', color: 'rgba(255,255,255,0.5)', maxWidth: '350px' };

const socialMatrix = { display: 'flex', gap: '1rem' };
const socialOrb = {
    width: '45px', height: '45px', borderRadius: '12px',
    background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.05)',
    display: 'flex', alignItems: 'center', justifyContent: 'center',
    color: 'white', transition: 'all 0.3s', textDecoration: 'none'
};

const navMatrix = { display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '3rem' };
const linkCluster = { display: 'flex', flexDirection: 'column', gap: '1rem' };
const clusterHead = { fontSize: '0.75rem', fontWeight: 900, letterSpacing: '3px', color: 'white', marginBottom: '1rem' };
const navLink = { fontSize: '0.85rem', color: 'rgba(255,255,255,0.5)', textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '5px' };

const insightCol = { display: 'flex', flexDirection: 'column', gap: '2.5rem' };
const addressBlock = { display: 'flex', gap: '15px', fontSize: '0.95rem', color: 'rgba(255,255,255,0.7)' };
const contactBlock = { display: 'flex', flexDirection: 'column', gap: '10px' };
const conItem = { fontSize: '0.85rem', color: 'rgba(255,255,255,0.5)', display: 'flex', alignItems: 'center', gap: '10px' };

const newsletterBox = { background: 'rgba(255,255,255,0.02)', padding: '1.5rem', borderRadius: '20px', border: '1px solid rgba(255,255,255,0.05)' };
const newsTitle = { fontSize: '0.65rem', fontWeight: 900, letterSpacing: '2px', marginBottom: '1rem' };
const subGroup = { display: 'flex', gap: '8px' };
const subInput = { flex: 1, background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '10px', padding: '10px 15px', color: 'white', fontSize: '0.8rem', outline: 'none' };
const subBtn = { padding: '10px 20px', borderRadius: '10px', background: 'var(--primary)', color: 'white', border: 'none', cursor: 'pointer' };

const lowerBar = { marginTop: '8rem', paddingTop: '3rem', borderTop: '1px solid rgba(255,255,255,0.05)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' };
const legalGroup = { display: 'flex', flexDirection: 'column', gap: '10px' };
const copyText = { fontSize: '0.75rem', color: 'rgba(255,255,255,0.3)' };
const techStack = { display: 'flex', gap: '2rem' };
const techItem = { fontSize: '0.6rem', fontWeight: 800, color: 'rgba(255,255,255,0.2)', display: 'flex', alignItems: 'center', gap: '6px' };
const footerBottomLinks = { display: 'flex', gap: '2rem' };
const botLink = { fontSize: '0.7rem', color: 'rgba(255,255,255,0.3)', textDecoration: 'none', fontWeight: 700 };

export default Footer;
