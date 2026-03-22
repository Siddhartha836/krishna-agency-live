import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link, useNavigate } from 'react-router-dom';
import {
    Trash2, ShoppingBag, ArrowRight, ShieldCheck,
    Truck, Award, RefreshCcw, Star, ChevronLeft, Plus, Minus, Heart, Ticket, Wrench
} from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';

const Cart = () => {
    const navigate = useNavigate();
    const {
        cartItems, removeFromCart, updateCartQty, clearCart,
        subtotal, shippingCost, discount, grandTotal,
        applyCoupon, removeCoupon, coupon
    } = useCart();

    const { addToWishlist } = useWishlist();

    const [couponInput, setCouponInput] = useState('');
    const [couponMsg, setCouponMsg] = useState(null);

    const handleApplyCoupon = () => {
        if (!couponInput.trim()) return;
        const result = applyCoupon(couponInput);
        setCouponMsg(result);
        if (result.success) setCouponInput('');
    };

    const handleSaveForLater = (item) => {
        addToWishlist(item);
        removeFromCart(item._id);
    };

    return (
        <div style={styles.container}>
            <header style={styles.header}>
                <h1 style={styles.title}>YOUR <span style={{ color: 'var(--primary)' }}>CURATION</span></h1>
                <p style={styles.subtitle}>{cartItems.length} EXQUISITE ITEMS RESERVED</p>
            </header>

            {cartItems.length === 0 ? (
                <div style={styles.emptyStage}>
                    <div style={styles.emptyIcon}><ShoppingBag size={50} /></div>
                    <h2 style={styles.emptyTitle}>CURATION EMPTY</h2>
                    <p style={styles.emptyText}>Our boutiques are waiting for your discerning eye.</p>
                    <button className="btn-primary" onClick={() => navigate('/products')}>EXPLORE COLLECTIONS</button>
                </div>
            ) : (
                <div style={styles.cartLayout}>
                    {/* Cart Items List */}
                    <div style={styles.itemsColumn}>
                        <AnimatePresence>
                            {cartItems.map(item => (
                                <motion.div
                                    key={item._id}
                                    layout
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    exit={{ opacity: 0, x: -100 }}
                                    className="glass-effect"
                                    style={styles.itemCard}
                                >
                                    <div style={styles.itemImageWrapper}>
                                        <img src={item.image} alt={item.name} style={styles.itemImage} />
                                    </div>

                                    <div style={styles.itemInfo}>
                                        <div style={styles.itemCat}>{item.category}</div>
                                        <Link to={`/product/${item._id}`} style={styles.itemName}>{item.name}</Link>
                                        <div style={styles.itemMeta}>
                                            <span style={{ color: '#aaa' }}>Unit Price: ₹{item.price.toLocaleString()}</span>
                                            {item.countInStock < 5 && <span style={{ color: '#ef4444', fontSize: '0.8rem' }}>Only {item.countInStock} Left!</span>}
                                        </div>
                                        {/* Display Variant Characteristics */}
                                        {item.selectedVariant && Object.keys(item.selectedVariant).length > 0 && (
                                            <div style={{ marginTop: '8px', display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                                                {Object.entries(item.selectedVariant).map(([key, val]) => (
                                                    <span key={key} style={{ fontSize: '0.75rem', background: 'rgba(255, 255, 255, 0.1)', color: '#fff', padding: '4px 8px', borderRadius: '4px' }}>
                                                        {key}: {val}
                                                    </span>
                                                ))}
                                            </div>
                                        )}
                                        <div style={{ marginTop: '8px', display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
                                            {item.installationDetails?.isRequired && (
                                                <span style={{ fontSize: '0.75rem', background: 'rgba(56, 189, 248, 0.1)', color: '#38bdf8', padding: '4px 8px', borderRadius: '4px', display: 'flex', alignItems: 'center', gap: '4px' }}>
                                                    <Wrench size={12} /> Installation (+₹499)
                                                </span>
                                            )}
                                            {item.exchangeDetails?.applied && (
                                                <span style={{ fontSize: '0.75rem', background: 'rgba(34, 197, 94, 0.1)', color: '#4ade80', padding: '4px 8px', borderRadius: '4px', display: 'flex', alignItems: 'center', gap: '4px' }}>
                                                    <RefreshCcw size={12} /> Exchange Applied (-₹{item.exchangeDetails.value})
                                                </span>
                                            )}
                                        </div>
                                    </div>

                                    <div style={styles.itemActions}>
                                        <div style={styles.qtyControl}>
                                            <button onClick={() => updateCartQty(item.cartItemId, item.qty - 1)} style={styles.qtyBtn}><Minus size={14} /></button>
                                            <span style={styles.qtyValue}>{item.qty}</span>
                                            <button onClick={() => updateCartQty(item.cartItemId, item.qty + 1)} style={styles.qtyBtn} disabled={item.qty >= item.countInStock}><Plus size={14} /></button>
                                        </div>
                                        <div style={styles.itemTotal}>₹{((item.price + (item.installationDetails?.isRequired ? 499 : 0) - (item.exchangeDetails?.applied ? item.exchangeDetails.value : 0)) * item.qty).toLocaleString()}</div>

                                        <div style={styles.actionButtons}>
                                            <button onClick={() => handleSaveForLater(item)} style={styles.actionLink} title="Save for Later">
                                                <Heart size={18} />
                                            </button>
                                            <button onClick={() => removeFromCart(item.cartItemId)} style={{ ...styles.actionLink, color: '#ef4444' }} title="Remove">
                                                <Trash2 size={18} />
                                            </button>
                                        </div>
                                    </div>
                                </motion.div>
                            ))}
                        </AnimatePresence>
                    </div>

                    {/* Order Summary Sidebar */}
                    <div style={styles.summaryColumn}>
                        <div className="glass-effect" style={styles.summaryCard}>
                            <h3 style={styles.summaryTitle}>MANIFEST SUMMARY</h3>

                            <div style={styles.summaryRow}>
                                <span>Subtotal</span>
                                <span>₹{subtotal.toLocaleString()}</span>
                            </div>

                            <div style={styles.summaryRow}>
                                <span>Shipping</span>
                                <span style={{ color: shippingCost === 0 ? '#10b981' : 'white' }}>
                                    {shippingCost === 0 ? 'FREE' : `₹${shippingCost.toLocaleString()}`}
                                </span>
                            </div>

                            {/* Coupon Section */}
                            <div style={styles.couponSection}>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '10px' }}>
                                    <Ticket size={16} color="var(--primary)" />
                                    <span style={{ fontSize: '0.9rem', fontWeight: 600 }}>COUPON CODE</span>
                                </div>
                                {coupon ? (
                                    <div style={styles.appliedCoupon}>
                                        <span style={{ fontWeight: 700, color: '#10b981' }}>{coupon.code} APPLIED</span>
                                        <button onClick={removeCoupon} style={styles.removeCouponBtn}><Trash2 size={14} /></button>
                                    </div>
                                ) : (
                                    <div style={styles.couponInputGroup}>
                                        <input
                                            type="text"
                                            placeholder="Enter Code"
                                            value={couponInput}
                                            onChange={(e) => setCouponInput(e.target.value)}
                                            style={styles.couponInput}
                                        />
                                        <button onClick={handleApplyCoupon} style={styles.applyBtn}>APPLY</button>
                                    </div>
                                )}
                                {couponMsg && (
                                    <p style={{ fontSize: '0.8rem', marginTop: '8px', color: couponMsg.success ? '#10b981' : '#ef4444' }}>
                                        {couponMsg.message}
                                    </p>
                                )}
                            </div>

                            {discount > 0 && (
                                <div style={{ ...styles.summaryRow, color: '#10b981' }}>
                                    <span>Discount</span>
                                    <span>- ₹{discount.toLocaleString()}</span>
                                </div>
                            )}

                            <div style={styles.divider}></div>

                            <div style={styles.totalRow}>
                                <span>TOTAL</span>
                                <span>₹{grandTotal.toLocaleString()}</span>
                            </div>

                            <button className="btn-primary" style={styles.checkoutBtn} onClick={() => navigate('/checkout')}>
                                PROCEED TO CHECKOUT <ArrowRight size={20} />
                            </button>

                            <div style={styles.trustBadges}>
                                <div style={styles.trustItem}><ShieldCheck size={14} /> SECURE CHECKOUT</div>
                                <div style={styles.trustItem}><Award size={14} /> OFFICIAL WARRANTY</div>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

const styles = {
    container: { color: 'white', padding: '120px 5% 5rem', maxWidth: '1600px', margin: '0 auto' },
    header: { marginBottom: '3rem', borderBottom: '1px solid rgba(255,255,255,0.1)', paddingBottom: '2rem' },
    title: { fontSize: '3rem', fontWeight: 900, letterSpacing: '-1px' },
    subtitle: { fontSize: '0.9rem', fontWeight: 700, opacity: 0.6, letterSpacing: '2px', marginTop: '10px' },

    emptyStage: { textAlign: 'center', padding: '8rem 0' },
    emptyIcon: { width: '100px', height: '100px', borderRadius: '50%', background: 'rgba(255,255,255,0.03)', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 2rem', color: 'var(--primary)' },
    emptyTitle: { fontSize: '2.5rem', fontWeight: 800, marginBottom: '1rem' },
    emptyText: { opacity: 0.6, marginBottom: '2rem' },

    cartLayout: { display: 'grid', gridTemplateColumns: 'minmax(0, 1fr) 400px', gap: '3rem', alignItems: 'start' },

    itemsColumn: { display: 'flex', flexDirection: 'column', gap: '1.5rem' },
    itemCard: { display: 'flex', gap: '2rem', padding: '1.5rem', borderRadius: '20px', alignItems: 'center', border: '1px solid rgba(255,255,255,0.05)' },
    itemImageWrapper: { width: '120px', height: '120px', borderRadius: '12px', overflow: 'hidden', background: '#fff', flexShrink: 0 },
    itemImage: { width: '100%', height: '100%', objectFit: 'contain', padding: '5px' },

    itemInfo: { flex: 1 },
    itemCat: { fontSize: '0.75rem', fontWeight: 800, color: 'var(--primary)', letterSpacing: '1px', marginBottom: '5px', textTransform: 'uppercase' },
    itemName: { fontSize: '1.2rem', fontWeight: 700, color: 'white', textDecoration: 'none', display: 'block', marginBottom: '8px' },
    itemMeta: { display: 'flex', gap: '15px', fontSize: '0.9rem' },

    itemActions: { display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: '15px' },
    qtyControl: { display: 'flex', alignItems: 'center', background: '#0f172a', borderRadius: '8px', border: '1px solid rgba(255,255,255,0.1)' },
    qtyBtn: { width: '30px', height: '30px', background: 'transparent', border: 'none', color: '#fff', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' },
    qtyValue: { width: '30px', textAlign: 'center', fontWeight: 'bold', fontSize: '0.9rem' },
    itemTotal: { fontSize: '1.3rem', fontWeight: 800 },

    actionButtons: { display: 'flex', gap: '10px' },
    actionLink: { background: 'rgba(255,255,255,0.05)', border: 'none', width: '35px', height: '35px', borderRadius: '8px', color: '#ccc', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', transition: '0.2s' },

    summaryColumn: { position: 'sticky', top: '120px' },
    summaryCard: { padding: '2rem', borderRadius: '24px', border: '1px solid rgba(255,255,255,0.05)' },
    summaryTitle: { fontSize: '1rem', fontWeight: 800, letterSpacing: '2px', marginBottom: '2rem', opacity: 0.7 },
    summaryRow: { display: 'flex', justifyContent: 'space-between', marginBottom: '1rem', fontSize: '0.95rem', fontWeight: 500, opacity: 0.8 },
    divider: { height: '1px', background: 'rgba(255,255,255,0.1)', margin: '1.5rem 0' },
    totalRow: { display: 'flex', justifyContent: 'space-between', fontSize: '1.5rem', fontWeight: 900, marginBottom: '2rem' },

    checkoutBtn: { width: '100%', padding: '15px', borderRadius: '12px', fontSize: '1rem', display: 'flex', justifyContent: 'center', gap: '10px' },

    couponSection: { background: 'rgba(255,255,255,0.02)', padding: '15px', borderRadius: '12px', margin: '1.5rem 0' },
    couponInputGroup: { display: 'flex', gap: '10px' },
    couponInput: { flex: 1, background: '#0f172a', border: '1px solid rgba(255,255,255,0.1)', color: 'white', padding: '10px', borderRadius: '8px', fontSize: '0.9rem', textTransform: 'uppercase' },
    applyBtn: { background: '#333', color: 'white', border: 'none', padding: '0 15px', borderRadius: '8px', fontWeight: 'bold', cursor: 'pointer' },
    appliedCoupon: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', background: 'rgba(16, 185, 129, 0.1)', padding: '10px', borderRadius: '8px', border: '1px solid rgba(16, 185, 129, 0.2)' },
    removeCouponBtn: { background: 'none', border: 'none', color: '#ef4444', cursor: 'pointer' },

    trustBadges: { marginTop: '2rem', display: 'flex', flexDirection: 'column', gap: '0.8rem' },
    trustItem: { fontSize: '0.75rem', fontWeight: 700, color: '#666', display: 'flex', alignItems: 'center', gap: '8px', letterSpacing: '1px' },
};

export default Cart;
