import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios';
import {
    ShieldCheck, CreditCard, Landmark, Truck,
    ArrowRight, MapPin, User, Mail, Phone,
    PackageCheck, Award, Lock, Sparkles
} from 'lucide-react';

import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';

const Checkout = () => {
    const navigate = useNavigate();
    const {
        cartItems, subtotal, shippingCost, grandTotal,
        clearCart, discount
    } = useCart();
    const { user } = useAuth();

    const [paymentMethod, setPaymentMethod] = useState('card');
    const [loading, setLoading] = useState(false);

    // Address State
    const [savedAddresses, setSavedAddresses] = useState([]);
    const [selectedAddressId, setSelectedAddressId] = useState('');
    
    // Manual Input State
    const [address, setAddress] = useState('');
    const [city, setCity] = useState('');
    const [postalCode, setPostalCode] = useState('');
    const [countryState, setCountryState] = useState('');

    useEffect(() => {
        if (!user) {
            navigate('/login?redirect=checkout');
            return;
        }
        
        // Fetch User Profile to get exact Addresses
        axios.get('/api/users/profile', {
            headers: { Authorization: `Bearer ${user.token}` }
        }).then(res => {
            if (res.data.addresses && res.data.addresses.length > 0) {
                setSavedAddresses(res.data.addresses);
                // Pre-select default address if exists
                const defaultAddr = res.data.addresses.find(a => a.isDefault) || res.data.addresses[0];
                handleSelectSavedAddress(defaultAddr);
            }
        }).catch(err => console.error("Could not load addresses", err));

        if (cartItems.length === 0) {
            navigate('/cart');
        }
    }, [user, cartItems, navigate]);

    const handleSelectSavedAddress = (addr) => {
        setSelectedAddressId(addr._id);
        setAddress(addr.street || '');
        setCity(addr.city || '');
        setCountryState(addr.state || '');
        setPostalCode(addr.zipCode || '');
    };

    const handlePlaceOrder = async () => {
        if (!address || !city || !postalCode || !countryState) {
            alert("Please complete the Logistics Manifest (Address Details).");
            return;
        }

        setLoading(true);

        const orderData = {
            orderItems: cartItems.map(item => ({
                name: item.name,
                qty: item.qty,
                image: item.image,
                price: item.price,
                product: item._id
            })),
            shippingAddress: {
                address, city, postalCode, state: countryState
            },
            paymentMethod,
            itemsPrice: subtotal,
            shippingPrice: shippingCost,
            totalPrice: grandTotal
        };

        try {
            const config = {
                headers: {
                    'Content-Type': 'application/json',
                    Authorization: `Bearer ${user.token}` // Assuming token is available in user object or handled by interceptor
                }
            };

            const { data } = await axios.post('/api/orders', orderData, config);

            // Clear Cart and Redirect
            clearCart();
            setLoading(false);
            navigate(`/order/${data._id}`);

        } catch (error) {
            console.error(error);
            setLoading(false);
            alert(error.response?.data?.message || "Acquisition Protocol Failed");
        }
    };

    return (
        <div style={{ color: 'white', padding: '150px 8% 10rem' }}>

            <header style={headerBox}>
                <span style={subHead}>TRANSACTION CHANNELS</span>
                <h1 style={mainHead}>ACQUISITION <span style={{ color: 'var(--primary)' }}>CONCIERGE</span></h1>
            </header>

            <div style={checkoutGrid}>

                {/* 1. Identity & Logistics Suite */}
                <div style={logisticsSuite}>
                    <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        animate={{ opacity: 1, x: 0 }}
                        className="glass-effect"
                        style={sectionBox}
                    >
                        <h3 style={boxTitle}><User size={18} /> CLIENT IDENTITY</h3>
                        <div style={formGrid}>
                            <div style={inpWrap}><label style={lStyle}>NAME</label><input style={iStyle} defaultValue={user?.name} readOnly placeholder="Full Legal Name" /></div>
                            <div style={inpWrap}><label style={lStyle}>EMAIL</label><input style={iStyle} defaultValue={user?.email} readOnly placeholder="Digital Identifier" /></div>
                        </div>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.2 }}
                        className="glass-effect"
                        style={sectionBox}
                    >
                        <h3 style={boxTitle}><MapPin size={18} /> LOGISTICS MANIFEST</h3>

                        {savedAddresses.length > 0 && (
                            <div style={{ marginBottom: '2rem' }}>
                                <p style={{ fontSize: '0.8rem', fontWeight: 900, marginBottom: '1rem', opacity: 0.5, letterSpacing: '2px' }}>SELECT SAVED NODE</p>
                                <div style={{ display: 'flex', gap: '1rem', overflowX: 'auto', paddingBottom: '10px' }}>
                                    {savedAddresses.map((addr, idx) => (
                                        <div 
                                            key={addr._id} 
                                            onClick={() => handleSelectSavedAddress(addr)}
                                            style={{
                                                ...savedAddressCard,
                                                borderColor: selectedAddressId === addr._id ? 'var(--primary)' : 'var(--border)',
                                                background: selectedAddressId === addr._id ? 'rgba(139, 92, 246, 0.1)' : 'rgba(255,255,255,0.03)'
                                            }}
                                        >
                                            {addr.isDefault && <span style={defaultBadge}>PRIMARY</span>}
                                            <p style={{ fontWeight: 800 }}>Node #{idx + 1}</p>
                                            <p style={{ fontSize: '0.75rem', opacity: 0.7, marginTop: '5px' }}>{addr.street}</p>
                                            <p style={{ fontSize: '0.7rem', opacity: 0.5 }}>{addr.city}, {addr.state} {addr.zipCode}</p>
                                        </div>
                                    ))}
                                    <div 
                                        onClick={() => {
                                            setSelectedAddressId('manual');
                                            setAddress(''); setCity(''); setCountryState(''); setPostalCode('');
                                        }}
                                        style={{...savedAddressCard, borderColor: selectedAddressId === 'manual' ? 'var(--primary)' : 'var(--border)', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer'}}
                                    >
                                        <span style={{ fontSize: '0.8rem', fontWeight: 800 }}>+ ENTER NEW ADDRESS</span>
                                    </div>
                                </div>
                            </div>
                        )}

                        <div style={{...formGrid, opacity: selectedAddressId !== 'manual' && savedAddresses.length > 0 ? 0.5 : 1, transition: '0.3s'}}>
                            <div style={{ ...inpWrap, gridColumn: 'span 2' }}>
                                <label style={lStyle}>STREET ADDRESS</label>
                                <input
                                    style={iStyle}
                                    placeholder="Boutique / Residency Address"
                                    value={address}
                                    onChange={(e) => { setAddress(e.target.value); setSelectedAddressId('manual'); }}
                                />
                            </div>
                            <div style={inpWrap}>
                                <label style={lStyle}>CITY</label>
                                <input
                                    style={iStyle}
                                    placeholder="City"
                                    value={city}
                                    onChange={(e) => { setCity(e.target.value); setSelectedAddressId('manual'); }}
                                />
                            </div>
                            <div style={inpWrap}>
                                <label style={lStyle}>STATE</label>
                                <input
                                    style={iStyle}
                                    placeholder="State"
                                    value={countryState}
                                    onChange={(e) => { setCountryState(e.target.value); setSelectedAddressId('manual'); }}
                                />
                            </div>
                            <div style={inpWrap}>
                                <label style={lStyle}>POSTAL CODE</label>
                                <input
                                    style={iStyle}
                                    placeholder="Postal Zone"
                                    value={postalCode}
                                    onChange={(e) => { setPostalCode(e.target.value); setSelectedAddressId('manual'); }}
                                />
                            </div>
                        </div>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.3 }}
                        className="glass-effect"
                        style={sectionBox}
                    >
                        <h3 style={boxTitle}><CreditCard size={18} /> SETTLEMENT CHANNEL</h3>
                        <div style={paymentOptions}>
                            {[
                                { id: 'card', name: 'SECURE MATRIX', icon: <CreditCard />, desc: 'Credit / Debit / Amex' },
                                { id: 'upi', name: 'UNIFIED INTERFACE', icon: <Sparkles />, desc: 'GPay / PhonePe / BHIM' },
                                { id: 'wallet', name: 'DIGITAL VAULT', icon: <Lock />, desc: 'Paytm / Amazon Pay' },
                                { id: 'net', name: 'DIRECT LEDGER', icon: <Landmark />, desc: 'Net Banking Elite' },
                                { id: 'cod', name: 'VALET SETTLEMENT', icon: <Truck />, desc: 'Premium Pay on Delivery' }
                            ].map(opt => (
                                <div
                                    key={opt.id}
                                    onClick={() => setPaymentMethod(opt.id)}
                                    style={paymentMethod === opt.id ? activePayment : inactivePayment}
                                >
                                    <div style={payIcon}>{opt.icon}</div>
                                    <div style={{ flex: 1 }}>
                                        <p style={payName}>{opt.name}</p>
                                        <p style={payDesc}>{opt.desc}</p>
                                    </div>
                                    {paymentMethod === opt.id && <div style={dotSelect}></div>}
                                </div>
                            ))}
                        </div>
                    </motion.div>
                </div>

                {/* 2. Order Review & Finalization */}
                <div style={reviewSuite}>
                    <div className="glass-effect" style={reviewBox}>
                        <h3 style={boxTitle}><PackageCheck size={18} /> MANIFEST REVIEW</h3>

                        <div style={itemList}>
                            {cartItems.map((item, i) => (
                                <div key={i} style={miniItem}>
                                    <img src={item.image} style={miniThumb} alt={item.name} />
                                    <div style={{ flex: 1 }}>
                                        <p style={miniName}>{item.name}</p>
                                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                            <p style={{ fontSize: '0.7rem', opacity: 0.5 }}>QTY: {item.qty}</p>
                                            <p style={miniPrice}>₹{(item.price * item.qty).toLocaleString()}</p>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>

                        <div style={totalManifest}>
                            <div style={totalRow}>
                                <span style={{ opacity: 0.5 }}>Acquisition Subtotal</span>
                                <span>₹{subtotal.toLocaleString()}</span>
                            </div>
                            {discount > 0 && (
                                <div style={totalRow}>
                                    <span style={{ opacity: 0.5, color: '#10b981' }}>Privilege Discount</span>
                                    <span style={{ color: '#10b981' }}>- ₹{discount.toLocaleString()}</span>
                                </div>
                            )}
                            <div style={totalRow}>
                                <span style={{ opacity: 0.5 }}>Logistic Protocol</span>
                                <span style={{ color: shippingCost === 0 ? '#10b981' : 'white' }}>
                                    {shippingCost === 0 ? 'COMPLIMENTARY' : `₹${shippingCost.toLocaleString()}`}
                                </span>
                            </div>
                            <div style={megaTotal}>
                                <span>SETTLEMENT DUE</span>
                                <span>₹{grandTotal.toLocaleString()}</span>
                            </div>
                        </div>

                        <button
                            className="btn-primary"
                            style={{ ...finalBtn, opacity: loading ? 0.7 : 1, cursor: loading ? 'not-allowed' : 'pointer' }}
                            onClick={handlePlaceOrder}
                            disabled={loading}
                        >
                            {loading ? 'PROCESSING...' : 'AUTHORIZE ACQUISITION'} <Lock size={18} style={{ marginLeft: '10px' }} />
                        </button>

                        <div style={securityBadge}>
                            <ShieldCheck size={20} color="#10b981" />
                            <div>
                                <p style={{ fontSize: '0.7rem', fontWeight: 900 }}>ENCRYPTED TRANSACTION</p>
                                <p style={{ fontSize: '0.6rem', opacity: 0.5 }}>Payments processed via Razorpay Secure Matrix</p>
                            </div>
                        </div>
                    </div>

                    <div style={policyBrief}>
                        <div style={briefCol}><Award size={16} /> 100% AUTHENTICITY GUARANTEED</div>
                        <div style={briefCol}><Truck size={16} /> EXPRESS DOORSTEP WHITE-GLOVE</div>
                    </div>
                </div>

            </div>

        </div>
    );
};

// Styles
const headerBox = { marginBottom: '5rem' };
const subHead = { fontSize: '0.8rem', fontWeight: 900, letterSpacing: '5px', opacity: 0.5 };
const mainHead = { fontSize: '5rem', fontWeight: 950, marginTop: '1rem' };

const checkoutGrid = { display: 'grid', gridTemplateColumns: 'minmax(0, 1fr) 480px', gap: '6rem' };
const logisticsSuite = { display: 'flex', flexDirection: 'column', gap: '3rem' };
const sectionBox = { padding: '4rem', borderRadius: '40px' };
const boxTitle = { display: 'flex', alignItems: 'center', gap: '15px', fontSize: '1rem', fontWeight: 900, letterSpacing: '2px', marginBottom: '3rem', opacity: 0.8 };

const formGrid = { display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem' };
const inpWrap = { display: 'flex', flexDirection: 'column', gap: '10px' };
const lStyle = { fontSize: '0.65rem', fontWeight: 900, opacity: 0.4, letterSpacing: '2px' };
const iStyle = { background: 'rgba(255,255,255,0.03)', border: '1px solid var(--border)', padding: '15px 20px', borderRadius: '15px', color: 'white', fontSize: '1rem', outline: 'none' };

const paymentOptions = { display: 'flex', flexDirection: 'column', gap: '1.5rem' };
const inactivePayment = { display: 'flex', alignItems: 'center', gap: '20px', padding: '2rem', borderRadius: '24px', border: '1px solid var(--border)', cursor: 'pointer', transition: '0.3s' };
const activePayment = { ...inactivePayment, background: 'rgba(139, 92, 246, 0.1)', borderColor: 'var(--primary)' };
const payIcon = { width: '50px', height: '50px', borderRadius: '12px', background: 'rgba(255,255,255,0.03)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--primary)' };
const payName = { fontSize: '1rem', fontWeight: 800 };
const payDesc = { fontSize: '0.75rem', opacity: 0.5 };
const dotSelect = { width: '12px', height: '12px', borderRadius: '50%', background: 'var(--primary)', boxShadow: '0 0 10px var(--primary)' };

const reviewSuite = { position: 'sticky', top: '150px' };
const reviewBox = { padding: '4rem 3rem', borderRadius: '40px' };
const itemList = { display: 'flex', flexDirection: 'column', gap: '2rem', marginBottom: '3rem', maxHeight: '300px', overflowY: 'auto' };
const miniItem = { display: 'flex', gap: '20px', alignItems: 'center' };
const miniThumb = { width: '70px', height: '70px', borderRadius: '12px', objectFit: 'cover' };
const miniName = { fontSize: '0.9rem', fontWeight: 800 };
const miniPrice = { fontSize: '1rem', fontWeight: 900, background: 'var(--grad-main)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' };

const totalManifest = { display: 'flex', flexDirection: 'column', gap: '1.5rem', marginBottom: '3rem' };
const totalRow = { display: 'flex', justifyContent: 'space-between', fontSize: '0.9rem', fontWeight: 700 };
const megaTotal = { display: 'flex', justifyContent: 'space-between', fontSize: '1.4rem', fontWeight: 900, paddingTop: '2rem', borderTop: '1px solid var(--border)' };
const finalBtn = { width: '100%', padding: '22px', justifyContent: 'center', fontSize: '1rem' };

const securityBadge = { marginTop: '3rem', display: 'flex', gap: '15px', alignItems: 'center', padding: '1.5rem', background: 'rgba(16, 185, 129, 0.05)', borderRadius: '20px', border: '1px solid rgba(16, 185, 129, 0.1)' };

const policyBrief = { marginTop: '3rem', display: 'flex', flexDirection: 'column', gap: '1.5rem', padding: '0 2rem' };
const briefCol = { fontSize: '0.75rem', fontWeight: 800, color: 'rgba(255,255,255,0.3)', display: 'flex', alignItems: 'center', gap: '15px', letterSpacing: '1px' };

const savedAddressCard = { minWidth: '220px', padding: '1.5rem', borderRadius: '20px', border: '1px solid var(--border)', cursor: 'pointer', transition: '0.3s', position: 'relative' };
const defaultBadge = { position: 'absolute', top: '10px', right: '10px', background: 'var(--primary)', color: 'white', padding: '2px 8px', borderRadius: '4px', fontSize: '0.55rem', fontWeight: 900, letterSpacing: '1px' };

export default Checkout;
