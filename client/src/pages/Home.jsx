import { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Sparkles, ArrowRight, ShieldCheck, Zap, Globe, Award, PlayCircle, Quote, Star, ShoppingBag, ChevronLeft, ChevronRight, Gamepad2, Cpu, Wifi } from 'lucide-react';
import axios from 'axios';
import Navbar from '../components/Navbar';
import BannerSlider from '../components/BannerSlider';
import { useAuth } from '../context/AuthContext';

const Home = () => {
    const { user } = useAuth();
    const navigate = useNavigate();
    const [products, setProducts] = useState([]);
    const [currentIndex, setCurrentIndex] = useState(0);
    const [loading, setLoading] = useState(true);
    const [recentlyViewed, setRecentlyViewed] = useState([]);

    console.log("Home Component Loaded - Fixed Version 2.0");

    const { scrollY } = useScroll();
    const yHero = useTransform(scrollY, [0, 500], [0, 200]);

    // Countdown & Deal Rotation Logic
    const [dealIndex, setDealIndex] = useState(() => parseInt(localStorage.getItem('ka_deal_index') || '0'));
    const [timeLeft, setTimeLeft] = useState(() => {
        const saved = localStorage.getItem('ka_deal_timer');
        return saved ? parseInt(saved) : 43200; // Default 12 hours
    });

    useEffect(() => {
        const timer = setInterval(() => {
            setTimeLeft(prev => {
                const newTime = prev - 1;

                // Rotation Logic
                if (newTime < 0) {
                    const nextIndex = dealIndex + 1;
                    setDealIndex(nextIndex);
                    localStorage.setItem('ka_deal_index', nextIndex.toString());
                    localStorage.setItem('ka_deal_timer', '43200'); // Reset to 12h
                    return 43200;
                }

                // Persist time occasionally (or every tick)
                if (newTime % 5 === 0) localStorage.setItem('ka_deal_timer', newTime.toString());
                return newTime;
            });
        }, 1000);
        return () => clearInterval(timer);
    }, [dealIndex]);

    const formatTime = (seconds) => {
        const h = Math.floor(seconds / 3600);
        const m = Math.floor((seconds % 3600) / 60);
        const s = seconds % 60;
        return { h, m, s };
    };

    const { h, m, s } = formatTime(timeLeft);

    const handleNewsletter = async () => {
        if (!user) {
            navigate('/login');
            return;
        }
        try {
            await axios.put('/api/users/profile', { promotionalOptIn: true }, {
                headers: { Authorization: `Bearer ${user.token}` }
            });
            alert('Welcome to The Inner Circle.');
        } catch (e) {
            console.error(e);
            alert('Could not join.');
        }
    };

    const fetchContent = async () => {
        try {
            setLoading(true);
            const { data } = await axios.get('/api/products?limit=200');
            setProducts(data.products || []);

            if (user && user.token) {
                try {
                    const recentRes = await axios.get('/api/products/recently-viewed', {
                        headers: { Authorization: `Bearer ${user.token}` }
                    });
                    setRecentlyViewed(recentRes.data || []);
                } catch (e) {
                    console.log('Could not fetch recent history', e);
                }
            }

            setLoading(false);
        } catch (err) {
            console.error('Content Retrieval Error:', err);
            setProducts([]);
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchContent();
        // eslint-disable-next-line
    }, [user]);

    if (loading) {
        return (
            <div style={{ minHeight: '100vh', background: 'transparent', display: 'flex', alignItems: 'center', justifyContent: 'center', flexDirection: 'column' }}>
                <div style={{ width: '50px', height: '50px', border: '3px solid rgba(255,255,255,0.1)', borderTop: '3px solid var(--primary)', borderRadius: '50%', animation: 'spin 1s linear infinite' }}></div>
                <p style={{ marginTop: '1rem', color: 'var(--text-muted)', letterSpacing: '2px' }}>CURATING LUXURY...</p>
            </div>
        );
    }

    if (!loading && products.length === 0) {
        return (
            <div style={{ minHeight: '100vh', background: 'transparent', display: 'flex', alignItems: 'center', justifyContent: 'center', flexDirection: 'column', padding: '2rem', textAlign: 'center' }}>
                <h2 style={{ fontSize: '2rem', fontWeight: 900, marginBottom: '1rem' }}>Server Syncing...</h2>
                <p style={{ color: 'var(--text-muted)', marginBottom: '2rem' }}>Our curators are arranging the new collections. Please verify the backend is active.</p>
                <button onClick={fetchContent} style={heroOutlineBtn}>RETRY CONNECTION</button>
            </div>
        );
    }

    const featured = products.filter(p => p.rating >= 4.5).slice(0, 8);
    const gaming = products.filter(p => p.category === 'Gaming').slice(0, 4);
    const smartHome = products.filter(p => p.category === 'Smart Home').slice(0, 4);
    const audio = products.filter(p => p.category === 'Audio').slice(0, 4);
    const cameras = products.filter(p => p.category === 'Cameras').slice(0, 4);
    const watches = products.filter(p => p.category === 'Watches').slice(0, 4);
    const furniture = products.filter(p => p.category === 'Furniture').slice(0, 4);
    const kitchen = products.filter(p => ['Kitchen', 'Appliances'].includes(p.category)).slice(0, 4);
    const newArrivals = products.slice(0, 8);

    const nextSlide = () => setCurrentIndex((prev) => (prev + 1) % (featured.length - 2));
    const prevSlide = () => setCurrentIndex((prev) => (prev - 1 + (featured.length - 2)) % (featured.length - 2));

    const fadeInUp = {
        hidden: { opacity: 0, y: 40 },
        visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } }
    };

    const staggerContainer = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: { staggerChildren: 0.1 }
        }
    };



    // Deal Product - ROTATING LOGIC
    const potentialDeals = products.filter(p => p.mrp > p.price);
    const dealProduct = potentialDeals.length > 0
        ? potentialDeals[dealIndex % potentialDeals.length]
        : null;

    return (
        <div style={{ background: 'transparent', color: 'white', minHeight: '100vh', fontFamily: 'Inter, sans-serif' }}>
            <Navbar />

            {/* Promotional Banner Slider */}
            <BannerSlider />

            <div style={{ paddingBottom: '10rem', overflowX: 'hidden' }}>

                {/* 1. Cinematic Hero Section */}
                <section style={heroSection} className="mobile-stack">
                    <div style={heroOverlay}></div>

                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 1 }}
                        style={{ flex: 1.2, position: 'relative', zIndex: 2 }}
                    >
                        <div style={badgeWrapper}>
                            <div className="glow-point"></div>
                            <span style={heroBadgeText}>NATIONWIDE LUXURY HUB</span>
                        </div>
                        <h1 style={heroMainTitle}>
                            BEYOND <br />
                            <span className="text-gradient">ORDINARY</span> <br />
                            LIVING.
                        </h1>
                        <p style={heroSubText}>
                            Odisha's premier gateway to world-class electronics and artisanal furniture. Where futuristic tech meets timeless craftsmanship.
                        </p>
                        <div style={{ display: 'flex', gap: '2rem', marginTop: '4rem', flexWrap: 'wrap' }}>
                            <button className="btn-primary" onClick={() => navigate('/products')}>
                                EXPLORE CURATION <ArrowRight size={20} />
                            </button>
                            <button style={heroOutlineBtn} onClick={() => navigate('/about')}>OUR HERITAGE</button>
                        </div>
                    </motion.div>

                    <motion.div
                        style={{ ...heroGraphicsWrapper, y: yHero }}
                        className="nav-desktop"
                    >
                        <img src="https://images.unsplash.com/photo-1550745165-9bc0b252726f?q=80&w=2070&auto=format&fit=crop" alt="Luxury Tech" style={heroMainImg} />
                        <motion.div
                            initial={{ y: 20, opacity: 0 }}
                            animate={{ y: 0, opacity: 1 }}
                            transition={{ delay: 0.5 }}
                            className="glass-effect"
                            style={heroFloatingCard}
                        >
                            <div style={orbSmall}></div>
                            <div>
                                <h4 style={{ fontSize: '0.8rem', opacity: 0.6 }}>NEXT-GEN TECH</h4>
                                <p style={{ fontWeight: 800 }}>2024 SERIES AVAILABLE</p>
                            </div>
                        </motion.div>
                    </motion.div>
                </section>

                {/* 2. Brand Marquee */}
                <section style={brandMarquee}>
                    <div style={tickerContent}>
                        {[1, 2].map(j => (
                            <div key={j} style={{ display: 'inline-flex' }}>
                                {['APPLE', 'SAMSUNG', 'DELL', 'HP', 'SONY', 'BOOSE', 'HERMAN MILLER', 'IKEA PREMIUM'].map((b, i) => (
                                    <span key={i} style={marqueeBrand}>{b}</span>
                                ))}
                            </div>
                        ))}
                    </div>
                </section>

                {/* Deal of The Day Section */}
                {dealProduct && (
                    <section style={{ padding: '4rem 8%' }}>
                        <div className="glass-effect mobile-stack" style={dealContainer}>
                            <div style={dealContent}>
                                <div style={{ display: 'flex', gap: '10px', alignItems: 'center', color: '#ef4444', fontWeight: 900, letterSpacing: '2px' }}>
                                    <motion.div
                                        animate={{ opacity: [1, 0.5, 1] }}
                                        transition={{ repeat: Infinity, duration: 1.5 }}
                                    >
                                        <Zap size={24} fill="#ef4444" />
                                    </motion.div>
                                    <span>FLASH DEAL ENDS IN...</span>
                                </div>
                                <h2 style={{ fontSize: '3rem', fontWeight: 900, lineHeight: 1.1, margin: '1rem 0' }}>
                                    {dealProduct.name}
                                </h2>
                                <div style={{ display: 'flex', gap: '20px', alignItems: 'baseline' }}>
                                    <span style={{ fontSize: '2.5rem', fontWeight: 900, color: 'var(--primary)' }}>
                                        ₹{dealProduct.price.toLocaleString()}
                                    </span>
                                    <span style={{ textDecoration: 'line-through', opacity: 0.5, fontSize: '1.2rem' }}>
                                        ₹{dealProduct.mrp?.toLocaleString()}
                                    </span>
                                </div>
                                <p style={{ margin: '1.5rem 0', opacity: 0.8, lineHeight: 1.6 }}>
                                    Limited time offer on this exclusive item. Grab it before the timer runs out.
                                </p>
                                <div style={timerBox}>
                                    <div style={timeUnit}><span style={timeNum}>{h.toString().padStart(2, '0')}</span><br />HRS</div>
                                    <span style={timeSeparator}>:</span>
                                    <div style={timeUnit}><span style={timeNum}>{m.toString().padStart(2, '0')}</span><br />MINS</div>
                                    <span style={timeSeparator}>:</span>
                                    <div style={timeUnit}><span style={{ ...timeNum, color: '#ef4444' }}>{s.toString().padStart(2, '0')}</span><br />SECS</div>
                                </div>
                                <button
                                    className="btn-primary"
                                    onClick={() => dealProduct && navigate(`/product/${dealProduct._id}`)}
                                    style={{ marginTop: '2rem' }}
                                >
                                    CLAIM OFFER <ArrowRight size={18} />
                                </button>
                            </div>
                            <div style={dealImageWrapper}>
                                <img
                                    src={dealProduct.image}
                                    alt="Deal"
                                    style={dealImg}
                                />
                                <div style={discountBadge}>
                                    -{Math.round(((dealProduct.mrp - dealProduct.price) / dealProduct.mrp) * 100)}%
                                </div>
                            </div>
                        </div>
                    </section>
                )}

                {/* 3. Elite Featured Carousel */}
                <section style={{ padding: '8rem 0' }}>
                    <div style={{ ...sectionHeadingCenter, padding: '0 8%', marginBottom: '4rem' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end' }}>
                            <div>
                                <span style={{ color: 'var(--primary)', fontWeight: 900, fontSize: '0.8rem', letterSpacing: '4px' }}>DIVINE CURATION</span>
                                <h2 style={{ fontSize: '3.5rem', fontWeight: 900, marginTop: '1rem' }}>Elite Manifests</h2>
                            </div>
                            <div style={{ display: 'flex', gap: '1rem' }}>
                                <button onClick={prevSlide} style={navOrb}><ChevronLeft size={20} /></button>
                                <button onClick={nextSlide} style={navOrb}><ChevronRight size={20} /></button>
                            </div>
                        </div>
                    </div>

                    <div style={carouselTrack}>
                        <motion.div
                            style={{ display: 'flex', gap: '2rem', padding: '0 8%' }}
                            animate={{ x: `-${currentIndex * 33.33}%` }}
                            transition={{ type: 'spring', stiffness: 100, damping: 20 }}
                        >
                            {featured.map((p, i) => (
                                <ProductCard key={i} product={p} navigate={navigate} />
                            ))}
                        </motion.div>
                    </div>
                </section>


                {/* 4. The Living Art (Furniture) */}
                {furniture.length > 0 && (
                    <section style={{ padding: '8rem 8%', background: 'var(--grad-wood)' }}>
                        <div style={sectionHeadingCenter}>
                            <span style={{ ...heroBadgeText, color: '#d97706' }}>CRAFTSMANSHIP</span>
                            <h2 style={{ fontSize: '3.5rem', fontWeight: 900 }}>The Living Art</h2>
                            <p style={{ color: 'var(--text-muted)', fontSize: '1.2rem', marginTop: '1rem' }}>Hand-carved aesthetics for the modern estate.</p>
                        </div>
                        <motion.div
                            variants={staggerContainer}
                            initial="hidden"
                            whileInView="visible"
                            viewport={{ once: true }}
                            style={grid4}
                            className="mobile-grid-1"
                        >
                            {furniture.map(p => (
                                <motion.div key={p._id} variants={fadeInUp}>
                                    <ProductCard product={p} navigate={navigate} theme="wood" />
                                </motion.div>
                            ))}
                        </motion.div>
                    </section>
                )}


                {/* 5. Gaming Sanctuary */}
                <section style={{ padding: '8rem 8%', background: 'var(--grad-gaming)' }}>
                    <div style={sectionHeadingCenter}>
                        <Gamepad2 size={40} color="#ef4444" style={{ marginBottom: '1rem', opacity: 0.8 }} />
                        <h2 style={{ fontSize: '3.5rem', fontWeight: 900 }}>Gaming Sanctuary</h2>
                        <p style={{ color: 'var(--text-muted)', fontSize: '1.2rem', marginTop: '1rem' }}>High-performance gear for digital athletes.</p>
                    </div>
                    <motion.div
                        variants={staggerContainer}
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true }}
                        style={grid4}
                        className="mobile-grid-1"
                    >
                        {gaming.map(p => (
                            <motion.div key={p._id} variants={fadeInUp}>
                                <ProductCard product={p} navigate={navigate} theme="gaming" />
                            </motion.div>
                        ))}
                    </motion.div>
                </section>

                {/* 6. Sonic Architecture (Audio) */}
                {audio.length > 0 && (
                    <section style={{ padding: '8rem 8%' }}>
                        <div style={{ display: 'flex', flexDirection: 'row-reverse', justifyContent: 'space-between', alignItems: 'center', marginBottom: '4rem' }} className="mobile-stack">
                            <div style={{ textAlign: 'right' }}>
                                <h2 style={{ fontSize: '3.5rem', fontWeight: 900 }}>Sonic Architecture</h2>
                                <p style={{ color: 'var(--text-muted)', fontSize: '1.2rem', marginTop: '1rem' }}>Audiophile-grade engineering.</p>
                            </div>
                            <button style={heroOutlineBtn} onClick={() => navigate('/products?cat=Audio')}>EXPERIENCE SOUND</button>
                        </div>
                        <motion.div
                            variants={staggerContainer}
                            initial="hidden"
                            whileInView="visible"
                            viewport={{ once: true }}
                            style={grid4}
                            className="mobile-grid-1"
                        >
                            {audio.map(p => (
                                <motion.div key={p._id} variants={fadeInUp}>
                                    <ProductCard product={p} navigate={navigate} theme="gold" />
                                </motion.div>
                            ))}
                        </motion.div>
                    </section>
                )}

                {/* 7. Culinary Precision (Kitchen) */}
                <section style={{ padding: '8rem 8%', background: 'var(--grad-metal)' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '4rem' }} className="mobile-stack">
                        <div>
                            <span style={{ ...heroBadgeText, color: '#94a3b8' }}>CULINARY</span>
                            <h2 style={{ fontSize: '3.5rem', fontWeight: 900 }}>Culinary Precision</h2>
                            <p style={{ color: 'var(--text-muted)', fontSize: '1.2rem', marginTop: '1rem' }}>Professional-grade appliances for the chef.</p>
                        </div>
                        <button style={heroOutlineBtn} onClick={() => navigate('/products?cat=Kitchen')}>VIEW COLLECTION</button>
                    </div>
                    <motion.div
                        variants={staggerContainer}
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true }}
                        style={grid4}
                        className="mobile-grid-1"
                    >
                        {kitchen.map(p => (
                            <motion.div key={p._id} variants={fadeInUp}>
                                <ProductCard product={p} navigate={navigate} theme="metal" />
                            </motion.div>
                        ))}
                    </motion.div>
                </section>

                {/* 8. Smart Ecology */}
                <section style={{ padding: '8rem 8%', background: 'var(--grad-eco)' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '4rem' }} className="mobile-stack">
                        <div>
                            <Wifi size={40} color="#10b981" style={{ marginBottom: '1rem', opacity: 0.8 }} />
                            <h2 style={{ fontSize: '3.5rem', fontWeight: 900 }}>Smart Ecosystem</h2>
                        </div>
                        <button style={heroOutlineBtn} onClick={() => navigate('/products?cat=Smart Home')}>VIEW FULL ECOLOGY</button>
                    </div>
                    <motion.div
                        variants={staggerContainer}
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true }}
                        style={grid4}
                        className="mobile-grid-1"
                    >
                        {smartHome.map(p => (
                            <motion.div key={p._id} variants={fadeInUp}>
                                <ProductCard product={p} navigate={navigate} theme="eco" />
                            </motion.div>
                        ))}
                    </motion.div>
                </section>

                {/* 9. Capture the Infinite (Cameras) */}
                {cameras.length > 0 && (
                    <section style={{ padding: '8rem 8%' }}>
                        <div style={sectionHeadingCenter}>
                            <h2 style={sectionTitleLarge}>Capture the Infinite</h2>
                            <p style={{ color: 'var(--text-muted)', fontSize: '1.2rem', marginTop: '1rem' }}>Optical precision for the visionaries.</p>
                        </div>
                        <motion.div
                            variants={staggerContainer}
                            initial="hidden"
                            whileInView="visible"
                            viewport={{ once: true }}
                            style={grid4}
                            className="mobile-grid-1"
                        >
                            {cameras.map(p => (
                                <motion.div key={p._id} variants={fadeInUp}>
                                    <ProductCard product={p} navigate={navigate} />
                                </motion.div>
                            ))}
                        </motion.div>
                    </section>
                )}

                {/* 10. Temporal Artistry (Watches) */}
                {watches.length > 0 && (
                    <section style={{ padding: '8rem 8%', background: 'var(--grad-gold)' }}>
                        <div style={{ ...sectionHeadingCenter, marginBottom: '2rem' }}>
                            <span style={heroBadgeText}>CHRONOGRAPHS</span>
                            <h2 style={{ fontSize: '3rem', fontWeight: 900, marginTop: '1rem' }}>Temporal Artistry</h2>
                        </div>
                        <motion.div
                            variants={staggerContainer}
                            initial="hidden"
                            whileInView="visible"
                            viewport={{ once: true }}
                            style={grid4}
                            className="mobile-grid-1"
                        >
                            {watches.map(p => (
                                <motion.div key={p._id} variants={fadeInUp}>
                                    <ProductCard product={p} navigate={navigate} theme="gold" />
                                </motion.div>
                            ))}
                        </motion.div>
                    </section>
                )}

                {/* 11. Design Journal (MOCK BLOG) */}
                <section style={{ padding: '10rem 8%' }}>
                    <div style={sectionHeadingCenter}>
                        <h2 style={sectionTitleLarge}>The Design Journal</h2>
                        <p style={{ color: 'var(--text-muted)', fontSize: '1.2rem', marginTop: '1rem' }}>Stories of innovation, heritage, and the future of living.</p>
                    </div>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '3rem' }} className="mobile-grid-1">
                        {[
                            { title: "The Renaissance of Odisha Teak", date: "JAN 24, 2026", img: "https://images.unsplash.com/photo-1540932296774-3ed6d1cb80b0?q=80&w=2070&auto=format&fit=crop" },
                            { title: "Smart Homes: A Symphony of Silence", date: "JAN 18, 2026", img: "https://images.unsplash.com/photo-1558002038-1091a1661118?q=80&w=2070&auto=format&fit=crop" },
                            { title: "Analog Photography in a Digital Age", date: "DEC 30, 2025", img: "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?q=80&w=1638&auto=format&fit=crop" }
                        ].map((blog, i) => (
                            <motion.div key={i} whileHover={{ y: -10 }} style={{ cursor: 'pointer' }}>
                                <div style={{ height: '300px', borderRadius: '30px', overflow: 'hidden', marginBottom: '1.5rem' }}>
                                    <img src={blog.img} style={{ width: '100%', height: '100%', objectFit: 'cover', transition: '0.5s' }} alt="Blog" />
                                </div>
                                <span style={{ fontSize: '0.8rem', opacity: 0.6, letterSpacing: '2px', fontWeight: 800 }}>{blog.date}</span>
                                <h3 style={{ fontSize: '1.5rem', fontWeight: 900, marginTop: '0.5rem', lineHeight: '1.4' }}>{blog.title}</h3>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '5px', marginTop: '1rem', color: 'var(--primary)', fontWeight: 800 }}>
                                    READ STORY <ArrowRight size={14} />
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </section>

                {/* 12. Testimonials: Client Voices */}
                <section style={{ padding: '10rem 8%' }}>
                    <div style={sectionHeadingCenter}>
                        <Quote size={40} color="var(--primary)" style={{ opacity: 0.5, marginBottom: '2rem' }} />
                        <h2 style={sectionTitleLarge}>Patrons of Excellence</h2>
                    </div>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '3rem' }} className="mobile-grid-1">
                        {[
                            { text: "Krishna Agency transformed our villa with their Heritage Teak collection. The blend of tradition and modernity is unmatched.", author: "Rajesh P., Bhubaneswar" },
                            { text: "The sourcing speed for my studio's entire Mac setup was incredible. Authentic, sealed, and delivered within 24 hours.", author: "Ananya Das, Creative Director" },
                            { text: "Finally, a luxury hub in Odisha that rivals the boutiques of Mumbai. Their after-sales white glove service is impeccable.", author: "Vikram Singh, Hotelier" }
                        ].map((t, i) => (
                            <motion.div
                                key={i}
                                whileHover={{ y: -10 }}
                                className="glass-effect"
                                style={{ padding: '3rem', borderRadius: '30px' }}
                            >
                                <p style={{ fontSize: '1.1rem', lineHeight: '1.8', fontStyle: 'italic', opacity: 0.9 }}>"{t.text}"</p>
                                <div style={{ marginTop: '2rem', display: 'flex', alignItems: 'center', gap: '1rem' }}>
                                    <div style={{ width: '40px', height: '40px', borderRadius: '50%', background: 'var(--grad-main)' }}></div>
                                    <span style={{ fontWeight: 800 }}>{t.author}</span>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </section>

                {/* 13. Institutional Trust */}
                <section style={{ padding: '8rem 8%', background: 'var(--grad-aurora)' }}>
                    <div style={trustGrid} className="mobile-stack">
                        <div style={{ flex: 1 }}>
                            <span style={heroBadgeText}>QUALITY PROTOCOL</span>
                            <h2 style={{ fontSize: '3.5rem', fontWeight: 900, marginTop: '1rem' }}>The 24-Point <br /><span className="text-gradient">KA GOLD</span> Audit.</h2>
                            <p style={{ ...heroSubText, marginTop: '2rem' }}>Every technical manifest and furniture silhouette undergoes a rigorous validation process. We ensure zero anatomical flaws and 100% technical synchronization.</p>
                            <ul style={checkList}>
                                {['Structural Integrity Check', 'Technical Stress Testing', 'Authentication of Origin', 'Logistics Readiness Sync'].map((item, i) => (
                                    <li key={i} style={checkItem}><ShieldCheck size={18} color="var(--primary)" /> {item}</li>
                                ))}
                            </ul>
                        </div>
                        <div style={{ flex: 1, position: 'relative' }}>
                            <img src="https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?q=80&w=2070&auto=format&fit=crop" style={{ width: '100%', borderRadius: '40px', boxShadow: '0 30px 60px rgba(0,0,0,0.5)' }} alt="Audit" />
                            <div style={floatingBadge}>
                                <Award size={30} />
                                <div><p style={{ fontWeight: 900 }}>CERTIFIED</p><p style={{ fontSize: '0.6rem', opacity: 0.6 }}>OIS-9001 COMPLIANT</p></div>
                            </div>
                        </div>
                    </div>
                </section>

                {/* 14. The Inner Circle (Newsletter) */}
                <section style={{ padding: '8rem 8%' }}>
                    <div className="glass-effect" style={{ padding: '6rem', borderRadius: '50px', textAlign: 'center', position: 'relative', overflow: 'hidden' }}>
                        <div style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', background: 'radial-gradient(circle at center, rgba(139, 92, 246, 0.1), transparent 70%)', zIndex: -1 }}></div>
                        <Sparkles size={50} color="var(--accent)" style={{ margin: '0 auto 2rem' }} />
                        <h2 style={{ fontSize: '4rem', fontWeight: 900 }}>The Inner Circle.</h2>
                        <p style={{ maxWidth: '600px', margin: '1rem auto 3rem', fontSize: '1.2rem', opacity: 0.8 }}>Join our private registry for early access to limited edition drops, artisan furniture previews, and invitation-only events.</p>
                        <div style={{ display: 'flex', justifyContent: 'center', gap: '1rem', maxWidth: '500px', margin: '0 auto' }} className="mobile-stack">
                            <input type="email" placeholder="Your Digital Identifier" style={{ flex: 1, padding: '18px 25px', borderRadius: '15px', border: '1px solid var(--border)', background: 'rgba(0,0,0,0.3)', color: 'white', fontSize: '1rem' }} />
                            <button className="btn-primary" onClick={handleNewsletter}>REQUEST ACCESS</button>
                        </div>
                    </div>
                </section>

                {/* 15. New Arrivals Grid */}
                <section style={{ padding: '10rem 8%' }}>
                    <div style={sectionHeadingCenter}>
                        <h2 style={sectionTitleLarge}>New Arrivals</h2>
                        <p style={{ color: 'var(--text-muted)', fontSize: '1.2rem', marginTop: '1rem' }}>Fresh from the global manufacture hubs.</p>
                    </div>
                    <motion.div
                        variants={staggerContainer}
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true }}
                        style={grid4}
                        className="mobile-grid-1"
                    >
                        {newArrivals.map(p => (
                            <motion.div key={p._id} variants={fadeInUp}>
                                <ProductCard product={p} navigate={navigate} />
                            </motion.div>
                        ))}
                    </motion.div>
                </section>

                {/* 15.5. Recently Viewed */}
                {recentlyViewed.length > 0 && (
                    <section style={{ padding: '8rem 8%', background: 'rgba(255,255,255,0.02)' }}>
                        <div style={{ ...sectionHeadingCenter, marginBottom: '3rem' }}>
                            <h2 style={{ fontSize: '3rem', fontWeight: 900 }}>Inspired by your browsing</h2>
                        </div>
                        <div style={{ display: 'flex', gap: '2rem', overflowX: 'auto', paddingBottom: '2rem' }}>
                            {recentlyViewed.map(p => (
                                <div key={p._id} style={{ minWidth: '280px', maxWidth: '300px' }}>
                                    <ProductCard product={p} navigate={navigate} theme="wood" />
                                </div>
                            ))}
                        </div>
                    </section>
                )}

                {/* 16. Corporate Social */}
                <section style={corpSection}>
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.8 }}
                        style={corpContent}
                    >
                        <Quote size={50} color="var(--primary)" style={{ opacity: 0.3 }} />
                        <h2 style={{ fontSize: '4.5rem', fontWeight: '900', margin: '2rem 0' }} id="corp-title">BORN IN <span className="text-gradient">ODISHA</span>. <br /> BUILT FOR THE FUTURE.</h2>
                        <p style={heroSubText}>
                            Krishna Agency began as a small vision in Balasore. Today, we stand as the state's largest tech-lifestyle gateway. Our commitment to sustainability means every furniture piece sold helps reforest 10sqm of Odisha's green cover.
                        </p>
                        <div style={corpStats} className="mobile-stack">
                            <div style={statItem}><h3>1M+</h3><p>Lives Impacted</p></div>
                            <div style={statItem}><h3>50+</h3><p>Awards won</p></div>
                            <div style={statItem}><h3>100%</h3><p>Genuine wood</p></div>
                        </div>
                    </motion.div>
                </section>

            </div>
        </div>
    );
};

// --- Reusable Component ---
const ProductCard = ({ product, navigate, theme = 'default' }) => {
    const accentColor = theme === 'gaming' ? '#ef4444' : theme === 'eco' ? '#10b981' : theme === 'wood' ? '#d97706' : theme === 'metal' ? '#94a3b8' : theme === 'gold' ? '#f59e0b' : 'var(--primary)';

    // IMAGE FALLBACK LOGIC
    const imgSrc = product.image || (product.images && product.images[0]) || 'https://images.unsplash.com/photo-1550745165-9bc0b252726f?q=80&w=1000&auto=format&fit=crop';

    return (
        <motion.div
            whileHover={{ y: -10 }}
            className="glass-effect"
            style={productCard}
        >
            <div style={pImgWrapper}>
                <img src={imgSrc} alt={product.name} style={pImg} />
                <div style={{ ...pBadge, background: accentColor }}>₹{product.price?.toLocaleString()}</div>
            </div>
            <div style={{ padding: '1.5rem' }}>
                <Link to={`/product/${product._id}`} style={pName}>{product.name}</Link>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '1rem' }}>
                    <span style={{ fontSize: '0.7rem', opacity: 0.6 }}>{product.category}</span>
                    <button
                        onClick={() => navigate(`/product/${product._id}`)}
                        style={{ ...miniIconBtn, color: accentColor, borderColor: accentColor }}
                    >
                        <ArrowRight size={16} />
                    </button>
                </div>
            </div>
        </motion.div>
    );
}

// --- STYLES ---
const heroSection = { minHeight: '100vh', display: 'flex', alignItems: 'center', padding: '0 8%', position: 'relative', overflow: 'hidden' };
const heroOverlay = { position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', zIndex: 1 };
const badgeWrapper = { display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '2rem' };
const heroBadgeText = { fontSize: '0.8rem', fontWeight: '900', letterSpacing: '4px', opacity: 0.8 };
const heroMainTitle = { fontSize: '7rem', fontWeight: '950', lineHeight: '0.9', margin: '2rem 0' };
const heroSubText = { fontSize: '1.4rem', color: 'var(--text-muted)', lineHeight: '1.6', maxWidth: '600px' };
const heroOutlineBtn = { background: 'none', border: '2px solid var(--border)', color: 'white', padding: '18px 45px', borderRadius: '16px', fontWeight: 'bold', cursor: 'pointer', transition: '0.3s' };

const heroGraphicsWrapper = { position: 'relative', flex: 1, display: 'flex', justifyContent: 'flex-end' };
const heroMainImg = { width: '85%', borderRadius: '60px', boxShadow: '0 50px 100px rgba(0,0,0,0.5)' };
const heroFloatingCard = { position: 'absolute', top: '20%', left: '0', padding: '2rem', borderRadius: '24px', display: 'flex', gap: '2rem', alignItems: 'center', width: '320px', zIndex: 5 };
const orbSmall = { width: '15px', height: '15px', borderRadius: '50%', background: 'var(--accent)', boxShadow: '0 0 15px var(--accent)' };

const brandMarquee = { padding: '50px 0', background: 'rgba(255,255,255,0.01)', overflow: 'hidden', borderTop: '1px solid var(--border)', borderBottom: '1px solid var(--border)' };
const tickerContent = { display: 'inline-block', whiteSpace: 'nowrap', animation: 'ticker 30s linear infinite' };
const marqueeBrand = { fontSize: '3rem', fontWeight: '900', opacity: 0.1, margin: '0 5rem', letterSpacing: '10px' };

const sectionHeadingCenter = { textAlign: 'center', marginBottom: '4rem' };
const sectionTitleLarge = { fontSize: '5rem', fontWeight: '900', lineHeight: '1' };

const navOrb = { width: '50px', height: '50px', borderRadius: '50%', background: 'rgba(255,255,255,0.03)', border: '1px solid var(--border)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white', cursor: 'pointer', transition: '0.3s' };
const carouselTrack = { overflow: 'hidden', padding: '2rem 0' };

const grid4 = { display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '2rem' };
const productCard = { borderRadius: '25px', overflow: 'hidden', minWidth: '300px' };
const pImgWrapper = { position: 'relative', height: '240px', overflow: 'hidden' };
const pImg = { width: '100%', height: '100%', objectFit: 'cover' };
const pBadge = { position: 'absolute', top: '15px', right: '15px', padding: '6px 12px', borderRadius: '10px', fontSize: '0.75rem', fontWeight: 900, color: 'white' };
const pName = { fontSize: '1.1rem', fontWeight: 800, textDecoration: 'none', color: 'white', display: 'block', height: '2.8rem', overflow: 'hidden', textOverflow: 'ellipsis' };
const miniIconBtn = { width: '32px', height: '32px', borderRadius: '10px', border: '1px solid', background: 'none', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer' };

const trustGrid = { display: 'flex', gap: '6rem', alignItems: 'center' };
const checkList = { listStyle: 'none', marginTop: '3rem', display: 'flex', flexDirection: 'column', gap: '1.5rem' };
const checkItem = { display: 'flex', alignItems: 'center', gap: '15px', fontSize: '1rem', fontWeight: 600, color: 'rgba(255,255,255,0.8)' };
const floatingBadge = { position: 'absolute', bottom: '-30px', left: '-30px', background: 'var(--accent)', color: 'var(--secondary)', padding: '2rem', borderRadius: '24px', display: 'flex', gap: '1.5rem', alignItems: 'center', boxShadow: '0 20px 40px rgba(253, 185, 49, 0.3)' };

const corpSection = { padding: '10rem 8%' };
const corpContent = { textAlign: 'center', maxWidth: '1000px', margin: '0 auto' };
const corpStats = { display: 'flex', justifyContent: 'center', gap: '5rem', marginTop: '6rem' };
const statItem = { textAlign: 'center' };

const dealContainer = {
    display: 'flex', borderRadius: '40px', overflow: 'hidden',
    border: '1px solid rgba(255, 255, 255, 0.1)',
    background: 'linear-gradient(135deg, rgba(255,255,255,0.03) 0%, rgba(20, 20, 30, 0.5) 100%)',
    position: 'relative',
    alignItems: 'center'
};

const dealContent = {
    flex: 1, padding: '4rem',
    display: 'flex', flexDirection: 'column', justifyContent: 'center'
};

const dealImageWrapper = {
    flex: 1, position: 'relative', height: '500px',
    display: 'flex', alignItems: 'center', justifyContent: 'center',
    background: 'radial-gradient(circle, rgba(239, 68, 68, 0.1), transparent 70%)'
};

const dealImg = { width: '80%', height: 'auto', maxHeight: '400px', objectFit: 'contain', dropShadow: '0 20px 40px rgba(0,0,0,0.5)' };

const discountBadge = {
    position: 'absolute', top: '40px', right: '40px',
    background: '#ef4444', color: 'white', padding: '1rem',
    borderRadius: '50%', fontWeight: '900', fontSize: '1.5rem',
    width: '80px', height: '80px', display: 'flex', alignItems: 'center', justifyContent: 'center',
    boxShadow: '0 10px 20px rgba(239, 68, 68, 0.4)'
};

const timerBox = { display: 'flex', gap: '1rem', marginTop: '1rem', textAlign: 'center', fontSize: '0.8rem', fontWeight: 600, opacity: 0.8, alignItems: 'center' };
const timeNum = { fontSize: '2rem', fontWeight: 900, color: 'white' };
const timeUnit = { display: 'flex', flexDirection: 'column', alignItems: 'center' };
const timeSeparator = { fontSize: '2rem', fontWeight: 900, color: 'rgba(255,255,255,0.2)', paddingBottom: '1rem' };

export default Home;
