import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, ArrowRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

const BannerSlider = () => {
    const [banners, setBanners] = useState([]);
    const [currentIndex, setCurrentIndex] = useState(0);
    const [loading, setLoading] = useState(true);
    const [progress, setProgress] = useState(0);
    const navigate = useNavigate();

    useEffect(() => {
        fetchBanners();
    }, []);

    // Auto-slide every 5 seconds with progress bar
    useEffect(() => {
        if (banners.length > 1) {
            const progressInterval = setInterval(() => {
                setProgress((prev) => {
                    if (prev >= 100) {
                        return 0;
                    }
                    return prev + 2; // 100 / 50 = 2% every 100ms
                });
            }, 100);

            const slideInterval = setInterval(() => {
                setCurrentIndex((prev) => (prev + 1) % banners.length);
                setProgress(0);
            }, 5000);

            return () => {
                clearInterval(progressInterval);
                clearInterval(slideInterval);
            };
        }
    }, [banners.length, currentIndex]);

    const fetchBanners = async () => {
        try {
            const { data } = await axios.get('/api/banners');
            setBanners(data);
            setLoading(false);
        } catch (error) {
            console.error('Error fetching banners:', error);
            setLoading(false);
        }
    };

    const nextSlide = () => {
        setCurrentIndex((prev) => (prev + 1) % banners.length);
        setProgress(0);
    };

    const prevSlide = () => {
        setCurrentIndex((prev) => (prev - 1 + banners.length) % banners.length);
        setProgress(0);
    };

    const goToSlide = (index) => {
        setCurrentIndex(index);
        setProgress(0);
    };

    if (loading) {
        return (
            <div style={sliderContainer}>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: '100%' }}>
                    <motion.div
                        animate={{ rotate: 360 }}
                        transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                        style={{ width: '50px', height: '50px', border: '3px solid var(--primary)', borderTopColor: 'transparent', borderRadius: '50%' }}
                    />
                </div>
            </div>
        );
    }

    if (banners.length === 0) {
        return null;
    }

    const currentBanner = banners[currentIndex];

    return (
        <div style={sliderContainer}>
            <AnimatePresence mode="wait">
                <motion.div
                    key={currentIndex}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.7 }}
                    style={{
                        ...bannerSlide,
                        background: `linear-gradient(135deg, ${currentBanner.backgroundColor} 0%, ${adjustColor(currentBanner.backgroundColor, -30)} 100%)`
                    }}
                >
                    {/* Gradient Overlay */}
                    <div style={gradientOverlay} />

                    {/* Animated Background Pattern */}
                    <motion.div
                        animate={{
                            backgroundPosition: ['0% 0%', '100% 100%'],
                        }}
                        transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
                        style={animatedPattern}
                    />

                    {/* Image with Ken Burns Effect */}
                    <motion.div
                        initial={{ scale: 1 }}
                        animate={{ scale: 1.1 }}
                        transition={{ duration: 5, ease: 'easeOut' }}
                        style={imageContainer}
                    >
                        <img
                            src={currentBanner.image}
                            alt={currentBanner.title}
                            style={bannerImage}
                        />
                    </motion.div>

                    <div style={contentWrapper}>
                        <motion.div
                            initial={{ opacity: 0, x: -100 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: 0.3, duration: 0.8 }}
                            style={textContent}
                        >
                            {currentBanner.subtitle && (
                                <motion.span
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ delay: 0.4 }}
                                    style={{ ...subtitle, color: currentBanner.textColor }}
                                >
                                    {currentBanner.subtitle}
                                </motion.span>
                            )}
                            <motion.h2
                                initial={{ opacity: 0, y: 30 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.5 }}
                                style={{ ...title, color: currentBanner.textColor }}
                            >
                                {currentBanner.title}
                            </motion.h2>
                            <motion.button
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.6 }}
                                whileHover={{ scale: 1.05, boxShadow: '0 20px 40px rgba(139, 92, 246, 0.4)' }}
                                whileTap={{ scale: 0.95 }}
                                style={ctaButton}
                                onClick={() => navigate(currentBanner.link)}
                            >
                                {currentBanner.buttonText || 'Shop Now'}
                                <ArrowRight size={20} />
                            </motion.button>
                        </motion.div>
                    </div>

                    {/* Slide Counter */}
                    <div style={slideCounter}>
                        <span style={{ fontSize: '2rem', fontWeight: 900 }}>
                            {String(currentIndex + 1).padStart(2, '0')}
                        </span>
                        <span style={{ opacity: 0.5, margin: '0 0.5rem' }}>/</span>
                        <span style={{ opacity: 0.5 }}>
                            {String(banners.length).padStart(2, '0')}
                        </span>
                    </div>
                </motion.div>
            </AnimatePresence>

            {/* Navigation Arrows */}
            {banners.length > 1 && (
                <>
                    <motion.button
                        whileHover={{ scale: 1.1, x: -5 }}
                        whileTap={{ scale: 0.9 }}
                        style={{ ...navButton, left: '2%' }}
                        onClick={prevSlide}
                    >
                        <ChevronLeft size={28} />
                    </motion.button>
                    <motion.button
                        whileHover={{ scale: 1.1, x: 5 }}
                        whileTap={{ scale: 0.9 }}
                        style={{ ...navButton, right: '2%' }}
                        onClick={nextSlide}
                    >
                        <ChevronRight size={28} />
                    </motion.button>
                </>
            )}

            {/* Progress Bar */}
            {banners.length > 1 && (
                <div style={progressBarContainer}>
                    <motion.div
                        style={{
                            ...progressBar,
                            width: `${progress}%`
                        }}
                    />
                </div>
            )}

            {/* Dots Indicator with Progress */}
            {banners.length > 1 && (
                <div style={dotsContainer}>
                    {banners.map((_, index) => (
                        <motion.button
                            key={index}
                            whileHover={{ scale: 1.2 }}
                            style={{
                                ...dot,
                                background: index === currentIndex ? 'var(--primary)' : 'rgba(255,255,255,0.3)',
                                width: index === currentIndex ? '40px' : '12px',
                                height: '12px'
                            }}
                            onClick={() => goToSlide(index)}
                        />
                    ))}
                </div>
            )}
        </div>
    );
};

// Helper function to darken/lighten color
const adjustColor = (color, amount) => {
    const clamp = (val) => Math.min(Math.max(val, 0), 255);
    const num = parseInt(color.replace('#', ''), 16);
    const r = clamp((num >> 16) + amount);
    const g = clamp(((num >> 8) & 0x00FF) + amount);
    const b = clamp((num & 0x0000FF) + amount);
    return `#${((r << 16) | (g << 8) | b).toString(16).padStart(6, '0')}`;
};

// Styles
const sliderContainer = {
    position: 'relative',
    width: '100%',
    height: '500px',
    overflow: 'hidden',
    borderRadius: '0',
    marginBottom: '2rem'
};

const bannerSlide = {
    width: '100%',
    height: '100%',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative'
};

const contentWrapper = {
    width: '90%',
    maxWidth: '1400px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: '4rem',
    padding: '0 2rem'
};

const textContent = {
    flex: 1,
    display: 'flex',
    flexDirection: 'column',
    gap: '1.5rem'
};

const subtitle = {
    fontSize: '0.9rem',
    fontWeight: 700,
    letterSpacing: '3px',
    textTransform: 'uppercase',
    opacity: 0.8
};

const title = {
    fontSize: '4rem',
    fontWeight: 900,
    lineHeight: 1.1,
    margin: 0
};

const ctaButton = {
    background: 'var(--primary)',
    color: 'white',
    border: 'none',
    padding: '16px 40px',
    borderRadius: '12px',
    fontSize: '1rem',
    fontWeight: 700,
    cursor: 'pointer',
    width: 'fit-content',
    transition: '0.3s',
    boxShadow: '0 10px 30px rgba(139, 92, 246, 0.3)',
    display: 'flex',
    alignItems: 'center',
    gap: '0.5rem'
};

const gradientOverlay = {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    background: 'linear-gradient(90deg, rgba(0,0,0,0.7) 0%, rgba(0,0,0,0.3) 50%, rgba(0,0,0,0.7) 100%)',
    zIndex: 1
};

const animatedPattern = {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundImage: 'radial-gradient(circle at 20% 50%, rgba(139, 92, 246, 0.1) 0%, transparent 50%), radial-gradient(circle at 80% 80%, rgba(236, 72, 153, 0.1) 0%, transparent 50%)',
    backgroundSize: '200% 200%',
    zIndex: 1
};

const imageContainer = {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    overflow: 'hidden',
    zIndex: 0
};

const bannerImage = {
    width: '100%',
    height: '100%',
    objectFit: 'cover',
    opacity: 0.4
};

const slideCounter = {
    position: 'absolute',
    top: '30px',
    right: '30px',
    color: 'white',
    fontFamily: 'monospace',
    fontSize: '1.2rem',
    zIndex: 10,
    display: 'flex',
    alignItems: 'center',
    background: 'rgba(0,0,0,0.3)',
    backdropFilter: 'blur(10px)',
    padding: '10px 20px',
    borderRadius: '50px',
    border: '1px solid rgba(255,255,255,0.1)'
};

const progressBarContainer = {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    height: '4px',
    background: 'rgba(255,255,255,0.2)',
    zIndex: 10
};

const progressBar = {
    height: '100%',
    background: 'var(--primary)',
    transition: 'width 0.1s linear'
};

const imageWrapper = {
    flex: 1,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    maxHeight: '400px'
};

const navButton = {
    position: 'absolute',
    top: '50%',
    transform: 'translateY(-50%)',
    background: 'rgba(255, 255, 255, 0.1)',
    backdropFilter: 'blur(10px)',
    border: '1px solid rgba(255, 255, 255, 0.2)',
    color: 'white',
    width: '60px',
    height: '60px',
    borderRadius: '50%',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    cursor: 'pointer',
    transition: '0.3s',
    zIndex: 10
};

const dotsContainer = {
    position: 'absolute',
    bottom: '30px',
    left: '50%',
    transform: 'translateX(-50%)',
    display: 'flex',
    gap: '12px',
    zIndex: 10
};

const dot = {
    height: '12px',
    borderRadius: '6px',
    border: 'none',
    cursor: 'pointer',
    transition: 'all 0.3s ease'
};

export default BannerSlider;
