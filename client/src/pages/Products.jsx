import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Search, Filter, ShoppingBag, Heart, LayoutGrid, List, ChevronDown, Sparkles, Plus, Trash2, Edit3, Loader2, Star, Check } from 'lucide-react';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';

const Products = () => {
    const { user } = useAuth();
    const { addToCart } = useCart();
    const { toggleWishlist, isInWishlist } = useWishlist();
    const navigate = useNavigate();
    const location = useLocation();

    // State
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [page, setPage] = useState(1);
    const [pages, setPages] = useState(1);
    const [totalCount, setTotalCount] = useState(0);
    const [viewMode, setViewMode] = useState('grid');
    const [isOpenMobileFilters, setIsOpenMobileFilters] = useState(false);

    // Filters State
    const [category, setCategory] = useState('All');
    const [searchQuery, setSearchQuery] = useState('');
    const [priceRange, setPriceRange] = useState([0, 500000]);
    const [sortBy, setSortBy] = useState('newest');
    const [rating, setRating] = useState(0);
    const [selectedBrands, setSelectedBrands] = useState([]);

    // Curated Lists
    const categoriesList = [
        { name: 'Electronics', subs: ['Mobiles', 'Laptops', 'TVs', 'Audio', 'Cameras'] },
        { name: 'Furniture', subs: ['Sofa', 'Bed', 'Chair', 'Table', 'Decor'] },
        { name: 'Fashion', subs: ['Watches', 'Jewelry', 'Apparel'] },
        { name: 'Smart Home', subs: [] }
    ];

    const luxuryBrands = ['Apple', 'Samsung', 'Sony', 'Bose', 'Herman Miller', 'Rolex', 'Gucci', 'Dyson', 'LG', 'OnePlus'];

    // Initial Load from URL
    useEffect(() => {
        const queryParams = new URLSearchParams(location.search);
        const cat = queryParams.get('cat') || 'All';
        const search = queryParams.get('search') || '';
        const p = Number(queryParams.get('pageNumber')) || 1;
        const sort = queryParams.get('sort') || 'newest';

        setCategory(cat);
        setSearchQuery(search);
        setPage(p);
        setSortBy(sort);
    }, [location.search]);

    // Fetch Products
    const fetchProducts = async () => {
        setLoading(true);
        try {
            const brandsQuery = selectedBrands.length > 0 ? `&brand=${selectedBrands.join(',')}` : ''; // Backend needs to support comma separated or single for this demo, usually simple backend supports one. Let's assume one for now or update backend. 
            // Actually my backend only supports one brand query param string. I should probably pick one or just not filter by multiple yet. 
            // Let's simplified filter by one brand if selected, or just ignore for now if multiple. 
            // Wait, I can iterate and send multiple params? No, standard express query parser takes last or array.
            // Let's stick to single brand selection for simplicity in this iteration, or Update backend to use $in.
            // I'll update backend logic later if needed. for now, let's send 'brand' matches one.
            const brandParam = selectedBrands.length > 0 ? `&brand=${selectedBrands[0]}` : '';

            const url = `/api/products?pageNumber=${page}&limit=12&cat=${category === 'All' ? '' : category}&search=${searchQuery}&minPrice=${priceRange[0]}&maxPrice=${priceRange[1]}&sort=${sortBy}&rating=${rating}${brandParam}`;

            const { data } = await axios.get(url);
            setProducts(data.products || []);
            setPages(data.pages || 1);
            setTotalCount(data.count || 0);
            setLoading(false);
        } catch (error) {
            console.error('Manifest Retrieval Failure:', error);
            setProducts([]);
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchProducts();
        // eslint-disable-next-line
    }, [page, category, searchQuery, sortBy, rating, selectedBrands, priceRange]); // Debounce priceRange in real app

    // Handlers
    const handleWishlist = (p) => toggleWishlist(p);

    const handleAddToCart = (p) => {
        if (p.hasVariants) {
            navigate(`/product/${p._id}`);
            return;
        }
        addToCart(p);
        alert('Added to Cart'); // Replace with toast ideally
    };

    const handleDelete = async (id) => {
        if (window.confirm('Are you certain you wish to remove this masterpiece?')) {
            try {
                await axios.delete(`/api/products/${id}`);
                setProducts(products.filter(p => p._id !== id));
            } catch (err) {
                alert('Anomalous error during removal.');
            }
        }
    };

    const handleBrandToggle = (brand) => {
        if (selectedBrands.includes(brand)) {
            setSelectedBrands(selectedBrands.filter(b => b !== brand));
        } else {
            setSelectedBrands([brand]); // Single select for now to match backend simple string match
        }
        setPage(1);
    };

    return (
        <div style={{ color: 'white', minHeight: '100vh', background: '#050505', paddingTop: '100px' }}>

            <div style={container}>
                {/* SIDEBAR FILTERS */}
                <aside style={sidebar} className={isOpenMobileFilters ? 'mobile-open' : ''}>
                    <div style={sidebarHeader}>
                        <h3 style={sectionTitle}><Filter size={18} /> FILTERS</h3>
                        <button className="mobile-only" onClick={() => setIsOpenMobileFilters(false)}><ChevronDown size={20} /></button>
                    </div>

                    {/* CATEGORIES */}
                    <div style={filterGroup}>
                        <h4 style={filterTitle}>COLLECTIONS</h4>
                        <ul style={filterList}>
                            <li style={category === 'All' ? activeFilterItem : filterItem} onClick={() => setCategory('All')}>All Collections</li>
                            {categoriesList.map((catGroup, idx) => (
                                <li key={idx} style={{ marginBottom: '0.5rem' }}>
                                    <div
                                        style={category === catGroup.name ? activeFilterItem : filterItem}
                                        onClick={() => setCategory(catGroup.name)}
                                    >
                                        {catGroup.name}
                                    </div>
                                    {/* Subcategories (Visual only for now if backend doesn't support sub-cat) */}
                                    {catGroup.subs.length > 0 && (
                                        <ul style={{ paddingLeft: '1.5rem', marginTop: '0.2rem', borderLeft: '1px solid rgba(255,255,255,0.1)' }}>
                                            {catGroup.subs.map(sub => (
                                                <li
                                                    key={sub}
                                                    style={category === sub ? { ...filterItem, color: 'var(--primary)', fontSize: '0.8rem' } : { ...filterItem, fontSize: '0.8rem' }}
                                                    onClick={() => setCategory(sub)}
                                                >
                                                    {sub}
                                                </li>
                                            ))}
                                        </ul>
                                    )}
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* PRICE RANGE */}
                    <div style={filterGroup}>
                        <h4 style={filterTitle}>PRICE RANGE</h4>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '1rem' }}>
                            <input
                                type="number"
                                value={priceRange[0]}
                                onChange={(e) => setPriceRange([Number(e.target.value), priceRange[1]])}
                                style={numInput}
                            />
                            <span style={{ opacity: 0.5 }}>-</span>
                            <input
                                type="number"
                                value={priceRange[1]}
                                onChange={(e) => setPriceRange([priceRange[0], Number(e.target.value)])}
                                style={numInput}
                            />
                        </div>
                        <input
                            type="range"
                            min="0"
                            max="1000000"
                            step="1000"
                            value={priceRange[1]}
                            onChange={(e) => setPriceRange([priceRange[0], Number(e.target.value)])}
                            style={{ width: '100%', accentColor: 'var(--primary)' }}
                        />
                    </div>

                    {/* RATING */}
                    <div style={filterGroup}>
                        <h4 style={filterTitle}>RATING</h4>
                        {[4, 3, 2, 1].map(r => (
                            <div key={r} style={checkboxRow} onClick={() => setRating(r === rating ? 0 : r)}>
                                <div style={r === rating ? activeRadio : radio}></div>
                                <div style={{ display: 'flex', color: '#fbbf24' }}>
                                    {[...Array(5)].map((_, i) => (
                                        <Star key={i} size={12} fill={i < r ? "#fbbf24" : "none"} style={{ opacity: i < r ? 1 : 0.2 }} />
                                    ))}
                                </div>
                                <span style={{ fontSize: '0.8rem', opacity: 0.7 }}>& Up</span>
                            </div>
                        ))}
                    </div>

                    {/* BRANDS */}
                    <div style={filterGroup}>
                        <h4 style={filterTitle}>BRANDS</h4>
                        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px' }}>
                            {luxuryBrands.map(brand => (
                                <button
                                    key={brand}
                                    onClick={() => handleBrandToggle(brand)}
                                    style={selectedBrands.includes(brand) ? activeBrandTag : brandTag}
                                >
                                    {brand}
                                </button>
                            ))}
                        </div>
                    </div>

                    {user?.isAdmin && (
                        <div style={filterGroup}>
                            <h4 style={filterTitle}>ADMIN CONTROLS</h4>
                            <button onClick={() => navigate('/products/create')} style={primaryBtnSmall}>+ NEW PRODUCT</button>
                        </div>
                    )}
                </aside>

                {/* MAIN CONTENT */}
                <main style={mainContent}>
                    {/* TOP BAR */}
                    <div style={topBar}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
                            <button className="mobile-only" onClick={() => setIsOpenMobileFilters(!isOpenMobileFilters)} style={iconBtn}>
                                <Filter size={20} />
                            </button>
                            <div>
                                <h1 style={pageTitle}>{category === 'All' ? 'ALL COLLECTIONS' : category}</h1>
                                <p style={resCount}>{totalCount} Results Found</p>
                            </div>
                        </div>

                        <div style={controls}>
                            <div style={viewToggle}>
                                <button onClick={() => setViewMode('grid')} style={viewMode === 'grid' ? activeView : inactiveView}><LayoutGrid size={18} /></button>
                                <button onClick={() => setViewMode('list')} style={viewMode === 'list' ? activeView : inactiveView}><List size={18} /></button>
                            </div>
                            <div style={sortWrapper}>
                                <select value={sortBy} onChange={(e) => setSortBy(e.target.value)} style={sortSelect}>
                                    <option value="newest">Newest Arrivals</option>
                                    <option value="price_asc">Price: Low to High</option>
                                    <option value="price_desc">Price: High to Low</option>
                                    <option value="popularity">Popularity</option>
                                </select>
                            </div>
                        </div>
                    </div>

                    {/* SEARCH TAGS */}
                    {searchQuery && (
                        <div style={{ marginBottom: '2rem', display: 'flex', gap: '10px', alignItems: 'center' }}>
                            <span style={{ opacity: 0.7 }}>Searching for:</span>
                            <span style={searchTag}>
                                {searchQuery} <X size={14} style={{ cursor: 'pointer' }} onClick={() => { setSearchQuery(''); navigate('/products'); }} />
                            </span>
                        </div>
                    )}

                    {/* GRID */}
                    {loading ? (
                        <div style={{ textAlign: 'center', padding: '10rem 0' }}>
                            <Loader2 className="spinning" size={40} color="var(--primary)" />
                        </div>
                    ) : (
                        <>
                            <div style={viewMode === 'grid' ? gridLayout : listLayout}>
                                <AnimatePresence mode='popLayout'>
                                    {products.map(p => (
                                        <motion.div
                                            layout
                                            key={p._id}
                                            initial={{ opacity: 0, scale: 0.95 }}
                                            animate={{ opacity: 1, scale: 1 }}
                                            exit={{ opacity: 0, scale: 0.95 }}
                                            className="glass-effect"
                                            style={viewMode === 'list' ? listCard : card}
                                        >
                                            <div style={viewMode === 'list' ? listImgWrapper : imgWrapper}>
                                                <img src={p.image} alt={p.name} style={img} />
                                                <div style={overlayActions}>
                                                    <button onClick={() => handleWishlist(p)} style={iconActionBtn}>
                                                        <Heart size={18} fill={isInWishlist(p._id) ? "#ef4444" : "none"} color={isInWishlist(p._id) ? "#ef4444" : "white"} />
                                                    </button>
                                                    <button onClick={() => handleAddToCart(p)} style={iconActionBtn}>
                                                        <ShoppingBag size={18} />
                                                    </button>
                                                </div>
                                            </div>

                                            <div style={content}>
                                                <div style={{ flex: 1 }}>
                                                    <p style={catLabel}>{p.category}</p>
                                                    <Link to={`/product/${p._id}`} style={prodName}>{p.name}</Link>

                                                    {viewMode === 'list' && (
                                                        <p style={{ marginTop: '0.5rem', opacity: 0.6, fontSize: '0.9rem', maxWidth: '600px' }}>
                                                            {p.description.substring(0, 150)}...
                                                        </p>
                                                    )}
                                                </div>

                                                <div style={priceRow}>
                                                    <span style={price}>
                                                        {p.hasVariants && <span style={{fontSize: '0.8rem', opacity: 0.7, marginRight: '5px'}}>From</span>}
                                                        ₹{p.price.toLocaleString()}
                                                    </span>
                                                    <div style={ratingBadge}>★ {p.rating}</div>
                                                </div>

                                                {user?.isAdmin && (
                                                    <div style={{ display: 'flex', gap: '10px', marginTop: '1rem' }}>
                                                        <button onClick={() => handleDelete(p._id)} style={{ ...iconActionBtn, background: 'rgba(239,68,68,0.2)' }}><Trash2 size={14} color="#ef4444" /></button>
                                                    </div>
                                                )}
                                            </div>
                                        </motion.div>
                                    ))}
                                </AnimatePresence>
                            </div>

                            {/* Pagination */}
                            {pages > 1 && (
                                <div style={pagination}>
                                    {[...Array(Math.min(pages, 20)).keys()].map(x => ( // Limit to 20 pages max for safety
                                        <button
                                            key={x + 1}
                                            onClick={() => setPage(x + 1)}
                                            style={page === x + 1 ? activePage : pageBtn}
                                        >
                                            {x + 1}
                                        </button>
                                    ))}
                                </div>
                            )}
                        </>
                    )}
                </main>
            </div>
        </div>
    );
};

// Styles
const container = { display: 'flex', maxWidth: '1600px', margin: '0 auto', padding: '2rem' };
const sidebar = { width: '280px', flexShrink: 0, paddingRight: '2rem', borderRight: '1px solid rgba(255,255,255,0.05)' };
const sidebarHeader = { display: 'flex', justifyContent: 'space-between', marginBottom: '2rem' };
const sectionTitle = { fontSize: '1rem', fontWeight: 900, display: 'flex', alignItems: 'center', gap: '10px', letterSpacing: '2px' };

const filterGroup = { marginBottom: '2.5rem' };
const filterTitle = { fontSize: '0.8rem', fontWeight: 800, opacity: 0.5, marginBottom: '1.2rem', letterSpacing: '1px' };
const filterList = { listStyle: 'none', padding: 0 };
const filterItem = { cursor: 'pointer', padding: '5px 0', opacity: 0.7, fontSize: '0.9rem', transition: '0.2s', ':hover': { opacity: 1, color: 'var(--primary)' } };
const activeFilterItem = { ...filterItem, opacity: 1, color: 'var(--primary)', fontWeight: 700 };

const numInput = { background: 'rgba(255,255,255,0.05)', border: '1px solid var(--border)', padding: '8px', borderRadius: '6px', color: 'white', width: '100%', fontSize: '0.8rem' };
const checkboxRow = { display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '10px', cursor: 'pointer' };
const radio = { width: '16px', height: '16px', borderRadius: '50%', border: '2px solid rgba(255,255,255,0.3)' };
const activeRadio = { ...radio, borderColor: 'var(--primary)', background: 'var(--primary)' };

const brandTag = { padding: '6px 12px', borderRadius: '20px', border: '1px solid rgba(255,255,255,0.1)', background: 'transparent', color: 'rgba(255,255,255,0.7)', fontSize: '0.75rem', cursor: 'pointer' };
const activeBrandTag = { ...brandTag, background: 'var(--primary)', color: 'white', borderColor: 'var(--primary)' };

const primaryBtnSmall = { width: '100%', padding: '10px', background: 'var(--primary)', border: 'none', borderRadius: '8px', color: 'white', fontWeight: 700, cursor: 'pointer' };

const mainContent = { flex: 1, paddingLeft: '2rem' };
const topBar = { display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: '3rem' };
const pageTitle = { fontSize: '2.5rem', fontWeight: 900 };
const resCount = { opacity: 0.5, fontSize: '0.9rem' };

const controls = { display: 'flex', gap: '1.5rem', alignItems: 'center' };
const viewToggle = { display: 'flex', background: 'rgba(255,255,255,0.05)', borderRadius: '8px', padding: '4px' };
const inactiveView = { background: 'transparent', border: 'none', padding: '8px', color: 'rgba(255,255,255,0.4)', cursor: 'pointer' };
const activeView = { ...inactiveView, background: 'rgba(255,255,255,0.1)', color: 'white', borderRadius: '6px' };
const sortWrapper = { position: 'relative' };
const sortSelect = { background: 'rgba(255,255,255,0.05)', border: '1px solid var(--border)', padding: '10px 15px', borderRadius: '8px', color: 'white', outline: 'none', cursor: 'pointer' };

const searchTag = { display: 'inline-flex', alignItems: 'center', gap: '8px', padding: '5px 15px', background: 'rgba(139, 92, 246, 0.2)', color: 'var(--primary)', borderRadius: '20px', fontSize: '0.9rem', border: '1px solid rgba(139, 92, 246, 0.3)' };

const gridLayout = { display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '2rem' };
const listLayout = { display: 'flex', flexDirection: 'column', gap: '2rem' };

const card = { borderRadius: '20px', overflow: 'hidden', border: '1px solid var(--border)', transition: '0.3s' };
const listCard = { ...card, display: 'flex', height: '200px' };

const imgWrapper = { position: 'relative', height: '280px', overflow: 'hidden' };
const listImgWrapper = { position: 'relative', width: '200px', height: '100%', flexShrink: 0 };
const img = { width: '100%', height: '100%', objectFit: 'cover' };

const overlayActions = { position: 'absolute', top: '10px', right: '10px', display: 'flex', flexDirection: 'column', gap: '8px' };
const iconActionBtn = { width: '35px', height: '35px', borderRadius: '50%', background: 'rgba(0,0,0,0.6)', backdropFilter: 'blur(5px)', border: '1px solid rgba(255,255,255,0.2)', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', transition: '0.2s' };

const content = { padding: '1.5rem', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', flex: 1 };
const catLabel = { fontSize: '0.7rem', fontWeight: 900, color: 'var(--primary)', letterSpacing: '1px', textTransform: 'uppercase', marginBottom: '5px' };
const prodName = { fontSize: '1.2rem', fontWeight: 800, color: 'white', textDecoration: 'none', lineHeight: '1.2' };
const priceRow = { display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '1rem' };
const price = { fontSize: '1.3rem', fontWeight: 900 };
const ratingBadge = { fontSize: '0.75rem', fontWeight: 700, background: 'rgba(255,255,255,0.1)', padding: '4px 8px', borderRadius: '4px', color: '#fbbf24' };

const pagination = { display: 'flex', justifyContent: 'center', gap: '10px', marginTop: '4rem' };
const pageBtn = { width: '40px', height: '40px', borderRadius: '10px', border: '1px solid var(--border)', background: 'transparent', color: 'white', cursor: 'pointer', fontWeight: 700 };
const activePage = { ...pageBtn, background: 'var(--primary)', borderColor: 'var(--primary)' };

const iconBtn = { background: 'none', border: 'none', color: 'white', cursor: 'pointer' };

export default Products;
