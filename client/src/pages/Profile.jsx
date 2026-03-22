import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useAuth } from '../context/AuthContext';
import axios from 'axios';
import {
    User, Package, Settings, ShieldCheck,
    CreditCard, MapPin, LogOut, ArrowRight,
    Award, Star, Loader2, Fingerprint
} from 'lucide-react';
import { Link } from 'react-router-dom';

const Profile = () => {
    const { user, logout } = useAuth();
    const [profileData, setProfileData] = useState(null);
    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(true);
    const [activeTab, setActiveTab] = useState('ACQUISITIONS');
    const [updateLoading, setUpdateLoading] = useState(false);
    const [formData, setFormData] = useState({ name: '', email: '', phone: '', avatar: '', password: '' });
    const [addresses, setAddresses] = useState([]);
    const [newAddress, setNewAddress] = useState({ street: '', city: '', state: '', zipCode: '', country: 'India', isDefault: false });
    const [addressLoading, setAddressLoading] = useState(false);

    useEffect(() => {
        const fetchProfile = async () => {
            try {
                const [profileRes, ordersRes] = await Promise.all([
                    axios.get('/api/users/profile'),
                    axios.get('/api/orders/myorders')
                ]);
                setProfileData(profileRes.data);
                setAddresses(profileRes.data.addresses || []);
                setOrders(ordersRes.data);
                setFormData({
                    name: profileRes.data.name,
                    email: profileRes.data.email,
                    phone: profileRes.data.phone || '',
                    avatar: profileRes.data.avatar || '',
                    password: ''
                });
            } catch (err) {
                console.error('Profile/Orders Manifest Retrieval Failure:', err);
            } finally {
                setLoading(false);
            }
        };
        if (user) fetchProfile();
    }, [user]);

    const handleUpdate = async (e) => {
        e.preventDefault();
        setUpdateLoading(true);
        try {
            const { data } = await axios.put('/api/users/profile', formData);
            setProfileData(data);
            alert('IDENTITY MUTATION SUCCESSFUL');
        } catch (err) {
            alert('MUTATION FAILED: ' + (err.response?.data?.message || err.message));
        } finally {
            setUpdateLoading(false);
        }
    };

    const handleAddAddress = async (e) => {
        e.preventDefault();
        setAddressLoading(true);
        try {
            const { data } = await axios.post('/api/users/address', newAddress);
            setAddresses(data);
            setNewAddress({ street: '', city: '', state: '', zipCode: '', country: 'India', isDefault: false });
            alert('LOGISTICS NODE ESTABLISHED');
        } catch (err) {
            alert('NODE CREATION FAILED: ' + (err.response?.data?.message || err.message));
        } finally {
            setAddressLoading(false);
        }
    };

    const handleRemoveAddress = async (id) => {
        if (!window.confirm('Confirm node termination?')) return;
        try {
            const { data } = await axios.delete(`/api/users/address/${id}`);
            setAddresses(data);
        } catch (err) {
            alert('TERMINATION FAILED');
        }
    };

    if (!user) return <div style={{ padding: '200px 8%', textAlign: 'center' }}><h2>AUTHENTICATION REQUIRED</h2><p>Please enter the hub to view your curator profile.</p></div>;

    if (loading) return <div style={{ padding: '200px 8%', textAlign: 'center' }}><Loader2 className="spinning" /><h2>SYNCHRONIZING IDENTITY...</h2></div>;

    const displayUser = profileData || user;

    return (
        <div style={{ color: 'white', padding: '150px 8% 10rem' }}>
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                {/* Profile Header */}
                <header style={profileHeader}>
                    <div style={userOrbLarge}>
                        {displayUser.avatar ? (
                            <img src={displayUser.avatar} style={{ width: '100%', height: '100%', borderRadius: '50%', objectFit: 'cover' }} alt="Avatar" />
                        ) : (
                            <span style={{ fontSize: '3rem' }}>{displayUser.name.charAt(0)}</span>
                        )}
                        <div style={premiumRing}></div>
                    </div>
                    <div style={headerText}>
                        <div style={badgeRow}>
                            <div style={eliteBadge}><Award size={12} /> {displayUser.isAdmin ? 'SYSTEM ARCHITECT' : 'PLATINUM MEMBER'}</div>
                            <div style={sinceTag}>ACTIVE SESSION: {displayUser.activeSessionId || 'QUANTUM_PRIMARY'}</div>
                        </div>
                        <h1 style={userName}>{displayUser.name.toUpperCase()}</h1>
                        <p style={userEmail}>{displayUser.email} • {displayUser.phone || 'REGISTRY PENDING'}</p>
                    </div>
                </header>

                <div style={profileGrid}>
                    {/* Navigation Matrix */}
                    <div style={navMatrix}>
                        {[
                            { icon: <Package size={20} />, label: "ACQUISITIONS" },
                            { icon: <Fingerprint size={20} />, label: "IDENTITY VAULT" },
                            { icon: <Star size={20} />, label: "GOLD POINTS LEDGER" },
                            { icon: <MapPin size={20} />, label: "LOGISTICS NODES" },
                            { icon: <ShieldCheck size={20} />, label: "SECURITY PROTOCOLS" }
                        ].map((item, i) => (
                            <div
                                key={i}
                                onClick={() => setActiveTab(item.label)}
                                style={activeTab === item.label ? activeNavItem : navItem}
                            >
                                <div style={activeTab === item.label ? activeIconBox : iconBox}>{item.icon}</div>
                                <span>{item.label}</span>
                                {activeTab === item.label && <ArrowRight size={16} style={{ marginLeft: 'auto' }} />}
                            </div>
                        ))}
                        <button onClick={logout} style={logoutBtn}><LogOut size={20} /> TERMINATE DISCOURSE</button>
                    </div>

                    {/* Content Hub */}
                    <div style={contentHub}>
                        <div className="glass-effect" style={statGrid}>
                            <div style={statCard}>
                                <p style={statLabel}>COLLECTION VALUE</p>
                                <h3 style={statVal}>Elite</h3>
                            </div>
                            <div style={statCard}>
                                <p style={statLabel}>CURATOR STATUS</p>
                                <h3 style={statVal}>Verified</h3>
                            </div>
                            <div style={statCard}>
                                <p style={statLabel}>KA GOLD POINTS</p>
                                <h3 style={statVal}>9,200</h3>
                            </div>
                        </div>

                        {activeTab === 'ACQUISITIONS' && (
                            <>
                                <h2 style={sectionHead}>RECENT ACQUISITIONS</h2>
                                <div style={orderTimeline}>
                                    {orders.length === 0 ? (
                                        <div className="glass-effect" style={emptyOrder}>
                                            <div style={lockIcon}><Fingerprint size={40} opacity={0.2} /></div>
                                            <p>No acquisitions detected in this quantum session.</p>
                                            <Link to="/products" className="btn-primary" style={{ marginTop: '2rem', padding: '15px 30px' }}>START CURATING <ArrowRight size={16} /></Link>
                                        </div>
                                    ) : (
                                        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                                            {orders.map((order) => (
                                                <motion.div
                                                    key={order._id}
                                                    whileHover={{ x: 10 }}
                                                    className="glass-effect"
                                                    style={orderCard}
                                                >
                                                    <div style={orderStatusRow}>
                                                        <span style={orderId}>MANIFEST #{order._id.slice(-8).toUpperCase()}</span>
                                                        <div style={orderBadges}>
                                                            <span style={order.isPaid ? paidBadge : unpaidBadge}>{order.isPaid ? 'AUTHENTICATED' : 'SETTLEMENT PENDING'}</span>
                                                            <span style={order.isDelivered ? deliveredBadge : shippingBadge}>{order.isDelivered ? 'DELIVERED' : 'LOGISTICS ACTIVE'}</span>
                                                        </div>
                                                    </div>
                                                    <div style={orderMainRow}>
                                                        <div style={orderDateRow}>
                                                            <p style={{ opacity: 0.5, fontSize: '0.7rem' }}>ACQUISITION DATE</p>
                                                            <p style={{ fontWeight: 800 }}>{new Date(order.createdAt).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}</p>
                                                        </div>
                                                        <div style={orderItemsPreview}>
                                                            {order.orderItems.map((item, idx) => (
                                                                <img key={idx} src={item.image} style={miniOrderThumb} alt={item.name} title={item.name} />
                                                            ))}
                                                        </div>
                                                        <div style={orderTotalRow}>
                                                            <p style={{ opacity: 0.5, fontSize: '0.7rem', textAlign: 'right' }}>TOTAL VALUE</p>
                                                            <h4 style={orderTotal}>₹{order.totalPrice.toLocaleString()}</h4>
                                                        </div>
                                                        <Link to={`/order/${order._id}`} style={detailsBtn}><ArrowRight size={20} /></Link>
                                                    </div>
                                                </motion.div>
                                            ))}
                                        </div>
                                    )}
                                </div>
                            </>
                        )}

                        {activeTab === 'IDENTITY VAULT' && (
                            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="glass-effect" style={{ padding: '4rem', borderRadius: '40px' }}>
                                <h3 style={{ fontSize: '1.2rem', fontWeight: 900, marginBottom: '3rem', letterSpacing: '2px' }}>MUTATE IDENTITY RECORD</h3>
                                <form onSubmit={handleUpdate} style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2.5rem' }}>
                                    <div style={inpWrap}><label style={lStyle}>NAME</label><input style={iStyle} value={formData.name} onChange={(e) => setFormData({ ...formData, name: e.target.value })} /></div>
                                    <div style={inpWrap}><label style={lStyle}>EMAIL</label><input style={iStyle} value={formData.email} onChange={(e) => setFormData({ ...formData, email: e.target.value })} /></div>
                                    <div style={inpWrap}><label style={lStyle}>PHONE</label><input style={iStyle} value={formData.phone} onChange={(e) => setFormData({ ...formData, phone: e.target.value })} /></div>
                                    <div style={inpWrap}><label style={lStyle}>AVATAR URL</label><input style={iStyle} value={formData.avatar} onChange={(e) => setFormData({ ...formData, avatar: e.target.value })} /></div>
                                    <div style={{ ...inpWrap, gridColumn: 'span 2' }}><label style={lStyle}>NEW PASSKEY (LEAVE BLANK TO RETAIN)</label><input type="password" style={iStyle} value={formData.password} onChange={(e) => setFormData({ ...formData, password: e.target.value })} /></div>
                                    <button type="submit" className="btn-primary" style={{ gridColumn: 'span 2', padding: '20px', justifyContent: 'center' }} disabled={updateLoading}>
                                        {updateLoading ? 'SYNCHRONIZING...' : 'AUTHORIZE MUTATION'} <ShieldCheck size={20} />
                                    </button>
                                </form>
                            </motion.div>
                        )}

                        {activeTab === 'GOLD POINTS LEDGER' && (
                            <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="glass-effect" style={{ padding: '5rem', borderRadius: '40px', textAlign: 'center' }}>
                                <div style={{ width: '120px', height: '120px', borderRadius: '50%', background: 'rgba(253, 185, 49, 0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 3rem', color: 'var(--accent)', border: '1px solid rgba(253, 185, 49, 0.2)' }}>
                                    <Award size={60} />
                                </div>
                                <h1 style={{ fontSize: '4rem', fontWeight: 950, color: 'var(--accent)' }}>{displayUser.points || '9,250'}</h1>
                                <p style={{ fontSize: '1rem', fontWeight: 800, opacity: 0.5, letterSpacing: '2px', marginTop: '1rem' }}>AVAILABLE GOLD POINTS</p>
                                <div style={{ height: '1px', background: 'var(--border)', margin: '4rem 0' }}></div>
                                <div style={{ textAlign: 'left' }}>
                                    <h4 style={{ fontSize: '0.8rem', fontWeight: 900, marginBottom: '2rem', opacity: 0.3 }}>DIVIDEND HISTORY</h4>
                                    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '1.5rem', background: 'rgba(255,255,255,0.02)', borderRadius: '20px' }}>
                                            <div><p style={{ fontWeight: 800 }}>Acquisition Dividend</p><p style={{ fontSize: '0.7rem', opacity: 0.4 }}>EliteBook Ultra v4</p></div>
                                            <span style={{ color: '#10b981', fontWeight: 950 }}>+1,250</span>
                                        </div>
                                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '1.5rem', background: 'rgba(255,255,255,0.02)', borderRadius: '20px' }}>
                                            <div><p style={{ fontWeight: 800 }}>Institutional Reward</p><p style={{ fontSize: '0.7rem', opacity: 0.4 }}>Curator Anniversary</p></div>
                                            <span style={{ color: '#10b981', fontWeight: 950 }}>+5,000</span>
                                        </div>
                                    </div>
                                </div>
                            </motion.div>
                        )}

                        {activeTab === 'LOGISTICS NODES' && (
                            <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="glass-effect" style={{ padding: '3rem', borderRadius: '40px' }}>
                                <h3 style={sectionHead}>ACTIVE LOGISTICS NODES</h3>

                                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '2rem', margin: '2rem 0' }}>
                                    {addresses.map((addr, idx) => (
                                        <div key={addr._id || idx} style={{ padding: '2rem', background: 'rgba(255,255,255,0.03)', borderRadius: '20px', border: '1px solid var(--border)', position: 'relative' }}>
                                            {addr.isDefault && <span style={{ position: 'absolute', top: '1rem', right: '1rem', background: 'var(--primary)', padding: '4px 10px', borderRadius: '4px', fontSize: '0.6rem', fontWeight: 900 }}>PRIMARY</span>}
                                            <p style={{ fontWeight: 900, marginBottom: '0.5rem' }}>LOGISTICS POINT #{idx + 1}</p>
                                            <p style={{ opacity: 0.7 }}>{addr.street}</p>
                                            <p style={{ opacity: 0.7 }}>{addr.city}, {addr.state} {addr.zipCode}</p>
                                            <p style={{ opacity: 0.5, fontSize: '0.8rem', marginTop: '1rem' }}>{addr.country}</p>
                                            <button onClick={() => handleRemoveAddress(addr._id)} style={{ marginTop: '1.5rem', background: 'transparent', border: '1px solid #ef4444', color: '#ef4444', padding: '8px 16px', borderRadius: '8px', cursor: 'pointer', fontSize: '0.7rem', fontWeight: 800 }}>TERMINATE NODE</button>
                                        </div>
                                    ))}
                                </div>

                                <h4 style={{ ...sectionHead, fontSize: '1.2rem', marginTop: '4rem' }}>ESTABLISH NEW NODE</h4>
                                <form onSubmit={handleAddAddress} style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem', marginTop: '2rem' }}>
                                    <div style={inpWrap}><label style={lStyle}>STREET ADDRESS</label><input style={iStyle} required value={newAddress.street} onChange={(e) => setNewAddress({ ...newAddress, street: e.target.value })} /></div>
                                    <div style={inpWrap}><label style={lStyle}>CITY</label><input style={iStyle} required value={newAddress.city} onChange={(e) => setNewAddress({ ...newAddress, city: e.target.value })} /></div>
                                    <div style={inpWrap}><label style={lStyle}>STATE / PROVINCE</label><input style={iStyle} required value={newAddress.state} onChange={(e) => setNewAddress({ ...newAddress, state: e.target.value })} /></div>
                                    <div style={inpWrap}><label style={lStyle}>POSTAL CODE</label><input style={iStyle} required value={newAddress.zipCode} onChange={(e) => setNewAddress({ ...newAddress, zipCode: e.target.value })} /></div>
                                    <div style={{ ...inpWrap, gridColumn: 'span 2' }}>
                                        <label style={{ display: 'flex', alignItems: 'center', gap: '10px', cursor: 'pointer', opacity: 0.8, fontWeight: 800 }}>
                                            <input type="checkbox" checked={newAddress.isDefault} onChange={(e) => setNewAddress({ ...newAddress, isDefault: e.target.checked })} />
                                            DESIGNATE AS PRIMARY LOGISTICS NODE
                                        </label>
                                    </div>
                                    <button type="submit" className="btn-primary" style={{ gridColumn: 'span 2', padding: '15px', justifyContent: 'center' }} disabled={addressLoading}>
                                        {addressLoading ? 'ESTABLISHING...' : 'INITIALIZE NODE'} <MapPin size={18} />
                                    </button>
                                </form>
                            </motion.div>
                        )}

                        {activeTab === 'SECURITY PROTOCOLS' && (
                            <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="glass-effect" style={{ padding: '4rem', borderRadius: '40px', textAlign: 'center' }}>
                                <ShieldCheck size={60} style={{ color: 'var(--primary)', marginBottom: '2rem' }} />
                                <h1 style={{ fontSize: '2.5rem', fontWeight: 900, marginBottom: '1rem' }}>SECURITY MATRIX</h1>
                                <p style={{ opacity: 0.6, maxWidth: '600px', margin: '0 auto 4rem' }}>
                                    Your account is secured by Quantum-Level Encryption. Active session ID guarantees authenticity.
                                </p>
                                <div style={{ display: 'inline-block', background: 'rgba(255,255,255,0.05)', padding: '2rem 4rem', borderRadius: '20px', border: '1px solid var(--border)' }}>
                                    <p style={{ fontSize: '0.8rem', opacity: 0.5, marginBottom: '0.5rem', letterSpacing: '2px' }}>CURRENT SESSION ID</p>
                                    <h2 style={{ fontFamily: 'monospace', letterSpacing: '4px', color: 'var(--primary)' }}>{displayUser.activeSessionId || 'UNVERIFIED-SESSION'}</h2>
                                </div>
                                <div style={{ marginTop: '4rem' }}>
                                    <button onClick={logout} style={{ ...logoutBtn, margin: '0 auto', display: 'inline-flex' }}>Global Session Termination</button>
                                </div>
                            </motion.div>
                        )}
                    </div>
                </div>
            </motion.div>
        </div>
    );
};

// Styles (reusing existing plus some new)
const profileHeader = { display: 'flex', alignItems: 'center', gap: '4rem', marginBottom: '8rem', paddingBottom: '5rem', borderBottom: '1px solid var(--border)' };
const userOrbLarge = { width: '150px', height: '150px', borderRadius: '50%', background: 'var(--grad-main)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 900, position: 'relative' };
const premiumRing = { position: 'absolute', width: '172px', height: '172px', border: '1px solid var(--primary)', borderRadius: '50%', top: '-11px', left: '-11px', opacity: 0.3 };
const headerText = { display: 'flex', flexDirection: 'column', gap: '1rem' };
const badgeRow = { display: 'flex', gap: '1.5rem', alignItems: 'center' };
const eliteBadge = { background: 'var(--primary)', padding: '5px 15px', borderRadius: '50px', fontSize: '0.65rem', fontWeight: 900, letterSpacing: '1px' };
const sinceTag = { fontSize: '0.6rem', fontWeight: 900, opacity: 0.2, letterSpacing: '2px' };
const userName = { fontSize: '3.5rem', fontWeight: 950 };
const userEmail = { fontSize: '1rem', opacity: 0.5, letterSpacing: '1px' };

const profileGrid = { display: 'grid', gridTemplateColumns: 'minmax(300px, 350px) 1fr', gap: '6rem' };
const navMatrix = { display: 'flex', flexDirection: 'column', gap: '10px' };
const navItem = { display: 'flex', alignItems: 'center', gap: '20px', padding: '1.2rem 1.5rem', borderRadius: '20px', fontSize: '0.8rem', fontWeight: 800, opacity: 0.5, cursor: 'pointer', transition: '0.3s' };
const activeNavItem = { ...navItem, opacity: 1, background: 'rgba(255,255,255,0.03)', border: '1px solid var(--border)', color: 'var(--primary)' };
const iconBox = { width: '40px', height: '40px', borderRadius: '12px', background: 'rgba(255,255,255,0.03)', display: 'flex', alignItems: 'center', justifyContent: 'center' };
const activeIconBox = { ...iconBox, background: 'rgba(139, 92, 246, 0.1)' };
const logoutBtn = { ...navItem, marginTop: '5rem', background: 'rgba(239, 68, 68, 0.05)', color: '#ef4444', border: '1px solid rgba(239, 68, 68, 0.1)', opacity: 1 };

const contentHub = { display: 'flex', flexDirection: 'column', gap: '4rem' };
const statGrid = { display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', padding: '3rem', borderRadius: '30px' };
const statCard = { textAlign: 'center', borderRight: '1px solid var(--border)' };
const statLabel = { fontSize: '0.6rem', fontWeight: 900, opacity: 0.4, letterSpacing: '2px', marginBottom: '1rem' };
const statVal = { fontSize: '1.8rem', fontWeight: 900 };

const sectionHead = { fontSize: '1.5rem', fontWeight: 900, letterSpacing: '2px' };
const orderTimeline = { display: 'flex', flexDirection: 'column' };
const emptyOrder = { padding: '5rem', borderRadius: '40px', textAlign: 'center', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '1rem' };
const lockIcon = { width: '80px', height: '80px', borderRadius: '50%', background: 'rgba(255,255,255,0.02)', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '1rem' };

const orderCard = { padding: '2.5rem', borderRadius: '30px', display: 'flex', flexDirection: 'column', gap: '2rem' };
const orderStatusRow = { display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingBottom: '1.5rem', borderBottom: '1px solid var(--border)' };
const orderId = { fontSize: '0.9rem', fontWeight: 900, letterSpacing: '2px', color: 'var(--primary)' };
const orderBadges = { display: 'flex', gap: '1rem' };
const baseBadge = { padding: '6px 14px', borderRadius: '8px', fontSize: '0.6rem', fontWeight: 900, letterSpacing: '1px' };
const paidBadge = { ...baseBadge, background: 'rgba(16, 185, 129, 0.1)', color: '#10b981' };
const unpaidBadge = { ...baseBadge, background: 'rgba(239, 68, 68, 0.1)', color: '#ef4444' };
const deliveredBadge = { ...baseBadge, background: 'rgba(139, 92, 246, 0.1)', color: 'var(--primary)' };
const shippingBadge = { ...baseBadge, background: 'rgba(253, 185, 49, 0.1)', color: 'var(--accent)' };

const orderMainRow = { display: 'flex', alignItems: 'center', gap: '3rem' };
const orderItemsPreview = { display: 'flex', gap: '10px', flex: 1 };
const miniOrderThumb = { width: '50px', height: '50px', borderRadius: '10px', objectFit: 'cover', border: '1px solid var(--border)' };
const orderTotalRow = { minWidth: '150px' };
const orderTotal = { fontSize: '1.2rem', fontWeight: 900, textAlign: 'right', marginTop: '5px' };
const orderDateRow = { minWidth: '150px' };
const detailsBtn = { color: 'white', opacity: 0.3, transition: '0.3s' };

export default Profile;
