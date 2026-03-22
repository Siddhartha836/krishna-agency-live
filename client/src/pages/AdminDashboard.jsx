import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
    Users, ShoppingBag, Package, TrendingUp, CheckCircle, XCircle,
    MoreVertical, Edit3, Trash2, Plus, Search, Filter, ChevronRight,
    Loader, AlertCircle, LogOut, ArrowUpRight
} from 'lucide-react';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';
import { useNavigate, Link } from 'react-router-dom';

const AdminDashboard = () => {
    const { user, logout } = useAuth();
    const navigate = useNavigate();
    const [activeTab, setActiveTab] = useState('dashboard');
    const [stats, setStats] = useState(null);
    const [loading, setLoading] = useState(true);

    // Advanced Editing State
    const [editingProduct, setEditingProduct] = useState(null);

    // Data States
    const [products, setProducts] = useState([]);
    const [orders, setOrders] = useState([]);
    const [users, setUsers] = useState([]);

    // Fetch Dashboard Stats
    useEffect(() => {
        const fetchStats = async () => {
            try {
                const config = { headers: { Authorization: `Bearer ${user.token}` } };
                const { data } = await axios.get('/api/dashboard', config);
                setStats(data);
                setLoading(false);
            } catch (err) {
                console.error(err);
                setLoading(false);
            }
        };
        fetchStats();
    }, [user]);

    // Fetch Tab Data
    useEffect(() => {
        if (activeTab === 'products') fetchProducts();
        if (activeTab === 'orders') fetchOrders();
        if (activeTab === 'users') fetchUsers();
    }, [activeTab]);

    const fetchProducts = async () => {
        try {
            const { data } = await axios.get('/api/products');
            setProducts(data.products || data); // Handle pagination or array
        } catch (err) { console.error(err); }
    };

    const fetchOrders = async () => {
        try {
            const config = { headers: { Authorization: `Bearer ${user.token}` } };
            const { data } = await axios.get('/api/orders', config);
            setOrders(data);
        } catch (err) { console.error(err); }
    };

    const fetchUsers = async () => {
        try {
            const config = { headers: { Authorization: `Bearer ${user.token}` } };
            const { data } = await axios.get('/api/users', config);
            setUsers(data);
        } catch (err) { console.error(err); }
    };

    // Actions
    const createProductHandler = async () => {
        if (!window.confirm('Create a new product?')) return;
        try {
            const config = { headers: { Authorization: `Bearer ${user.token}` } };
            const { data } = await axios.post('/api/products', {}, config);
            setEditingProduct(data); // Open in editor immediately
        } catch (err) { alert(err.response?.data?.message || 'Error creating product'); }
    };

    const saveProductHandler = async () => {
        try {
            const config = { headers: { Authorization: `Bearer ${user.token}` } };
            await axios.put(`/api/products/${editingProduct._id}`, editingProduct, config);
            setEditingProduct(null);
            fetchProducts();
            alert('Product updated successfully!');
        } catch (err) { alert(err.response?.data?.message || 'Update failed'); }
    };

    const deleteProductHandler = async (id) => {
        if (!window.confirm('Are you sure you want to delete this product?')) return;
        try {
            const config = { headers: { Authorization: `Bearer ${user.token}` } };
            await axios.delete(`/api/products/${id}`, config);
            fetchProducts();
        } catch (err) { alert('Delete failed'); }
    };

    const deleteUserHandler = async (id) => {
        if (!window.confirm('Are you sure you want to delete this user?')) return;
        try {
            const config = { headers: { Authorization: `Bearer ${user.token}` } };
            await axios.delete(`/api/users/${id}`, config);
            fetchUsers();
        } catch (err) { alert('Delete failed'); }
    };

    const toggleBlockUser = async (userToUpdate) => {
        try {
            const config = { headers: { Authorization: `Bearer ${user.token}` } };
            await axios.put(`/api/users/${userToUpdate._id}`, { isBlocked: !userToUpdate.isBlocked }, config);
            fetchUsers();
        } catch (err) { alert('Update failed'); }
    };

    const handleLogout = () => {
        logout();
        navigate('/');
    };

    if (loading) return <div style={styles.loadingContainer}><Loader className="spin" size={40} color="var(--primary)" /></div>;

    return (
        <div style={styles.container}>
            {/* Sidebar */}
            <div style={styles.sidebar}>
                <h2 style={styles.logo}>ADMIN<span style={{ color: 'var(--primary)' }}>Panel</span></h2>
                <nav style={styles.nav}>
                    <button style={activeTab === 'dashboard' ? styles.navItemActive : styles.navItem} onClick={() => setActiveTab('dashboard')}>
                        <TrendingUp size={20} /> Dashboard
                    </button>
                    <button style={activeTab === 'products' ? styles.navItemActive : styles.navItem} onClick={() => setActiveTab('products')}>
                        <ShoppingBag size={20} /> Products
                    </button>
                    <button style={activeTab === 'orders' ? styles.navItemActive : styles.navItem} onClick={() => setActiveTab('orders')}>
                        <Package size={20} /> Orders
                    </button>
                    <button style={activeTab === 'users' ? styles.navItemActive : styles.navItem} onClick={() => setActiveTab('users')}>
                        <Users size={20} /> Users
                    </button>
                    <button style={styles.navItem} onClick={() => navigate('/admin/banners')}>
                        <Sparkles size={20} /> Banners
                    </button>
                </nav>
                <div style={styles.bottomNav}>
                    <button onClick={handleLogout} style={styles.logoutBtn}><LogOut size={20} /> Logout</button>
                </div>
            </div>

            {/* Main Content */}
            <div style={styles.main}>
                <header style={styles.header}>
                    <div>
                        <h1 style={styles.pageTitle}>{activeTab.charAt(0).toUpperCase() + activeTab.slice(1)}</h1>
                        <p style={{ color: '#888' }}>Welcome back, {user?.name}</p>
                    </div>
                </header>

                <div style={styles.content}>
                    {activeTab === 'dashboard' && stats && (
                        <>
                            <div style={styles.statsGrid}>
                                <div style={styles.statCard}>
                                    <div style={styles.statIcon}><Users size={24} color="#60a5fa" /></div>
                                    <div><p style={styles.statLabel}>Total Users</p><h3 style={styles.statValue}>{stats.usersCount}</h3></div>
                                </div>
                                <div style={styles.statCard}>
                                    <div style={styles.statIcon}><ShoppingBag size={24} color="#a78bfa" /></div>
                                    <div><p style={styles.statLabel}>Products</p><h3 style={styles.statValue}>{stats.productsCount}</h3></div>
                                </div>
                                <div style={styles.statCard}>
                                    <div style={styles.statIcon}><Package size={24} color="#34d399" /></div>
                                    <div><p style={styles.statLabel}>Orders</p><h3 style={styles.statValue}>{stats.ordersCount}</h3></div>
                                </div>
                                <div style={styles.statCard}>
                                    <div style={styles.statIcon}><TrendingUp size={24} color="#fbbf24" /></div>
                                    <div><p style={styles.statLabel}>Revenue</p><h3 style={styles.statValue}>₹{stats.totalSales.toLocaleString()}</h3></div>
                                </div>
                            </div>

                            <div style={styles.recentOrders}>
                                <h3 style={styles.sectionTitle}>Recent Orders</h3>
                                <div style={styles.tableWrapper}>
                                    <table style={styles.table}>
                                        <thead>
                                            <tr>
                                                <th style={styles.th}>ID</th>
                                                <th style={styles.th}>User</th>
                                                <th style={styles.th}>Date</th>
                                                <th style={styles.th}>Total</th>
                                                <th style={styles.th}>Status</th>
                                            </tr>
                                        </thead>
                                        <tbody>
                                            {stats.recentOrders.map(order => (
                                                <tr key={order._id} style={styles.tr}>
                                                    <td style={styles.td}>#{order._id.substring(20, 24)}</td>
                                                    <td style={styles.td}>{order.user?.name || 'Unknown'}</td>
                                                    <td style={styles.td}>{new Date(order.createdAt).toLocaleDateString()}</td>
                                                    <td style={styles.td}>₹{order.totalPrice}</td>
                                                    <td style={styles.td}>
                                                        <span style={{ ...styles.badge, background: order.isPaid ? 'rgba(34, 197, 94, 0.2)' : 'rgba(239, 68, 68, 0.2)', color: order.isPaid ? '#22c55e' : '#ef4444' }}>
                                                            {order.orderStatus}
                                                        </span>
                                                    </td>
                                                </tr>
                                            ))}
                                        </tbody>
                                    </table>
                                </div>
                            </div>
                        </>
                    )}

                    {activeTab === 'products' && (
                        <>
                            {editingProduct ? (
                                <div style={styles.editorContainer}>
                                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
                                        <h2 style={{ fontSize: '1.5rem', fontWeight: 800 }}>Product Matrix Configurator</h2>
                                        <div style={{ display: 'flex', gap: '10px' }}>
                                            <button onClick={() => setEditingProduct(null)} style={styles.secondaryBtn}>Cancel</button>
                                            <button onClick={saveProductHandler} style={styles.primaryBtn}>Save Matrix</button>
                                        </div>
                                    </div>
                                    
                                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
                                        <div style={styles.editSection}>
                                            <h3 style={styles.sectionTitle}>Basic Architecture</h3>
                                            <input placeholder="Product Name" style={styles.editInput} value={editingProduct.name} onChange={e => setEditingProduct({...editingProduct, name: e.target.value})} />
                                            <input placeholder="Image URL" style={styles.editInput} value={editingProduct.image} onChange={e => setEditingProduct({...editingProduct, image: e.target.value})} />
                                            <div style={{ display: 'flex', gap: '10px' }}>
                                                <input placeholder="Brand" style={styles.editInput} value={editingProduct.brand} onChange={e => setEditingProduct({...editingProduct, brand: e.target.value})} />
                                                <input placeholder="Category" style={styles.editInput} value={editingProduct.category} onChange={e => setEditingProduct({...editingProduct, category: e.target.value})} />
                                            </div>
                                            <textarea placeholder="Description" style={{ ...styles.editInput, minHeight: '100px' }} value={editingProduct.description} onChange={e => setEditingProduct({...editingProduct, description: e.target.value})} />
                                            <div style={{ display: 'flex', gap: '10px' }}>
                                                <input type="number" placeholder="Price" style={styles.editInput} value={editingProduct.price} onChange={e => setEditingProduct({...editingProduct, price: Number(e.target.value)})} />
                                                <input type="number" placeholder="MRP" style={styles.editInput} value={editingProduct.mrp || ''} onChange={e => setEditingProduct({...editingProduct, mrp: Number(e.target.value)})} />
                                                <input type="number" placeholder="Base Stock" title="Base Stock" style={styles.editInput} value={editingProduct.countInStock} onChange={e => setEditingProduct({...editingProduct, countInStock: Number(e.target.value)})} />
                                            </div>
                                        </div>

                                        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                                            <div style={styles.editSection}>
                                                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                                                    <h3 style={styles.sectionTitle}>Technical Specifications (Details)</h3>
                                                    <button 
                                                        onClick={() => setEditingProduct({...editingProduct, details: [...(editingProduct.details || []), { label: '', val: '' }] })}
                                                        style={styles.addSmallBtn}
                                                    >+ Add Row</button>
                                                </div>
                                                {(editingProduct.details || []).map((det, i) => (
                                                    <div key={i} style={{ display: 'flex', gap: '10px', marginBottom: '10px' }}>
                                                        <input placeholder="Label (e.g. RAM)" style={{...styles.editInput, flex: 1}} value={det.label} onChange={e => {
                                                            const newD = [...editingProduct.details];
                                                            newD[i].label = e.target.value;
                                                            setEditingProduct({...editingProduct, details: newD});
                                                        }} />
                                                        <input placeholder="Value" style={{...styles.editInput, flex: 2}} value={det.val} onChange={e => {
                                                            const newD = [...editingProduct.details];
                                                            newD[i].val = e.target.value;
                                                            setEditingProduct({...editingProduct, details: newD});
                                                        }} />
                                                        <button 
                                                            onClick={() => setEditingProduct({...editingProduct, details: editingProduct.details.filter((_, idx) => idx !== i)})}
                                                            style={{ border: 'none', background: 'none', color: '#ef4444', cursor: 'pointer' }}
                                                        ><XCircle size={18} /></button>
                                                    </div>
                                                ))}
                                            </div>

                                            <div style={styles.editSection}>
                                                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                                    <h3 style={styles.sectionTitle}>Multi-Variant Configuration</h3>
                                                    <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                                                        <span style={{ fontSize: '0.8rem', color: '#888' }}>Has Variants?</span>
                                                        <input type="checkbox" checked={editingProduct.hasVariants || false} onChange={e => setEditingProduct({...editingProduct, hasVariants: e.target.checked})} style={{ width: '18px', height: '18px', accentColor: 'var(--primary)' }} />
                                                    </div>
                                                </div>
                                                {editingProduct.hasVariants && (
                                                    <>
                                                        <button 
                                                            onClick={() => setEditingProduct({...editingProduct, variants: [...(editingProduct.variants || []), { attributes: { Color: '' }, price: 0, mrp: 0, countInStock: 0 }] })}
                                                            style={{ ...styles.addSmallBtn, marginBottom: '15px' }}
                                                        >+ Add Variant SKUs</button>
                                                        {(editingProduct.variants || []).map((v, i) => (
                                                            <div key={i} style={{ padding: '15px', background: 'rgba(255,255,255,0.02)', border: '1px solid rgba(255,255,255,0.05)', borderRadius: '10px', marginBottom: '10px' }}>
                                                                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                                                                    <div style={{ fontWeight: 800, color: 'var(--primary)' }}>SKU #{i+1}</div>
                                                                    <button 
                                                                        onClick={() => setEditingProduct({...editingProduct, variants: editingProduct.variants.filter((_, idx) => idx !== i)})}
                                                                        style={{ border: 'none', background: 'none', color: '#ef4444', cursor: 'pointer' }}
                                                                    ><XCircle size={18} /></button>
                                                                </div>
                                                                <div style={{ display: 'flex', gap: '10px', marginTop: '10px', flexWrap: 'wrap' }}>
                                                                    <div style={{flex: 1, minWidth: '100px'}}>
                                                                        <label style={{ fontSize: '0.7rem', color: '#888' }}>Attributes JSON</label>
                                                                        <textarea 
                                                                            style={{...styles.editInput, height: '40px', fontSize: '0.8rem'}}
                                                                            value={JSON.stringify(v.attributes || {})}
                                                                            onChange={e => {
                                                                                try {
                                                                                    const attr = JSON.parse(e.target.value);
                                                                                    const newV = [...editingProduct.variants];
                                                                                    newV[i].attributes = attr;
                                                                                    setEditingProduct({...editingProduct, variants: newV});
                                                                                } catch(ex) { /* Do nothing on parse err */ }
                                                                            }}
                                                                            title='Format must be valid JSON like {"Color": "Red", "Size": "M"}'
                                                                        />
                                                                    </div>
                                                                    <div style={{flex: 1, minWidth: '80px'}}>
                                                                        <label style={{ fontSize: '0.7rem', color: '#888' }}>Price</label>
                                                                        <input type="number" style={styles.editInput} value={v.price} onChange={e => {
                                                                            const newV = [...editingProduct.variants]; newV[i].price = Number(e.target.value); setEditingProduct({...editingProduct, variants: newV});
                                                                        }} />
                                                                    </div>
                                                                    <div style={{flex: 1, minWidth: '80px'}}>
                                                                        <label style={{ fontSize: '0.7rem', color: '#888' }}>MRP</label>
                                                                        <input type="number" style={styles.editInput} value={v.mrp} onChange={e => {
                                                                            const newV = [...editingProduct.variants]; newV[i].mrp = Number(e.target.value); setEditingProduct({...editingProduct, variants: newV});
                                                                        }} />
                                                                    </div>
                                                                    <div style={{flex: 1, minWidth: '80px'}}>
                                                                        <label style={{ fontSize: '0.7rem', color: '#888' }}>Stock</label>
                                                                        <input type="number" style={styles.editInput} value={v.countInStock} onChange={e => {
                                                                            const newV = [...editingProduct.variants]; newV[i].countInStock = Number(e.target.value); setEditingProduct({...editingProduct, variants: newV});
                                                                        }} />
                                                                    </div>
                                                                </div>
                                                            </div>
                                                        ))}
                                                    </>
                                                )}
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            ) : (
                                <>
                                    <div style={styles.toolbar}>
                                        <button onClick={createProductHandler} style={styles.primaryBtn}><Plus size={18} /> Add Product Manifest</button>
                                    </div>
                                    <div style={styles.gridList}>
                                        {Array.isArray(products) && products.map(product => (
                                            <div key={product._id} style={styles.productCard}>
                                                <img src={product.image} alt={product.name} style={styles.productThumb} />
                                                <div style={{ padding: '15px' }}>
                                                    <h4 style={styles.productTitle}>{product.name}</h4>
                                                    <p style={{ color: '#888', fontSize: '0.9rem' }}>₹{product.price}</p>
                                                    <div style={styles.cardActions}>
                                                        {/* Replaced generic Link with setEditingProduct */}
                                                        <button onClick={() => setEditingProduct(product)} style={styles.iconBtn}><Edit3 size={16} /></button>
                                                        <button onClick={() => deleteProductHandler(product._id)} style={{ ...styles.iconBtn, color: '#ef4444' }}><Trash2 size={16} /></button>
                                                    </div>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </>
                            )}
                        </>
                    )}

                    {activeTab === 'orders' && (
                        <div style={styles.tableWrapper}>
                            <table style={styles.table}>
                                <thead>
                                    <tr>
                                        <th style={styles.th}>ID</th>
                                        <th style={styles.th}>User</th>
                                        <th style={styles.th}>Date</th>
                                        <th style={styles.th}>Total</th>
                                        <th style={styles.th}>Paid</th>
                                        <th style={styles.th}>Delivered</th>
                                        <th style={styles.th}>Actions</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {orders.map(order => (
                                        <tr key={order._id} style={styles.tr}>
                                            <td style={styles.td}>{order._id}</td>
                                            <td style={styles.td}>{order.user && order.user.name}</td>
                                            <td style={styles.td}>{order.createdAt.substring(0, 10)}</td>
                                            <td style={styles.td}>₹{order.totalPrice}</td>
                                            <td style={styles.td}>{order.isPaid ? <CheckCircle size={16} color="green" /> : <XCircle size={16} color="red" />}</td>
                                            <td style={styles.td}>{order.isDelivered ? <CheckCircle size={16} color="green" /> : <XCircle size={16} color="red" />}</td>
                                            <td style={styles.td}>
                                                <Link to={`/order/${order._id}`} style={styles.linkBtn}>Details</Link>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    )}

                    {activeTab === 'users' && (
                        <div style={styles.tableWrapper}>
                            <table style={styles.table}>
                                <thead>
                                    <tr>
                                        <th style={styles.th}>ID</th>
                                        <th style={styles.th}>Name</th>
                                        <th style={styles.th}>Email</th>
                                        <th style={styles.th}>Admin</th>
                                        <th style={styles.th}>Blocked</th>
                                        <th style={styles.th}>Actions</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {users.map(u => (
                                        <tr key={u._id} style={styles.tr}>
                                            <td style={styles.td}>{u._id}</td>
                                            <td style={styles.td}>{u.name}</td>
                                            <td style={styles.td}><a href={`mailto:${u.email}`} style={{ color: 'var(--primary)' }}>{u.email}</a></td>
                                            <td style={styles.td}>{u.isAdmin ? <CheckCircle size={16} color="green" /> : <XCircle size={16} color="red" />}</td>
                                            <td style={styles.td}>
                                                <button onClick={() => toggleBlockUser(u)} style={{ background: 'none', border: 'none', cursor: 'pointer' }}>
                                                    {u.isBlocked ? <CheckCircle size={16} color="red" /> : <XCircle size={16} color="green" />}
                                                </button>
                                            </td>
                                            <td style={styles.td}>
                                                <button onClick={() => deleteUserHandler(u._id)} style={styles.iconBtn}><Trash2 size={16} color="#ef4444" /></button>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

const styles = {
    loadingContainer: { display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100vh', background: '#050505' },
    container: { display: 'flex', minHeight: '100vh', background: '#050505', color: '#fff' },
    sidebar: { width: '250px', background: '#0f172a', borderRight: '1px solid rgba(255,255,255,0.05)', padding: '20px', display: 'flex', flexDirection: 'column' },
    logo: { fontSize: '1.5rem', fontWeight: 'bold', marginBottom: '40px', letterSpacing: '1px' },
    nav: { display: 'flex', flexDirection: 'column', gap: '10px', flex: 1 },
    navItem: { display: 'flex', alignItems: 'center', gap: '12px', padding: '12px 15px', color: '#94a3b8', background: 'transparent', border: 'none', borderRadius: '10px', cursor: 'pointer', transition: 'all 0.2s', fontSize: '0.95rem' },
    navItemActive: { display: 'flex', alignItems: 'center', gap: '12px', padding: '12px 15px', color: '#fff', background: 'var(--primary)', border: 'none', borderRadius: '10px', cursor: 'pointer', fontWeight: '600' },
    bottomNav: { borderTop: '1px solid rgba(255,255,255,0.1)', paddingTop: '20px' },
    logoutBtn: { display: 'flex', alignItems: 'center', gap: '10px', color: '#ef4444', background: 'rgba(239, 68, 68, 0.1)', border: 'none', padding: '10px', borderRadius: '8px', cursor: 'pointer', width: '100%' },

    main: { flex: 1, overflowY: 'auto' },
    header: { padding: '30px 40px', borderBottom: '1px solid rgba(255,255,255,0.05)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' },
    pageTitle: { fontSize: '2rem', fontWeight: '800' },
    content: { padding: '40px' },

    statsGrid: { display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '20px', marginBottom: '40px' },
    statCard: { background: 'rgba(255,255,255,0.03)', padding: '25px', borderRadius: '16px', border: '1px solid rgba(255,255,255,0.05)', display: 'flex', alignItems: 'center', gap: '20px' },
    statIcon: { padding: '15px', background: 'rgba(255,255,255,0.05)', borderRadius: '12px' },
    statLabel: { color: '#888', fontSize: '0.9rem', marginBottom: '5px' },
    statValue: { fontSize: '1.8rem', fontWeight: 'bold' },

    recentOrders: { background: 'rgba(255,255,255,0.02)', padding: '25px', borderRadius: '20px', border: '1px solid rgba(255,255,255,0.05)' },
    sectionTitle: { fontSize: '1.2rem', fontWeight: 'bold', marginBottom: '20px' },
    tableWrapper: { overflowX: 'auto' },
    table: { width: '100%', borderCollapse: 'collapse', fontSize: '0.95rem' },
    th: { textAlign: 'left', padding: '15px', color: '#888', borderBottom: '1px solid rgba(255,255,255,0.1)' },
    tr: { borderBottom: '1px solid rgba(255,255,255,0.05)' },
    td: { padding: '15px', color: '#ccc' },
    badge: { padding: '4px 10px', borderRadius: '20px', fontSize: '0.75rem', fontWeight: 'bold' },

    toolbar: { display: 'flex', justifyContent: 'flex-end', marginBottom: '20px' },
    primaryBtn: { display: 'flex', alignItems: 'center', gap: '8px', background: 'var(--primary)', color: '#fff', border: 'none', padding: '10px 20px', borderRadius: '10px', cursor: 'pointer', fontWeight: 'bold' },
    secondaryBtn: { background: 'transparent', border: '1px solid #444', color: '#ccc', padding: '10px 20px', borderRadius: '10px', cursor: 'pointer', fontWeight: 'bold' },
    addSmallBtn: { background: 'rgba(255,255,255,0.05)', border: '1px dashed rgba(255,255,255,0.2)', color: '#aaa', padding: '5px 15px', borderRadius: '6px', cursor: 'pointer', fontSize: '0.8rem' },

    editorContainer: { background: 'rgba(255,255,255,0.02)', padding: '30px', borderRadius: '20px', border: '1px solid rgba(255,255,255,0.05)' },
    editSection: { background: '#0f172a', padding: '20px', borderRadius: '15px', border: '1px solid rgba(255,255,255,0.05)' },
    editInput: { width: '100%', padding: '12px', background: '#050505', border: '1px solid #333', color: '#fff', borderRadius: '8px', fontSize: '0.95rem', outline: 'none', marginBottom: '10px' },

    gridList: { display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))', gap: '20px' },
    productCard: { background: '#0f172a', borderRadius: '12px', overflow: 'hidden', border: '1px solid rgba(255,255,255,0.05)' },
    productThumb: { width: '100%', height: '180px', objectFit: 'cover' },
    productTitle: { fontSize: '1rem', fontWeight: 'bold', marginBottom: '5px', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' },
    cardActions: { display: 'flex', gap: '10px', marginTop: '10px' },
    iconBtn: { padding: '8px', background: 'rgba(255,255,255,0.05)', borderRadius: '8px', color: '#fff', border: 'none', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' },
    linkBtn: { padding: '6px 12px', background: 'rgba(255,255,255,0.05)', borderRadius: '6px', color: '#fff', textDecoration: 'none', fontSize: '0.8rem' }
};

export default AdminDashboard;
