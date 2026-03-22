import { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
    Star, Heart, Share2, ArrowLeft, ShoppingBag, Truck, ShieldCheck,
    RefreshCcw, User, MessageSquare, ChevronRight, Edit3, Save, X, Trash2,
    ZoomIn, CreditCard, Sparkles, AlertCircle, CheckCircle, Bell, Wrench
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';
import { useCompare } from '../context/CompareContext';
import axios from 'axios';

const ProductDetails = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const { user } = useAuth();
    const { addToCart } = useCart();
    const { toggleWishlist, isInWishlist } = useWishlist();
    const { addToCompare } = useCompare();

    // State
    const [product, setProduct] = useState(null);
    const [loading, setLoading] = useState(true);
    const [qty, setQty] = useState(1);
    const [activeTab, setActiveTab] = useState('description');
    const [selectedImage, setSelectedImage] = useState('');
    const [relatedProducts, setRelatedProducts] = useState([]);
    const [subscribed, setSubscribed] = useState(false);

    // Zoom State
    const [zoomStyle, setZoomStyle] = useState({});

    // Pincode State
    const [pincode, setPincode] = useState('');
    const [deliveryDate, setDeliveryDate] = useState(null);

    // Installation State
    const [installation, setInstallation] = useState({ isRequired: false, scheduledDate: null });
    const [exchange, setExchange] = useState({ applied: false, value: 1000, details: 'Standard Device Exchange' });
    const installableCategories = ['Furniture', 'Appliances', 'Smart Home', 'Televisions', 'Air Conditioners'];

    // Variants State
    const [selectedVariant, setSelectedVariant] = useState({});

    useEffect(() => {
        if (product?.hasVariants && product?.variants?.length > 0) {
            setSelectedVariant(product.variants[0].attributes || {});
        }
    }, [product]);

    // Review Form State - MOVED UP
    const [ratingInput, setRatingInput] = useState(5);
    const [commentInput, setCommentInput] = useState('');
    const [showReviewForm, setShowReviewForm] = useState(false);

    useEffect(() => {
        const fetchProduct = async () => {
            try {
                // Fetch Main Product
                const { data } = await axios.get(`/api/products/${id}`);
                setProduct(data);
                setSelectedImage(data.image);

                // Fetch Related Products (Category based)
                const relatedRes = await axios.get(`/api/products?cat=${data.category}&limit=5`);
                const categoryRelated = relatedRes.data.products.filter(p => p._id !== data._id);

                // Fetch "Also Bought"
                const alsoBoughtRes = await axios.get(`/api/products/${id}/also-bought`);

                // Merge and dedup related products
                const combinedRelated = [...alsoBoughtRes.data, ...categoryRelated];
                const uniqueRelated = Array.from(new Map(combinedRelated.map(item => [item._id, item])).values()).slice(0, 4);

                setRelatedProducts(uniqueRelated);

                // Check Subscription Status & Record View
                if (user) {
                    try {
                        // 1. Check Subscription
                        const { data: profile } = await axios.get('/api/users/profile', {
                            headers: { Authorization: `Bearer ${user.token}` }
                        });
                        setSubscribed(profile.priceDropSubscriptions?.some(s => s.product === id) || false);

                        // 2. Record View
                        await axios.post(`/api/products/${id}/view`, {}, {
                            headers: { Authorization: `Bearer ${user.token}` }
                        });
                    } catch (e) {
                        console.error("User Action Error", e);
                    }
                }

                setLoading(false);
            } catch (error) {
                console.error('Error fetching product:', error);
                setLoading(false);
            }
        };
        fetchProduct();
        window.scrollTo(0, 0);
    }, [id, user]);

    const handleSubscription = async () => {
        if (!user) {
            navigate('/login');
            return;
        }
        try {
            if (subscribed) {
                await axios.delete(`/api/users/price-drop/${product._id}`, {
                    headers: { Authorization: `Bearer ${user.token}` }
                });
                setSubscribed(false);
                alert('Price Alert Removed');
            } else {
                await axios.post('/api/users/price-drop', {
                    productId: product._id,
                    currentPrice: product.price
                }, { headers: { Authorization: `Bearer ${user.token}` } });
                setSubscribed(true);
                alert('Price Alert Set! You will be notified if the price drops.');
            }
        } catch (e) {
            console.error(e);
            alert('Could not update subscription');
        }
    };

    const handleAddToCart = () => {
        addToCart(product, qty, { installation, exchange, selectedVariant });
        alert('Added to Cart');
    };

    const handleCompare = () => {
        const res = addToCompare(product);
        if (res.success) alert(res.message);
        else alert(res.message);
    };

    const handleMouseMove = (e) => {
        const { left, top, width, height } = e.target.getBoundingClientRect();
        const x = ((e.pageX - left) / width) * 100;
        const y = ((e.pageY - top) / height) * 100;
        setZoomStyle({ backgroundPosition: `${x}% ${y}%` });
    };

    // Delivery State
    const [deliveryInfo, setDeliveryInfo] = useState(null);
    const [isExpress, setIsExpress] = useState(false);

    const checkDelivery = () => {
        if (pincode.length === 6) {
            // Mock delivery calculation based on pincode logic
            const isMetropolitan = ['110', '400', '560', '600', '700'].some(prefix => pincode.startsWith(prefix));
            const baseDays = isMetropolitan ? 2 : 5;
            const days = isExpress ? Math.max(1, baseDays - 2) : baseDays;

            const date = new Date();
            date.setDate(date.getDate() + days);

            let charge = isMetropolitan ? 0 : 40;
            if (isExpress) charge += 100;

            setDeliveryInfo({
                date: date.toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' }),
                charge: charge === 0 ? 'Free' : `₹${charge}`,
                days
            });
        } else {
            alert('Please enter a valid 6-digit pincode');
        }
    };

    // Calculate Data
    const rating = product?.rating || 0;
    const numReviews = product?.numReviews || 0;
    const isWishlisted = product ? isInWishlist(product._id) : false;

    // Variant Computations
    const activeVariant = product?.hasVariants ? product?.variants?.find(v => {
        return Object.entries(selectedVariant).every(([k, val]) => v.attributes && v.attributes[k] === val);
    }) : null;

    const displayPrice = activeVariant ? activeVariant.price : (product?.price || 0);
    const displayMrp = activeVariant ? activeVariant.mrp : (product?.mrp || 0);
    const displayStock = activeVariant ? activeVariant.countInStock : (product?.countInStock || 0);

    const discount = displayMrp ? Math.round(((displayMrp - displayPrice) / displayMrp) * 100) : 0;
    const emi = displayPrice ? Math.round(displayPrice / 12) : 0;

    if (loading) return (
        <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '80vh', background: '#050505', color: 'white' }}>
            <div className="loader"></div>
            <p style={{ marginLeft: '15px' }}>Retrieving Manifest...</p>
        </div>
    );

    if (!product) return <div style={{ padding: '100px', textAlign: 'center', color: 'white' }}><h2>Product not found</h2><Link to="/products" className="btn-primary" style={{ marginTop: '20px', display: 'inline-block' }}>Back to Products</Link></div>;

    // Images Array (Main + Additional + Duplicates handling)
    const galleryImages = [product.image, ...(product.images || [])].filter((v, i, a) => v && a.indexOf(v) === i).slice(0, 5);



    const submitReviewHandler = async (e) => {
        e.preventDefault();
        try {
            await axios.post(`/api/products/${id}/reviews`, {
                rating: ratingInput,
                comment: commentInput
            }, {
                headers: { Authorization: `Bearer ${user.token}` }
            });
            alert('Review Submitted Successfully');
            setCommentInput('');
            setRatingInput(5);
            setShowReviewForm(false);
            // Re-fetch product to show new review
            const { data } = await axios.get(`/api/products/${id}`);
            setProduct(data);
        } catch (error) {
            alert(error.response?.data?.message || 'Review Submission Failed');
        }
    };

    return (
        <div style={styles.container}>
            {/* Breadcrumb */}
            <div style={styles.breadcrumb}>
                <Link to="/" style={styles.backLink}>Home</Link>
                <div style={styles.breadcrumbPath}>
                    <ChevronRight size={14} />
                    <Link to="/products" style={styles.backLink}>Products</Link>
                </div>
                {product.category && (
                    <div style={styles.breadcrumbPath}>
                        <ChevronRight size={14} />
                        <Link to={`/products?cat=${product.category}`} style={styles.backLink}>{product.category}</Link>
                    </div>
                )}
                <div style={styles.breadcrumbPath}>
                    <ChevronRight size={14} />
                    <span style={{ color: 'var(--primary)', fontWeight: 'bold' }}>{product.name}</span>
                </div>
            </div>

            <div style={styles.mainGrid}>
                {/* Left: Gallery */}
                <div style={styles.gallerySection}>
                    <div
                        style={{ ...styles.mainImageContainer, ...zoomStyle }}
                        onMouseMove={handleMouseMove}
                        onMouseLeave={() => setZoomStyle({})}
                    >
                        <img src={selectedImage || product.image} alt={product.name} style={styles.mainImage} />
                        <div style={styles.zoomHint}><ZoomIn size={14} /> Hover to Zoom</div>
                    </div>
                    <div style={styles.thumbnails}>
                        {galleryImages.map((img, i) => (
                            <img
                                key={i}
                                src={img}
                                style={{
                                    ...styles.thumb,
                                    border: selectedImage === img ? '2px solid var(--primary)' : '2px solid transparent'
                                }}
                                onClick={() => setSelectedImage(img)}
                                alt={`Thumbnail ${i}`}
                            />
                        ))}
                    </div>
                </div>

                {/* Right: Info */}
                <div style={styles.infoSection}>
                    <div style={styles.brandBadge}>{product.brand || 'KRISHNA COLLECTION'}</div>

                    <h1 style={styles.title}>{product.name}</h1>

                    {/* Rating */}
                    <div style={styles.ratingRow}>
                        <div style={styles.stars}>
                            {[...Array(5)].map((_, i) => (
                                <Star key={i} size={18} fill={i < Math.round(rating) ? "#fbbf24" : "none"} color={i < Math.round(rating) ? "#fbbf24" : "#444"} />
                            ))}
                        </div>
                        <span style={styles.ratingValue}>{rating}</span>
                        <span style={styles.reviewCount}>{numReviews} Reviews</span>
                    </div>

                    {/* Price Block */}
                    <div style={styles.priceBlock}>
                        <span style={styles.currencySymbol}>₹</span>
                        <span style={styles.price}>{displayPrice.toLocaleString()}</span>
                        {displayMrp > displayPrice && (
                            <div style={{ marginLeft: '20px' }}>
                                <div style={styles.mrp}>M.R.P.: ₹{displayMrp.toLocaleString()}</div>
                                <div style={styles.discount}>Save {discount}%</div>
                            </div>
                        )}
                    </div>
                    <p style={styles.taxInfo}>Inclusive of all taxes. EMI starts at ₹{emi}/month.</p>

                    {/* Variant Selectors */}
                    {product.hasVariants && product.variants && product.variants.length > 0 && (
                        <div style={{ marginBottom: '25px', display: 'flex', gap: '20px', flexWrap: 'wrap' }}>
                            {/* Compute unique attributes like { Color: ['Red', 'Blue'], Size: ['S', 'M'] } */}
                            {Object.entries(
                                product.variants.reduce((acc, v) => {
                                    if(v.attributes) {
                                        Object.entries(v.attributes).forEach(([key, val]) => {
                                            if (!acc[key]) acc[key] = new Set();
                                            acc[key].add(val);
                                        });
                                    }
                                    return acc;
                                }, {})
                            ).map(([attrKey, valSet]) => (
                                <div key={attrKey} style={{ flex: '1 1 min-content' }}>
                                    <label style={{ display: 'block', fontSize: '0.8rem', color: '#ccc', marginBottom: '8px', letterSpacing: '1px', textTransform: 'uppercase' }}>
                                        {attrKey}
                                    </label>
                                    <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
                                        {Array.from(valSet).map(val => {
                                            const isSelected = selectedVariant[attrKey] === val;
                                            return (
                                                <button
                                                    key={val}
                                                    onClick={() => setSelectedVariant(prev => ({ ...prev, [attrKey]: val }))}
                                                    style={{
                                                        padding: '8px 16px', borderRadius: '8px', cursor: 'pointer', transition: '0.2s', fontWeight: 'bold',
                                                        background: isSelected ? 'var(--primary)' : '#0f172a',
                                                        color: isSelected ? 'white' : '#aaa',
                                                        border: isSelected ? '1px solid var(--primary)' : '1px solid rgba(255,255,255,0.1)'
                                                    }}
                                                >
                                                    {val}
                                                </button>
                                            );
                                        })}
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}

                    {/* Features Grid */}
                    <div style={styles.featuresList}>
                        <div style={styles.featureItem}>
                            <CheckCircle size={16} color={displayStock > 0 ? "var(--primary)" : "#ef4444"} /> 
                            {displayStock > 0 ? `In Stock` : <span style={{color: '#ef4444'}}>Out of Stock</span>}
                        </div>
                        <div style={styles.featureItem}><CheckCircle size={16} color="var(--primary)" /> {product.category}</div>
                        <div style={styles.featureItem}><CheckCircle size={16} color="var(--primary)" /> Free Shipping</div>
                        <div style={styles.featureItem}><CheckCircle size={16} color="var(--primary)" /> Secure Transaction</div>
                    </div>

                    {/* Installation Service Option */}
                    {installableCategories.includes(product.category) && (
                        <div style={{ ...styles.deliveryBox, marginBottom: '20px', background: 'rgba(56, 189, 248, 0.1)', borderColor: 'rgba(56, 189, 248, 0.3)' }}>
                            <h4 style={{ marginBottom: '10px', display: 'flex', alignItems: 'center', gap: '8px', color: '#38bdf8' }}>
                                <Wrench size={16} /> Professional Installation
                            </h4>
                            <div style={{ display: 'flex', alignItems: 'flex-start', gap: '10px' }}>
                                <input
                                    type="checkbox"
                                    checked={installation.isRequired}
                                    onChange={(e) => setInstallation({ ...installation, isRequired: e.target.checked })}
                                    style={{ marginTop: '5px', width: '20px', height: '20px', accentColor: '#38bdf8' }}
                                />
                                <div>
                                    <p style={{ fontSize: '0.9rem', color: '#ccc' }}>Add expert installation for just ₹499.</p>
                                    {installation.isRequired && (
                                        <p style={{ fontSize: '0.8rem', color: '#38bdf8', marginTop: '5px' }}>
                                            Note: Our technician will call you to schedule a slot after delivery.
                                        </p>
                                    )}
                                </div>
                            </div>
                        </div>
                    )}

                    {/* Exchange Offer Option */}
                    <div style={{ ...styles.deliveryBox, marginBottom: '20px', background: 'rgba(34, 197, 94, 0.1)', borderColor: 'rgba(34, 197, 94, 0.3)' }}>
                        <h4 style={{ marginBottom: '10px', display: 'flex', alignItems: 'center', gap: '8px', color: '#4ade80' }}>
                            <RefreshCcw size={16} /> Exchange Offer
                        </h4>
                        <div style={{ display: 'flex', alignItems: 'flex-start', gap: '10px' }}>
                            <input
                                type="checkbox"
                                checked={exchange.applied}
                                onChange={(e) => setExchange({ ...exchange, applied: e.target.checked })}
                                style={{ marginTop: '5px', width: '20px', height: '20px', accentColor: '#4ade80' }}
                            />
                            <div>
                                <p style={{ fontSize: '0.9rem', color: '#ccc' }}>Exchange your old product and get instant ₹1,000 off.</p>
                                {exchange.applied && (
                                    <p style={{ fontSize: '0.8rem', color: '#4ade80', marginTop: '5px' }}>
                                        Discount applied to cart. Pickup at delivery.
                                    </p>
                                )}
                            </div>
                        </div>
                    </div>

                    {/* Delivery Check */}
                    <div style={styles.deliveryBox}>
                        <h4 style={{ marginBottom: '10px', display: 'flex', alignItems: 'center', gap: '8px' }}><Truck size={16} /> Delivery Check</h4>
                        <div style={{ display: 'flex', gap: '10px' }}>
                            <input
                                type="text"
                                placeholder="Enter Pincode"
                                maxLength="6"
                                value={pincode}
                                onChange={(e) => setPincode(e.target.value)}
                                style={styles.pincodeInput}
                            />
                            <button onClick={checkDelivery} style={styles.checkBtn}>CHECK</button>
                        </div>
                        {deliveryInfo && (
                            <div style={{ marginTop: '15px', fontSize: '0.9rem' }}>
                                <p style={{ color: '#4ade80' }}>Delivered by {deliveryInfo.date}</p>
                                <p style={{ color: '#aaa', fontSize: '0.8rem' }}>Charge: {deliveryInfo.charge}</p>
                            </div>
                        )}
                    </div>

                    {/* Actions */}
                    <div style={styles.actions}>
                        <div style={styles.qtyBox}>
                            <button onClick={() => setQty(Math.max(1, qty - 1))} style={styles.qtyBtn}>-</button>
                            <span style={styles.qtyVal}>{qty}</span>
                            <button onClick={() => setQty(Math.max(1, qty + 1))} style={styles.qtyBtn}>+</button>
                        </div>

                        <button
                            onClick={handleAddToCart}
                            disabled={displayStock === 0}
                            style={{ ...styles.addToCartBtn, background: displayStock === 0 ? '#444' : 'var(--grad-main)', border: 'none', color: 'white', cursor: displayStock === 0 ? 'not-allowed' : 'pointer' }}
                        >
                            {displayStock === 0 ? 'OUT OF STOCK' : 'ADD TO CART'}
                        </button>

                        <button
                            onClick={() => toggleWishlist(product)}
                            style={styles.wishlistBtn}
                        >
                            <Heart size={24} fill={isWishlisted ? "#ef4444" : "none"} color={isWishlisted ? "#ef4444" : "white"} />
                        </button>

                        <button
                            onClick={handleCompare}
                            style={{ ...styles.wishlistBtn, width: 'auto', padding: '0 20px', gap: '8px' }}
                            title="Compare"
                        >
                            <RefreshCcw size={20} />
                        </button>

                        {/* Price Drop Alert Button */}
                        <button
                            onClick={handleSubscription}
                            style={{ ...styles.wishlistBtn, width: 'auto', padding: '0 20px', gap: '8px' }}
                        >
                            <Bell size={20} fill={subscribed ? "white" : "none"} />
                            {subscribed ? "Alert On" : "Track Price"}
                        </button>
                    </div>
                </div>
            </div>

            {/* Tabs Section - Modified Reviews Tab */}
            <div style={styles.tabsSection}>
                <div style={styles.tabsHeader}>
                    {['description', 'specifications', 'reviews'].map(tab => (
                        <button
                            key={tab}
                            onClick={() => setActiveTab(tab)}
                            style={{
                                ...styles.tabBtn,
                                color: activeTab === tab ? 'var(--primary)' : '#888',
                                borderBottom: activeTab === tab ? '2px solid var(--primary)' : '2px solid transparent'
                            }}
                        >
                            {tab.charAt(0).toUpperCase() + tab.slice(1)}
                        </button>
                    ))}
                </div>

                <div style={styles.tabContent}>
                    {/* ... (Description & Specs Tabs remain same) ... */}
                    {activeTab === 'description' && (
                        <div style={styles.descTab}>
                            <h3>Product Description</h3>
                            <p>{product.description}</p>
                            <div style={{ marginTop: '20px', padding: '20px', background: 'rgba(255,255,255,0.03)', borderRadius: '10px' }}>
                                <h4 style={{ marginBottom: '10px', color: 'var(--primary)' }}>Key Highlights</h4>
                                <ul style={{ marginLeft: '20px', lineHeight: '1.8' }}>
                                    {product.details?.map((d, i) => (
                                        <li key={i}>{d.label}: {d.val}</li>
                                    )) || <li>Premium Quality Material</li>}
                                    <li>Designed for Excellence</li>
                                    <li>Long-lasting Durability</li>
                                </ul>
                            </div>
                        </div>
                    )}

                    {activeTab === 'specifications' && (
                        <div style={styles.specsTab}>
                            <h3>Technical Specifications</h3>
                            <div style={styles.specsGrid}>
                                {(product?.details || []).map((detail, idx) => (
                                    <div key={idx} style={styles.specRow}>
                                        <span style={styles.specLabel}>{detail.label}</span>
                                        <span style={styles.specValue}>{detail.val}</span>
                                    </div>
                                ))}
                                {(!product.details || product.details.length === 0) && <p style={{ color: '#666' }}>No specific configurations available.</p>}
                            </div>
                        </div>
                    )}

                    {activeTab === 'reviews' && (
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '40px' }}>
                            <div style={styles.reviewSummary}>
                                <div style={{ textAlign: 'center' }}>
                                    <div style={styles.bigRating}>{rating.toFixed(1)}</div>
                                    <div style={styles.stars}>
                                        {[...Array(5)].map((_, i) => (
                                            <Star key={i} size={20} fill={i < Math.round(rating) ? "#fbbf24" : "none"} color={i < Math.round(rating) ? "#fbbf24" : "#444"} />
                                        ))}
                                    </div>
                                    <div style={{ color: '#888', marginTop: '10px' }}>Based on {numReviews} reviews</div>
                                </div>

                                {user ? (
                                    <button
                                        className="btn-primary"
                                        onClick={() => setShowReviewForm(!showReviewForm)}
                                        style={{ height: 'fit-content' }}
                                    >
                                        {showReviewForm ? 'Cancel Review' : 'Write a Review'}
                                    </button>
                                ) : (
                                    <div style={{ padding: '15px', background: 'rgba(255,255,255,0.05)', borderRadius: '10px' }}>
                                        Please <Link to="/login" style={{ color: 'var(--primary)' }}>login</Link> to write a review.
                                    </div>
                                )}
                            </div>

                            <AnimatePresence>
                                {showReviewForm && (
                                    <motion.form
                                        initial={{ opacity: 0, height: 0 }}
                                        animate={{ opacity: 1, height: 'auto' }}
                                        exit={{ opacity: 0, height: 0 }}
                                        onSubmit={submitReviewHandler}
                                        style={styles.reviewForm}
                                    >
                                        <h3 style={{ marginBottom: '20px' }}>Share your experience</h3>
                                        <div style={{ marginBottom: '20px' }}>
                                            <label style={{ display: 'block', marginBottom: '10px', color: '#ccc' }}>Rating</label>
                                            <div style={{ display: 'flex', gap: '10px', cursor: 'pointer' }}>
                                                {[1, 2, 3, 4, 5].map((s) => (
                                                    <Star
                                                        key={s}
                                                        size={24}
                                                        fill={s <= ratingInput ? "#fbbf24" : "none"}
                                                        color={s <= ratingInput ? "#fbbf24" : "#666"}
                                                        onClick={() => setRatingInput(s)}
                                                    />
                                                ))}
                                            </div>
                                        </div>

                                        <div style={{ marginBottom: '20px' }}>
                                            <label style={{ display: 'block', marginBottom: '10px', color: '#ccc' }}>Comment</label>
                                            <textarea
                                                style={styles.reviewInput}
                                                rows="4"
                                                value={commentInput}
                                                onChange={(e) => setCommentInput(e.target.value)}
                                                placeholder="What did you like or dislike?"
                                                required
                                            ></textarea>
                                        </div>

                                        <button type="submit" className="btn-primary">Submit Review</button>
                                    </motion.form>
                                )}
                            </AnimatePresence>

                            <div style={styles.reviewsList}>
                                {product.reviews && product.reviews.length > 0 ? (
                                    product.reviews.map((rev, i) => (
                                        <div key={i} style={styles.reviewItem}>
                                            <div style={styles.reviewHeader}>
                                                <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
                                                    <div style={styles.reviewAvatar}>{rev.name.charAt(0)}</div>
                                                    <div>
                                                        <span style={styles.reviewerName}>{rev.name}</span>
                                                        {rev.isVerifiedPurchase && (
                                                            <div style={{ display: 'flex', alignItems: 'center', gap: '4px', color: '#22c55e', fontSize: '0.75rem', marginTop: '2px' }}>
                                                                <ShieldCheck size={12} /> Verified Purchase
                                                            </div>
                                                        )}
                                                    </div>
                                                </div>
                                                <div style={styles.stars}>
                                                    {[...Array(5)].map((_, s) => (
                                                        <Star key={s} size={14} fill={s < rev.rating ? "#fbbf24" : "none"} color={s < rev.rating ? "#fbbf24" : "#444"} />
                                                    ))}
                                                </div>
                                            </div>
                                            <p style={styles.reviewComment}>{rev.comment}</p>
                                            <small style={{ color: '#555' }}>{new Date(rev.createdAt).toLocaleDateString()}</small>
                                        </div>
                                    ))
                                ) : (
                                    !showReviewForm && (
                                        <div style={{ padding: '40px', textAlign: 'center', background: 'rgba(255,255,255,0.03)', borderRadius: '10px' }}>
                                            <MessageSquare size={40} color="#444" style={{ marginBottom: '15px' }} />
                                            <p>No reviews yet. Be the first to share your experience!</p>
                                        </div>
                                    )
                                )}
                            </div>
                        </div>
                    )}
                </div>
            </div>

            {/* Related Products */}
            {relatedProducts.length > 0 && (
                <div style={styles.relatedSection}>
                    <h2 style={styles.sectionTitle}>SIMILAR MANIFESTS</h2>
                    <div style={styles.relatedGrid}>
                        {relatedProducts.map(p => (
                            <Link to={`/product/${p._id}`} key={p._id} style={styles.relatedCard}>
                                <div style={{ height: '250px', overflow: 'hidden' }}>
                                    <img src={p.image} alt={p.name} style={styles.relatedImage} />
                                </div>
                                <div style={{ padding: '20px' }}>
                                    <h4 style={styles.relatedTitle}>{p.name}</h4>
                                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                        <p style={{ color: '#bbb', fontSize: '1rem', fontWeight: 'bold' }}>₹{p.price.toLocaleString()}</p>
                                        <div style={{ display: 'flex', gap: '2px' }}>
                                            <Star size={12} fill="#fbbf24" color="#fbbf24" />
                                            <span style={{ fontSize: '0.8rem', color: '#888' }}>{p.rating}</span>
                                        </div>
                                    </div>
                                </div>
                            </Link>
                        ))}
                    </div>
                </div>
            )}
        </div>
    );
};

const styles = {
    container: { padding: '20px 5%', maxWidth: '1400px', margin: '0 auto', color: '#fff', paddingBottom: '100px', paddingTop: '100px', background: '#050505', minHeight: '100vh' },
    breadcrumb: { display: 'flex', alignItems: 'center', gap: '20px', marginBottom: '30px', fontSize: '0.9rem', color: '#888' },
    backLink: { display: 'flex', alignItems: 'center', gap: '5px', color: '#fff', textDecoration: 'none', fontWeight: 500 },
    breadcrumbPath: { display: 'flex', alignItems: 'center', gap: '8px', opacity: 0.7 },

    mainGrid: { display: 'grid', gridTemplateColumns: 'minmax(300px, 450px) 1fr', gap: '60px', alignItems: 'start' },

    gallerySection: { display: 'flex', flexDirection: 'column', gap: '20px', position: 'sticky', top: '100px' },
    mainImageContainer: {
        width: '100%', aspectRatio: '1/1', borderRadius: '24px', overflow: 'hidden',
        background: '#fff', border: '1px solid rgba(255,255,255,0.1)', position: 'relative',
        cursor: 'crosshair', backgroundSize: '200%', backgroundRepeat: 'no-repeat', backgroundPosition: 'center'
    },
    mainImage: { width: '100%', height: '100%', objectFit: 'contain', padding: '20px', pointerEvents: 'none', transition: 'opacity 0.2s' },
    zoomHint: { position: 'absolute', bottom: '15px', left: '15px', background: 'rgba(0,0,0,0.6)', padding: '5px 10px', borderRadius: '20px', fontSize: '0.8rem', display: 'flex', alignItems: 'center', gap: '5px', backdropFilter: 'blur(5px)', pointerEvents: 'none' },

    thumbnails: { display: 'flex', gap: '15px', overflowX: 'auto', paddingBottom: '10px' },
    thumb: { width: '80px', height: '80px', borderRadius: '12px', objectFit: 'cover', background: '#fff', cursor: 'pointer', transition: 'all 0.2s', padding: '5px' },

    infoSection: { padding: '10px 0' },
    brandBadge: { color: 'var(--primary)', fontWeight: '800', fontSize: '0.9rem', marginBottom: '10px', textTransform: 'uppercase', letterSpacing: '2px' },
    title: { fontSize: '3rem', fontWeight: '800', marginBottom: '15px', lineHeight: '1.1', letterSpacing: '-1px' },

    ratingRow: { display: 'flex', alignItems: 'center', gap: '15px', marginBottom: '25px' },
    stars: { display: 'flex', gap: '2px' },
    ratingValue: { fontWeight: 'bold', color: '#fbbf24', marginLeft: '5px' },
    reviewCount: { color: '#888', fontSize: '0.9rem', borderLeft: '1px solid #444', paddingLeft: '15px' },

    priceBlock: { display: 'flex', alignItems: 'center', marginBottom: '10px' },
    currencySymbol: { fontSize: '1.5rem', marginTop: '5px', marginRight: '4px', opacity: 0.8 },
    price: { fontSize: '3.5rem', fontWeight: '900', letterSpacing: '-2px' },
    mrp: { textDecoration: 'line-through', color: '#888', fontSize: '1rem' },
    discount: { color: '#ef4444', fontWeight: 'bold', fontSize: '1rem' },
    taxInfo: { fontSize: '0.85rem', color: '#666', marginBottom: '25px' },

    offersBlock: { background: 'rgba(255,255,255,0.03)', padding: '15px', borderRadius: '12px', marginBottom: '25px', display: 'flex', flexDirection: 'column', gap: '10px' },
    offerItem: { display: 'flex', alignItems: 'center', gap: '10px', fontSize: '0.9rem', color: '#ddd' },

    divider: { height: '1px', background: 'rgba(255,255,255,0.1)', margin: '30px 0' },

    deliveryBox: { background: '#0f172a', padding: '15px', borderRadius: '12px', border: '1px solid rgba(255,255,255,0.05)', maxWidth: '350px' },
    pincodeInput: { background: 'transparent', border: 'none', borderBottom: '1px solid var(--primary)', color: 'white', padding: '5px', width: '100%', outline: 'none', fontSize: '1rem' },
    checkBtn: { background: 'none', color: 'var(--primary)', border: 'none', fontWeight: 'bold', cursor: 'pointer', padding: '5px 10px' },

    featuresList: { display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px', marginBottom: '30px' },
    featureItem: { display: 'flex', alignItems: 'center', gap: '12px', color: '#ccc', fontSize: '0.95rem', fontWeight: 500 },

    actions: { display: 'flex', gap: '20px', marginTop: '30px', flexWrap: 'wrap' },
    qtyBox: { display: 'flex', alignItems: 'center', background: '#0f172a', borderRadius: '50px', padding: '5px', border: '1px solid rgba(255,255,255,0.1)' },
    qtyBtn: { width: '45px', height: '45px', borderRadius: '50%', border: 'none', background: 'transparent', color: '#fff', fontSize: '1.5rem', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' },
    qtyVal: { width: '40px', textAlign: 'center', fontWeight: 'bold', fontSize: '1.2rem' },
    addToCartBtn: { flex: 1, textTransform: 'uppercase', letterSpacing: '2px', fontWeight: '800', fontSize: '1rem', minWidth: '200px', borderRadius: '50px' },
    wishlistBtn: { width: '60px', borderRadius: '20px', background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', transition: '0.2s' },

    tabsSection: { marginTop: '100px', background: '#0a0a0a', padding: '40px', borderRadius: '30px', border: '1px solid rgba(255,255,255,0.05)' },
    tabsHeader: { display: 'flex', gap: '40px', borderBottom: '1px solid rgba(255,255,255,0.05)', marginBottom: '40px' },
    tabBtn: { background: 'none', border: 'none', padding: '15px 0', fontSize: '1.2rem', fontWeight: '700', cursor: 'pointer', transition: 'color 0.2s', letterSpacing: '1px' },

    tabContent: { minHeight: '300px' },
    descTab: { lineHeight: '1.8', color: '#ccc', fontSize: '1.05rem' },

    specsTab: {},
    specsGrid: { display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(350px, 1fr))', gap: '20px' },
    specRow: { display: 'flex', justifyContent: 'space-between', padding: '15px 20px', background: 'rgba(255,255,255,0.02)', borderRadius: '12px', border: '1px solid rgba(255,255,255,0.03)' },
    specLabel: { color: '#888', fontWeight: 500 },
    specValue: { fontWeight: '700', color: '#eee' },

    reviewsTab: { display: 'grid', gridTemplateColumns: '1fr', gap: '40px' },
    reviewSummary: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '3rem', background: 'rgba(255,255,255,0.02)', borderRadius: '24px', border: '1px solid rgba(255,255,255,0.05)' },
    bigRating: { fontSize: '5rem', fontWeight: '900', color: '#fbbf24', lineHeight: '1', marginBottom: '10px' },
    reviewForm: { background: '#0f172a', padding: '30px', borderRadius: '20px', border: '1px solid rgba(255,255,255,0.05)' },
    reviewInput: { width: '100%', background: 'rgba(0,0,0,0.3)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '10px', padding: '15px', color: 'white', outline: 'none' },
    reviewsList: { display: 'flex', flexDirection: 'column', gap: '20px' },
    reviewItem: { padding: '25px', background: '#0f172a', border: '1px solid rgba(255,255,255,0.05)', borderRadius: '20px' },
    reviewHeader: { display: 'flex', justifyContent: 'space-between', marginBottom: '15px', alignItems: 'flex-start' },
    reviewAvatar: { width: '40px', height: '40px', borderRadius: '50%', background: 'var(--grad-main)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 'bold' },
    reviewerName: { fontWeight: '700', fontSize: '1.1rem' },
    reviewComment: { color: '#ccc', lineHeight: '1.6', marginBottom: '10px' },

    relatedSection: { marginTop: '100px' },
    sectionTitle: { fontSize: '2rem', fontWeight: '900', marginBottom: '40px', letterSpacing: '1px' },
    relatedGrid: { display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '30px' },
    relatedCard: { background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.05)', borderRadius: '20px', overflow: 'hidden', textDecoration: 'none', color: 'white', transition: 'transform 0.3s' },
    relatedImage: { width: '100%', height: '100%', objectFit: 'cover' },
    relatedTitle: { fontSize: '1.2rem', fontWeight: '700', marginBottom: '5px' }
};

export default ProductDetails;
