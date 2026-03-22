import { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, ShoppingCart, User, Menu, X, Heart, LogOut, ChevronDown } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import SmartSearchBar from './SmartSearchBar';

const Navbar = () => {
    const [scrolled, setScrolled] = useState(false);
    const [keyword, setKeyword] = useState('');
    const [showCategoriesDropdown, setShowCategoriesDropdown] = useState(false);
    const navigate = useNavigate();
    const { cartCount } = useCart();
    const { user, logout } = useAuth();
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [mobileExpand, setMobileExpand] = useState({ deps: false, life: false });

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 50);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const submitHandler = (e) => {
        e.preventDefault();
        if (keyword.trim()) {
            navigate(`/products?search=${keyword}`);
            setIsMenuOpen(false);
        }
    };

    const toggleMobileSection = (section) => {
        setMobileExpand(prev => ({ ...prev, [section]: !prev[section] }));
    };

    return (
        <>
            <nav style={scrolled ? scrolledNav : transparentNav}>
                {/* Branding */}
                <Link to="/" style={brandGroup}>
                    <div className="logo-container" style={logoBadge}>
                        <div style={logoBackGlow}></div>
                        <img src="/logo.png" alt="KA Logo" style={{ ...logoImgStyle, borderRadius: '50%', objectFit: 'cover', transform: 'scale(1.2)' }} />
                    </div>
                    <div style={textStack} className="nav-desktop">
                        <span style={brandFirstName}>KRISHNA</span>
                        <span style={brandLastName}>AGENCY</span>
                        <span style={brandTagline}>NATIONWIDE LUXURY HUB</span>
                    </div>
                </Link>

                {/* Main Navigation - Desktop */}
                <div style={navMain} className="nav-desktop">
                    <div style={searchStack}>
                        <SmartSearchBar />
                    </div>

                    <div style={middleLinks}>
                        {/* Collections Dropdown */}
                        <div
                            style={{ position: 'relative' }}
                            onMouseEnter={() => setShowCategoriesDropdown(true)}
                            onMouseLeave={() => setShowCategoriesDropdown(false)}
                        >
                            <button style={dropdownTrigger}>
                                COLLECTIONS <ChevronDown size={14} style={{ marginLeft: '5px' }} />
                            </button>

                            <AnimatePresence>
                                {showCategoriesDropdown && (
                                    <motion.div
                                        initial={{ opacity: 0, y: 10 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        exit={{ opacity: 0, y: 10 }}
                                        transition={{ duration: 0.2 }}
                                        style={megaMenu}
                                        className="glass-effect"
                                    >
                                        <div style={megaGrid}>
                                            {/* Column 1: Main Categories */}
                                            <div style={megaCol}>
                                                <h4 style={megaTitle}>DEPARTMENTS</h4>
                                                <Link to="/products?cat=Electronics" style={dropdownItem} onClick={() => setShowCategoriesDropdown(false)}>Electronics</Link>
                                                <Link to="/products?cat=Furniture" style={dropdownItem} onClick={() => setShowCategoriesDropdown(false)}>Furniture</Link>
                                                <Link to="/products?cat=Audio" style={dropdownItem} onClick={() => setShowCategoriesDropdown(false)}>Audio Labs</Link>
                                                <Link to="/products?cat=Cameras" style={dropdownItem} onClick={() => setShowCategoriesDropdown(false)}>Photography</Link>
                                            </div>

                                            {/* Column 2: Lifestyle */}
                                            <div style={megaCol}>
                                                <h4 style={megaTitle}>LIFESTYLE</h4>
                                                <Link to="/products?cat=Gaming" style={dropdownItem} onClick={() => setShowCategoriesDropdown(false)}>Gaming Setup</Link>
                                                <Link to="/products?cat=Smart Home" style={dropdownItem} onClick={() => setShowCategoriesDropdown(false)}>Smart Ecosystem</Link>
                                                <Link to="/products?cat=Kitchen" style={dropdownItem} onClick={() => setShowCategoriesDropdown(false)}>Culinary</Link>
                                                <Link to="/products?cat=Watches" style={dropdownItem} onClick={() => setShowCategoriesDropdown(false)}>Timepieces</Link>
                                            </div>

                                            {/* Column 3: Featured */}
                                            <div style={megaCol}>
                                                <h4 style={megaTitle}>FEATURED</h4>
                                                <Link to="/products?sort=newest" style={dropdownItem} onClick={() => setShowCategoriesDropdown(false)}>New Arrivals</Link>
                                                <Link to="/products?rating=4" style={dropdownItem} onClick={() => setShowCategoriesDropdown(false)}>Best Sellers</Link>
                                                <div style={dropdownDivider}></div>
                                                <Link to="/products" style={{ ...dropdownItem, color: 'var(--primary)', fontWeight: 'bold' }} onClick={() => setShowCategoriesDropdown(false)}>View All Collections &rarr;</Link>
                                            </div>
                                        </div>
                                    </motion.div>
                                )}
                            </AnimatePresence>
                        </div>

                        <Link to="/products?cat=Electronics" style={hubLink}>TECH</Link>
                        <Link to="/products?cat=Furniture" style={hubLink}>LIVING</Link>
                    </div>
                </div>

                {/* Actions */}
                <div style={actionHub}>
                    <div className="nav-desktop" style={{ display: 'flex', gap: '2rem', alignItems: 'center' }}>
                        <Link to="/wishlist" style={iconBtn}><Heart size={20} /></Link>
                        <Link to="/cart" style={cartWrapper}>
                            <ShoppingCart size={22} />
                            {cartCount > 0 && <span style={badge}>{cartCount}</span>}
                        </Link>
                    </div>

                    <div style={divider} className="nav-desktop"></div>

                    {user ? (
                        <div style={userSuite}>
                            {user.isAdmin && <Link to="/admin/dashboard" style={hubLink}>CONSOLE</Link>}
                            <Link to="/profile" style={profileLink}>
                                <div style={userOrb}>{user.name.charAt(0)}</div>
                            </Link>
                            <button onClick={logout} style={exitBtn} className="nav-desktop"><LogOut size={16} /></button>
                        </div>
                    ) : (
                        <Link to="/login" style={loginBtn} className="nav-desktop">
                            <User size={20} />
                            <span style={{ fontSize: '0.7rem', fontWeight: 800, letterSpacing: '1px' }}>ENTRANCE</span>
                        </Link>
                    )}

                    <Link to="/cart" style={{ ...cartWrapper, marginRight: '10px' }} className="mobile-only">
                        <ShoppingCart size={22} />
                        {cartCount > 0 && <span style={badge}>{cartCount}</span>}
                    </Link>

                    <button
                        style={menuToggle}
                        onClick={() => setIsMenuOpen(!isMenuOpen)}
                        className="mobile-only"
                    >
                        {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
                    </button>
                </div>
            </nav >

            {/* Mobile Overlay Menu */}
            <AnimatePresence>
                {isMenuOpen && (
                    <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: '100vh' }}
                        exit={{ opacity: 0, height: 0 }}
                        style={mobileMenuOverlay}
                        className="glass-effect"
                    >
                        <div style={{ marginTop: '20px', paddingBottom: '100px', overflowY: 'auto', height: '100%' }}>
                            <div style={mobileSearch}>
                                <form onSubmit={submitHandler} style={searchForm}>
                                    <Search size={18} />
                                    <input
                                        type="text"
                                        placeholder="Search curation..."
                                        style={unifiedSearchInput}
                                        value={keyword}
                                        onChange={(e) => setKeyword(e.target.value)}
                                    />
                                </form>
                            </div>

                            <div style={mobileLinks}>
                                <div style={mobileSection}>
                                    <button onClick={() => toggleMobileSection('deps')} style={mobileCollapseBtn}>
                                        DEPARTMENTS
                                        <ChevronDown size={16} style={{ transform: mobileExpand.deps ? 'rotate(180deg)' : 'rotate(0)', transition: '0.3s' }} />
                                    </button>
                                    <AnimatePresence>
                                        {mobileExpand.deps && (
                                            <motion.div
                                                initial={{ height: 0, opacity: 0 }}
                                                animate={{ height: 'auto', opacity: 1 }}
                                                exit={{ height: 0, opacity: 0 }}
                                                style={{ overflow: 'hidden', display: 'flex', flexDirection: 'column', gap: '15px', paddingLeft: '1rem' }}
                                            >
                                                <Link to="/products?cat=Electronics" onClick={() => setIsMenuOpen(false)} style={mobileSubLink}>Electronics</Link>
                                                <Link to="/products?cat=Furniture" onClick={() => setIsMenuOpen(false)} style={mobileSubLink}>Furniture</Link>
                                                <Link to="/products?cat=Audio" onClick={() => setIsMenuOpen(false)} style={mobileSubLink}>Audio Labs</Link>
                                                <Link to="/products?cat=Cameras" onClick={() => setIsMenuOpen(false)} style={mobileSubLink}>Photography</Link>
                                            </motion.div>
                                        )}
                                    </AnimatePresence>
                                </div>

                                <div style={mobileSection}>
                                    <button onClick={() => toggleMobileSection('life')} style={mobileCollapseBtn}>
                                        LIFESTYLE
                                        <ChevronDown size={16} style={{ transform: mobileExpand.life ? 'rotate(180deg)' : 'rotate(0)', transition: '0.3s' }} />
                                    </button>
                                    <AnimatePresence>
                                        {mobileExpand.life && (
                                            <motion.div
                                                initial={{ height: 0, opacity: 0 }}
                                                animate={{ height: 'auto', opacity: 1 }}
                                                exit={{ height: 0, opacity: 0 }}
                                                style={{ overflow: 'hidden', display: 'flex', flexDirection: 'column', gap: '15px', paddingLeft: '1rem' }}
                                            >
                                                <Link to="/products?cat=Gaming" onClick={() => setIsMenuOpen(false)} style={mobileSubLink}>Gaming Setup</Link>
                                                <Link to="/products?cat=Smart Home" onClick={() => setIsMenuOpen(false)} style={mobileSubLink}>Smart Ecosystem</Link>
                                                <Link to="/products?cat=Kitchen" onClick={() => setIsMenuOpen(false)} style={mobileSubLink}>Culinary</Link>
                                                <Link to="/products?cat=Watches" onClick={() => setIsMenuOpen(false)} style={mobileSubLink}>Timepieces</Link>
                                            </motion.div>
                                        )}
                                    </AnimatePresence>
                                </div>

                                <Link to="/products?sort=newest" onClick={() => setIsMenuOpen(false)} style={mobileNavLink}>NEW ARRIVALS</Link>
                                <Link to="/products" onClick={() => setIsMenuOpen(false)} style={mobileNavLink}>FULL CATALOG</Link>

                                {!user ? (
                                    <Link to="/login" onClick={() => setIsMenuOpen(false)} style={{ ...mobileNavLink, color: 'var(--primary)' }}>LOGIN / REGISTER</Link>
                                ) : (
                                    <button onClick={() => { logout(); setIsMenuOpen(false); }} style={{ ...mobileNavLink, background: 'none', border: 'none', textAlign: 'left', cursor: 'pointer', color: '#ef4444' }}>LOGOUT</button>
                                )}
                            </div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    );
};

// --- STYLES ---
const transparentNav = {
    position: 'fixed', top: 0, left: 0, width: '100%', height: '100px',
    display: 'flex', alignItems: 'center', justifyContent: 'space-between',
    padding: '0 5%', zIndex: 1000, transition: '0.5s cubic-bezier(0.4, 0, 0.2, 1)',
    background: 'transparent'
};

const scrolledNav = {
    ...transparentNav,
    height: '85px',
    background: 'rgba(5, 5, 5, 0.8)',
    backdropFilter: 'blur(30px)',
    borderBottom: '1px solid rgba(255, 255, 255, 0.05)'
};

const brandGroup = { display: 'flex', alignItems: 'center', gap: '15px', textDecoration: 'none' };
const logoBadge = {
    position: 'relative', width: '70px', height: '70px',
    background: 'rgba(255, 255, 255, 0.03)', borderRadius: '50%',
    display: 'flex', alignItems: 'center', justifyContent: 'center',
    padding: '8px', overflow: 'hidden', border: '1px solid rgba(255,255,255,0.05)'
};
const logoBackGlow = {
    position: 'absolute', width: '100%', height: '100%',
    background: 'radial-gradient(circle, rgba(139, 92, 246, 0.2), transparent 70%)',
    zIndex: 1
};
const logoImgStyle = { width: '100%', height: '100%', objectFit: 'contain', zIndex: 2 };
const textStack = { display: 'flex', flexDirection: 'column', lineHeight: '0.9' };
const brandFirstName = { fontSize: '1.8rem', fontWeight: '900', color: 'white', letterSpacing: '1px' };
const brandLastName = { fontSize: '0.7rem', fontWeight: '800', color: 'var(--primary)', letterSpacing: '6px', marginTop: '4px' };
const brandTagline = { fontSize: '0.5rem', fontWeight: '600', color: 'rgba(255,255,255,0.4)', letterSpacing: '2px', marginTop: '2px' };

const navMain = { display: 'flex', alignItems: 'center', gap: '3rem' };
const searchStack = { width: '300px' };
const searchForm = {
    display: 'flex', alignItems: 'center', gap: '10px',
    background: 'rgba(255, 255, 255, 0.03)', padding: '10px 18px',
    borderRadius: '100px', border: '1px solid var(--border)'
};
const unifiedSearchInput = {
    background: 'none', border: 'none', outline: 'none', color: 'white',
    fontSize: '0.8rem', fontWeight: 600, width: '100%'
};

const middleLinks = { display: 'flex', gap: '2.5rem' };
const hubLink = {
    textDecoration: 'none', color: 'white', fontSize: '0.75rem', fontWeight: 800,
    letterSpacing: '2px', opacity: 0.6, transition: '0.3s'
};

const actionHub = { display: 'flex', alignItems: 'center', gap: '2rem' };
const iconBtn = { color: 'white', opacity: 0.7, transition: '0.3s' };
const cartWrapper = { position: 'relative', color: 'white', textDecoration: 'none' };
const badge = {
    position: 'absolute', top: '-8px', right: '-10px',
    background: 'var(--primary)', color: 'white', fontSize: '10px',
    width: '18px', height: '18px', borderRadius: '50%',
    display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 'bold'
};

const divider = { width: '1px', height: '25px', background: 'var(--border)' };
const userSuite = { display: 'flex', alignItems: 'center', gap: '1rem' };
const userOrb = {
    width: '40px', height: '40px', borderRadius: '50%',
    background: 'var(--grad-main)', display: 'flex', alignItems: 'center', justifyContent: 'center',
    fontWeight: 'bold', fontSize: '1.1rem', color: 'white'
};
const exitBtn = { background: 'none', border: 'none', color: 'white', opacity: 0.4, cursor: 'pointer' };
const loginBtn = { display: 'flex', alignItems: 'center', gap: '10px', textDecoration: 'none', color: 'white' };
const profileLink = { textDecoration: 'none' };

const menuToggle = {
    background: 'none', border: 'none', color: 'white',
    cursor: 'pointer', padding: '10px', display: 'none'
};

const mobileMenuOverlay = {
    position: 'fixed', top: '85px', left: 0, width: '100%',
    padding: '2rem 5%', zIndex: 999, display: 'flex', flexDirection: 'column', gap: '2rem'
};
const mobileSearch = { width: '100%' };
const mobileLinks = { display: 'flex', flexDirection: 'column', gap: '1.5rem' };
const mobileNavLink = {
    color: 'white', textDecoration: 'none', fontSize: '1.2rem',
    fontWeight: 900, letterSpacing: '4px'
};

const mobileSection = { display: 'flex', flexDirection: 'column' };

const mobileCollapseBtn = {
    background: 'none', border: 'none', color: 'white', fontSize: '1.2rem',
    fontWeight: 900, letterSpacing: '4px', textAlign: 'left',
    display: 'flex', alignItems: 'center', justifyContent: 'space-between',
    width: '100%', cursor: 'pointer'
};

const mobileSubLink = {
    textDecoration: 'none', color: 'rgba(255,255,255,0.7)', fontSize: '1rem',
    fontWeight: 600, padding: '5px 0'
};

// Dropdown Styles
const dropdownTrigger = {
    background: 'none', border: 'none', color: 'white',
    fontSize: '0.75rem', fontWeight: 800, letterSpacing: '2px',
    opacity: 0.6, transition: '0.3s', cursor: 'pointer',
    display: 'flex', alignItems: 'center'
};

const dropdownMenu = {
    position: 'absolute', top: '100%', left: '0', marginTop: '1rem',
    minWidth: '220px', padding: '1rem 0', borderRadius: '16px',
    background: 'rgba(15, 23, 42, 0.95)', backdropFilter: 'blur(20px)',
    border: '1px solid rgba(255, 255, 255, 0.1)',
    boxShadow: '0 20px 40px rgba(0, 0, 0, 0.5)',
    zIndex: 1000
};

const dropdownItem = {
    display: 'block', padding: '0.75rem 1.5rem', color: 'white',
    textDecoration: 'none', fontSize: '0.85rem', fontWeight: 600,
    transition: '0.2s', opacity: 0.8
};

const dropdownDivider = {
    height: '1px', background: 'rgba(255, 255, 255, 0.1)',
    margin: '0.5rem 0'
};

/* Mega Menu Styles */
const megaMenu = {
    position: 'absolute', top: '100%', left: '-50px', marginTop: '1rem',
    width: '600px', padding: '2rem', borderRadius: '24px',
    background: 'rgba(15, 23, 42, 0.98)', backdropFilter: 'blur(30px)',
    border: '1px solid rgba(255, 255, 255, 0.1)',
    boxShadow: '0 30px 60px rgba(0, 0, 0, 0.6)',
    zIndex: 1000
};

const megaGrid = {
    display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '2rem'
};

const megaCol = {
    display: 'flex', flexDirection: 'column', gap: '0.5rem'
};

const megaTitle = {
    fontSize: '0.7rem', fontWeight: 900, color: 'rgba(255,255,255,0.4)',
    letterSpacing: '2px', marginBottom: '0.5rem', borderBottom: '1px solid rgba(255,255,255,0.1)',
    paddingBottom: '5px'
};

// @media logic is now in index.css for menuToggle display
export default Navbar;

