import { motion, AnimatePresence } from 'framer-motion';
import { Link, useNavigate } from 'react-router-dom';
import { Heart, ShoppingBag, Trash2, ArrowRight, ExternalLink } from 'lucide-react';
import { useWishlist } from '../context/WishlistContext';
import { useCart } from '../context/CartContext';

const Wishlist = () => {
    const navigate = useNavigate();
    const { wishlistItems, removeFromWishlist } = useWishlist();
    const { addToCart } = useCart();

    const handleMoveToCart = (item) => {
        addToCart(item);
        removeFromWishlist(item._id);
    };

    return (
        <div style={styles.container}>
            <header style={styles.header}>
                <div>
                    <h1 style={styles.title}>YOUR <span style={{ color: 'var(--primary)' }}>DESIRES</span></h1>
                    <p style={styles.subtitle}>{wishlistItems.length} CURATED FAVORITES</p>
                </div>
            </header>

            {wishlistItems.length === 0 ? (
                <div style={styles.emptyState}>
                    <div style={styles.emptyIcon}><Heart size={50} /></div>
                    <h2 style={{ fontSize: '2.5rem', margin: '1.5rem 0', fontWeight: 800 }}>WISHLIST EMPTY</h2>
                    <p style={{ opacity: 0.6, marginBottom: '2.5rem', maxWidth: '400px', margin: '0 auto 2.5rem' }}>Save your desired masterpieces here for future acquisition.</p>
                    <button className="btn-primary" onClick={() => navigate('/products')}>EXPLORE COLLECTIONS</button>
                </div>
            ) : (
                <div style={styles.grid}>
                    <AnimatePresence>
                        {wishlistItems.map(item => (
                            <motion.div
                                key={item._id}
                                layout
                                initial={{ opacity: 0, scale: 0.9 }}
                                animate={{ opacity: 1, scale: 1 }}
                                exit={{ opacity: 0, scale: 0.9 }}
                                className="glass-effect"
                                style={styles.card}
                            >
                                <div style={styles.imageContainer}>
                                    <img src={item.image} alt={item.name} style={styles.image} />
                                    <button
                                        onClick={() => removeFromWishlist(item._id)}
                                        style={styles.removeBtn}
                                        title="Remove from Wishlist"
                                    >
                                        <Trash2 size={16} />
                                    </button>
                                </div>

                                <div style={styles.content}>
                                    <div style={styles.category}>{item.category}</div>
                                    <Link to={`/product/${item._id}`} style={styles.name}>{item.name}</Link>
                                    <div style={styles.price}>₹{item.price?.toLocaleString()}</div>

                                    <div style={styles.actions}>
                                        <button
                                            onClick={() => handleMoveToCart(item)}
                                            style={styles.moveToCartBtn}
                                            disabled={item.countInStock === 0}
                                        >
                                            <ShoppingBag size={16} />
                                            {item.countInStock === 0 ? 'OUT OF STOCK' : 'MOVE TO CART'}
                                        </button>
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </AnimatePresence>
                </div>
            )}
        </div>
    );
};

const styles = {
    container: { color: 'white', padding: '120px 5% 5rem', maxWidth: '1600px', margin: '0 auto', minHeight: '80vh' },
    header: { display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: '4rem', borderBottom: '1px solid rgba(255,255,255,0.1)', paddingBottom: '2rem' },
    title: { fontSize: '3.5rem', fontWeight: 900, letterSpacing: '-1px', lineHeight: 1 },
    subtitle: { fontSize: '0.9rem', fontWeight: 700, opacity: 0.6, letterSpacing: '2px', marginTop: '10px' },

    emptyState: { textAlign: 'center', padding: '6rem 0' },
    emptyIcon: { width: '100px', height: '100px', borderRadius: '50%', background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto', color: '#ef4444' },

    grid: { display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '2rem' },
    card: { borderRadius: '20px', overflow: 'hidden', padding: '1rem', border: '1px solid rgba(255,255,255,0.05)', display: 'flex', flexDirection: 'column' },

    imageContainer: { position: 'relative', aspectRatio: '1/1', borderRadius: '15px', overflow: 'hidden', marginBottom: '1rem', background: '#fff' },
    image: { width: '100%', height: '100%', objectFit: 'contain', padding: '10px' },
    removeBtn: { position: 'absolute', top: '10px', right: '10px', background: 'rgba(0,0,0,0.5)', border: 'none', color: 'white', width: '30px', height: '30px', borderRadius: '50%', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', backdropFilter: 'blur(5px)' },

    content: { display: 'flex', flexDirection: 'column', gap: '5px', flex: 1 },
    category: { fontSize: '0.7rem', fontWeight: 800, color: 'var(--primary)', letterSpacing: '1px', textTransform: 'uppercase' },
    name: { fontSize: '1.1rem', fontWeight: 700, color: 'white', textDecoration: 'none', display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden', minHeight: '2.6em' },
    price: { fontSize: '1.3rem', fontWeight: 800, marginTop: '5px', marginBottom: '15px' },

    actions: { marginTop: 'auto' },
    moveToCartBtn: { width: '100%', padding: '12px', borderRadius: '10px', background: 'var(--primary)', color: 'white', border: 'none', fontWeight: 700, cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px', fontSize: '0.8rem', letterSpacing: '0.5px' }
};

export default Wishlist;
