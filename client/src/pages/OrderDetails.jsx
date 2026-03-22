import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import axios from 'axios';
import {
    ShieldCheck, Truck, Package, ArrowLeft, Download, MapPin,
    CreditCard, Award, XCircle, RefreshCw, CheckCircle
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const OrderDetails = () => {
    const { id } = useParams();
    const { user } = useAuth();
    const [order, setOrder] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    useEffect(() => {
        const fetchOrder = async () => {
            try {
                const config = {
                    headers: {
                        Authorization: `Bearer ${user?.token}`
                    }
                };
                const { data } = await axios.get(`/api/orders/${id}`, config);
                setOrder(data);
                setLoading(false);
            } catch (err) {
                setError(err.response?.data?.message || 'Failed to load manifest');
                setLoading(false);
            }
        };

        if (user) {
            fetchOrder();
        }
    }, [id, user]);

    const handleAction = async (action) => {
        if (!window.confirm(`Are you sure you want to ${action} this order?`)) return;

        try {
            const config = {
                headers: {
                    Authorization: `Bearer ${user?.token}`
                }
            };
            const endpoint = action === 'cancel' ? 'cancel' : 'return';
            const { data } = await axios.put(`/api/orders/${id}/${endpoint}`, {}, config);
            setOrder(data);
            alert(`Order ${action}ed successfully.`);
        } catch (err) {
            alert(err.response?.data?.message || `Failed to ${action} order`);
        }
    };

    const handleDownloadInvoice = () => {
        alert("Generating Encrypted Commercial Invoice... (Simulation)");
    };

    const handleUpdateStatus = async (newStatus) => {
        try {
            const config = { headers: { Authorization: `Bearer ${user.token}` } };
            const { data } = await axios.put(`/api/orders/${id}/status`, { status: newStatus }, config);
            setOrder(data);
            alert(`Acquisition status forcefully updated to ${newStatus}`);
        } catch (err) {
            alert(err.response?.data?.message || 'Update Status Failed');
        }
    };

    const handlePayment = async () => {
        try {
            const config = { headers: { Authorization: `Bearer ${user.token}` } };
            // 1. Create Razorpay Order
            const { data: razorpayOrder } = await axios.post('/api/orders/razorpay', {
                amount: order.totalPrice
            }, config);

            const options = {
                key: "rzp_test_ka_99", // Make sure this matches backend ID
                amount: razorpayOrder.amount,
                currency: "INR",
                name: "Krishna Agency",
                description: `Acquisition #${order._id.substring(20)}`,
                image: "/logo.png",
                order_id: razorpayOrder.id,
                handler: async function (response) {
                    try {
                        const verifyRes = await axios.post('/api/orders/razorpay/verify', {
                            orderId: order._id,
                            razorpay_order_id: response.razorpay_order_id,
                            razorpay_payment_id: response.razorpay_payment_id,
                            razorpay_signature: response.razorpay_signature
                        }, config);

                        if (verifyRes.data.status === 'success') {
                            alert('Acquisition Complete. Payment Verified.');
                            // Refresh
                            const { data } = await axios.get(`/api/orders/${id}`, config);
                            setOrder(data);
                        } else {
                            alert('Payment Verification Failed');
                        }
                    } catch (e) {
                        alert('Secure Channel Error');
                    }
                },
                prefill: {
                    name: user.name,
                    email: user.email,
                    contact: "9999999999"
                },
                theme: {
                    color: "#8b5cf6"
                }
            };
            const rzp1 = new window.Razorpay(options);
            rzp1.open();

        } catch (e) {
            console.error(e);
            alert("Could not initialize secure payment channel.");
        }
    };

    if (loading) return <div style={{ padding: '200px', textAlign: 'center', color: 'white' }}>Loading Acquisition Manifest...</div>;
    if (error) return <div style={{ padding: '200px', textAlign: 'center', color: '#ef4444' }}>Error: {error}</div>;
    if (!order) return null;

    const timelineSteps = ['Placed', 'Processing', 'Packed', 'Shipped', 'Out for Delivery', 'Delivered'];
    const currentStepIndex = timelineSteps.indexOf(order.orderStatus);
    const isCancelled = order.orderStatus === 'Cancelled';
    const isReturned = order.orderStatus === 'Returned';

    return (
        <div style={{ color: 'white', padding: '150px 5% 10rem', maxWidth: '1600px', margin: '0 auto' }}>

            <header style={headerFlex}>
                <Link to="/profile" style={backLink}><ArrowLeft size={18} /> BACK TO PROFILE</Link>
                <div style={headerText}>
                    <h1 style={title}>ACQUISITION <span style={{ color: 'var(--primary)' }}>MANIFEST</span></h1>
                    <p style={manifestId}>#{order._id} | ISSUED {new Date(order.createdAt).toLocaleDateString()}</p>

                    {/* Status Badge */}
                    <div style={{
                        display: 'inline-block',
                        padding: '5px 15px',
                        borderRadius: '20px',
                        background: isCancelled ? '#ef4444' : isReturned ? '#f59e0b' : '#10b981',
                        marginTop: '10px',
                        fontSize: '0.8rem',
                        fontWeight: 900
                    }}>
                        {order.orderStatus.toUpperCase()}
                    </div>
                </div>
                <button className="btn-primary" style={downloadBtn} onClick={handleDownloadInvoice}>
                    <Download size={18} /> DOWNLOAD INVOICE
                </button>
            </header>

            <div style={layoutGrid}>

                {/* 1. Fulfillment Timeline & Items */}
                <div style={fulfillmentCol}>
                    <div className="glass-effect" style={sectionBox}>
                        <h3 style={boxTitle}><Truck size={18} /> LOGISTICS TRACKING</h3>

                        {isCancelled || isReturned ? (
                            <div style={{ textAlign: 'center', padding: '2rem', opacity: 0.7 }}>
                                <XCircle size={40} color={isCancelled ? '#ef4444' : '#f59e0b'} style={{ marginBottom: '1rem' }} />
                                <h3>ORDER {order.orderStatus.toUpperCase()}</h3>
                                <p>This manifest has been closed.</p>
                            </div>
                        ) : (
                            <div style={timeline}>
                                {timelineSteps.map((step, i) => {
                                    const isCompleted = i <= currentStepIndex;
                                    const isCurrent = i === currentStepIndex;

                                    return (
                                        <div key={i} style={timeStep}>
                                            <div style={timeTime}>{/* Time could be mapped from timeline array if verified */}</div>
                                            <div style={timeLineBox}>
                                                <div style={{
                                                    ...timeDot,
                                                    background: isCompleted ? 'var(--primary)' : '#333',
                                                    boxShadow: isCurrent ? '0 0 15px var(--primary)' : 'none'
                                                }}></div>
                                                {i !== timelineSteps.length - 1 && <div style={{ ...vLine, background: isCompleted ? 'var(--primary)' : 'rgba(255,255,255,0.1)' }}></div>}
                                            </div>
                                            <div style={{ ...timeContent, opacity: isCompleted ? 1 : 0.4 }}>
                                                <p style={statusLabel}>{step}</p>
                                                {isCurrent && <p style={statusDesc}>Current Status</p>}
                                            </div>
                                        </div>
                                    );
                                })}
                            </div>
                        )}
                    </div>

                    <div className="glass-effect" style={sectionBox}>
                        <h3 style={boxTitle}><Package size={18} /> CURATED ITEMS</h3>
                        <div style={itemList}>
                            {order.orderItems.map((item, i) => (
                                <div key={i} style={itemCard}>
                                    <img src={item.image} style={itemThumb} alt={item.name} />
                                    <div style={{ flex: 1 }}>
                                        <p style={itemName}>{item.name}</p>
                                        <p style={itemMeta}>Qty: {item.qty} | Premium Warranty Included</p>
                                    </div>
                                    <p style={itemPrice}>₹{item.price.toLocaleString()}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                {/* 2. Transaction Details */}
                <div style={detailsCol}>
                    <div className="glass-effect" style={summaryBox}>
                        <h3 style={boxTitle}><Award size={18} /> ACQUISITION SUMMARY</h3>

                        <div style={summaryRow}>
                            <span>Delivery To</span>
                            <div style={{ textAlign: 'right', maxWidth: '60%' }}>
                                <p style={{ fontWeight: 800 }}>{user?.name}</p>
                                <p style={{ opacity: 0.6, fontSize: '0.85rem' }}>{order.shippingAddress.address}</p>
                                <p style={{ opacity: 0.6, fontSize: '0.85rem' }}>
                                    {order.shippingAddress.city}, {order.shippingAddress.state} - {order.shippingAddress.postalCode}
                                </p>
                            </div>
                        </div>

                        <div style={divider}></div>

                        <div style={summaryRow}>
                            <span>Settlement Channel</span>
                            <div style={{ textAlign: 'right' }}>
                                <p style={{ textTransform: 'uppercase', fontWeight: 700 }}>{order.paymentMethod}</p>
                                <p style={{
                                    color: order.isPaid ? '#10b981' : '#f59e0b',
                                    fontSize: '0.75rem',
                                    fontWeight: 900,
                                    marginTop: '5px'
                                }}>
                                    {order.isPaid ? 'PAID & SETTLED' : 'PAYMENT PENDING'}
                                </p>
                            </div>
                        </div>

                        <div style={divider}></div>

                        <div style={summaryRow}>
                            <span>Subtotal</span>
                            <span>₹{order.itemsPrice.toLocaleString()}</span>
                        </div>
                        <div style={summaryRow}>
                            <span>Logistics</span>
                            <span>{order.shippingPrice === 0 ? 'COMPLIMENTARY' : `₹${order.shippingPrice}`}</span>
                        </div>

                        <div style={{ ...totalRow, marginTop: '2rem' }}>
                            <span>TOTAL ACQUISITION</span>
                            <span>₹{order.totalPrice.toLocaleString()}</span>
                        </div>

                        {/* Action Buttons */}
                        <div style={actionButtons}>
                            {!['Shipped', 'Out for Delivery', 'Delivered', 'Cancelled', 'Returned'].includes(order.orderStatus) && (
                                <button onClick={() => handleAction('cancel')} style={cancelBtn}>
                                    <XCircle size={16} /> CANCEL ORDER
                                </button>
                            )}

                            {!order.isPaid && order.paymentMethod !== 'cod' && order.orderStatus !== 'Cancelled' && (
                                <button onClick={handlePayment} style={{ ...returnBtn, background: 'var(--primary)', borderColor: 'var(--primary)' }}>
                                    <CreditCard size={16} /> COMPLETE PAYMENT
                                </button>
                            )}

                            {order.orderStatus === 'Delivered' && (
                                <button onClick={() => handleAction('return')} style={returnBtn}>
                                    <RefreshCw size={16} /> RETURN / REPLACE
                                </button>
                            )}
                        </div>

                        <div style={protectionBadge}>
                            <ShieldCheck size={18} color="var(--primary)" />
                            <span>KA PLATINUM ASSURANCE ACTIVE</span>
                        </div>

                        {/* Admin Action Panel */}
                        {user?.isAdmin && (
                            <div style={{ marginTop: '2rem', padding: '1.5rem', background: 'rgba(56, 189, 248, 0.05)', borderRadius: '15px', border: '1px dashed rgba(56, 189, 248, 0.3)' }}>
                                <h4 style={{ color: '#38bdf8', marginBottom: '15px', fontSize: '0.8rem', letterSpacing: '1px' }}>ADMIN LOGISTICS OVERRIDE</h4>
                                <select 
                                    style={{ width: '100%', padding: '10px', background: '#0f172a', color: 'white', border: '1px solid #333', borderRadius: '8px', outline: 'none', marginBottom: '10px' }}
                                    onChange={(e) => handleUpdateStatus(e.target.value)}
                                    value={order.orderStatus}
                                >
                                    <option value="Placed">Placed</option>
                                    <option value="Processing">Processing</option>
                                    <option value="Packed">Packed</option>
                                    <option value="Shipped">Shipped</option>
                                    <option value="Out for Delivery">Out for Delivery</option>
                                    <option value="Delivered">Delivered</option>
                                    <option value="Cancelled">Cancelled</option>
                                    <option value="Returned">Returned</option>
                                </select>
                                <p style={{ fontSize: '0.7rem', color: '#888' }}>Updating this will instantly trigger an automated alert to the customer.</p>
                            </div>
                        )}
                    </div>
                </div>

            </div>

        </div>
    );
};

// Styles (Reusing mostly from previous mock, adjusted for responsiveness)
const headerFlex = { display: 'flex', flexWrap: 'wrap', gap: '2rem', justifyContent: 'space-between', alignItems: 'center', marginBottom: '4rem' };
const backLink = { color: 'white', textDecoration: 'none', fontSize: '0.75rem', fontWeight: 900, opacity: 0.5, display: 'flex', alignItems: 'center', gap: '8px' };
const headerText = { textAlign: 'center', flex: 1 };
const title = { fontSize: '2.5rem', fontWeight: 950, letterSpacing: '-1px' };
const manifestId = { fontSize: '0.8rem', fontWeight: 700, opacity: 0.4, letterSpacing: '2px', marginTop: '10px', textTransform: 'uppercase' };
const downloadBtn = { padding: '12px 25px', fontSize: '0.8rem', display: 'flex', gap: '10px', alignItems: 'center' };

const layoutGrid = { display: 'grid', gridTemplateColumns: 'minmax(0, 1fr) 400px', gap: '3rem', alignItems: 'start' };
const fulfillmentCol = { display: 'flex', flexDirection: 'column', gap: '2rem' };
const sectionBox = { padding: '2.5rem', borderRadius: '30px', border: '1px solid rgba(255,255,255,0.05)' };
const boxTitle = { display: 'flex', alignItems: 'center', gap: '12px', fontSize: '0.9rem', fontWeight: 800, opacity: 0.7, marginBottom: '2rem', letterSpacing: '1px' };

const timeline = { display: 'flex', flexDirection: 'column', gap: '0' };
const timeStep = { display: 'flex', gap: '2rem', minHeight: '80px' };
const timeTime = { width: '70px', fontSize: '0.8rem', fontWeight: 700, opacity: 0.4, paddingTop: '5px', textAlign: 'right' };
const timeLineBox = { display: 'flex', flexDirection: 'column', alignItems: 'center', width: '20px' };
const timeDot = { width: '10px', height: '10px', borderRadius: '50%', background: '#333', zIndex: 1, marginTop: '8px', transition: '0.3s' };
const vLine = { width: '1px', flex: 1, background: 'rgba(255,255,255,0.1)', minHeight: '50px', transition: '0.3s' };
const timeContent = { paddingBottom: '2rem', flex: 1 };
const statusLabel = { fontSize: '1rem', fontWeight: 800, marginBottom: '5px' };
const statusDesc = { fontSize: '0.85rem', opacity: 0.5, lineHeight: '1.4' };

const itemList = { display: 'flex', flexDirection: 'column', gap: '1.5rem' };
const itemCard = { display: 'flex', alignItems: 'center', gap: '1.5rem', paddingBottom: '1.5rem', borderBottom: '1px solid rgba(255,255,255,0.05)' };
const itemThumb = { width: '60px', height: '60px', borderRadius: '10px', objectFit: 'cover' };
const itemName = { fontSize: '1rem', fontWeight: 800 };
const itemMeta = { fontSize: '0.75rem', opacity: 0.4, marginTop: '2px' };
const itemPrice = { fontSize: '1.1rem', fontWeight: 800, marginLeft: 'auto' };

const detailsCol = { position: 'sticky', top: '120px' };
const summaryBox = { padding: '2.5rem', borderRadius: '30px', border: '1px solid rgba(255,255,255,0.05)' };
const summaryRow = { display: 'flex', justifyContent: 'space-between', fontSize: '0.95rem', fontWeight: 500, marginBottom: '1.2rem', gap: '1rem' };
const divider = { height: '1px', background: 'rgba(255,255,255,0.1)', margin: '1.5rem 0' };
const totalRow = { display: 'flex', justifyContent: 'space-between', fontSize: '1.3rem', fontWeight: 900, marginBottom: '1rem' };
const protectionBadge = { marginTop: '2rem', padding: '1.2rem', background: 'rgba(139, 92, 246, 0.05)', borderRadius: '15px', border: '1px solid rgba(139, 92, 246, 0.1)', display: 'flex', alignItems: 'center', gap: '12px', fontSize: '0.7rem', fontWeight: 800, color: 'var(--primary)', letterSpacing: '1px' };

const actionButtons = { display: 'flex', flexDirection: 'column', gap: '10px', marginBottom: '1.5rem' };
const cancelBtn = { width: '100%', padding: '12px', background: 'rgba(239, 68, 68, 0.1)', border: '1px solid rgba(239, 68, 68, 0.3)', color: '#ef4444', borderRadius: '12px', cursor: 'pointer', fontWeight: 700, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '10px' };
const returnBtn = { width: '100%', padding: '12px', background: 'rgba(255, 255, 255, 0.1)', border: '1px solid rgba(255, 255, 255, 0.2)', color: 'white', borderRadius: '12px', cursor: 'pointer', fontWeight: 700, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '10px' };

export default OrderDetails;
