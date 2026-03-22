import { useCompare } from '../context/CompareContext';
import { Link } from 'react-router-dom';
import { X, CheckCircle, AlertCircle, ShoppingBag } from 'lucide-react';
import { useCart } from '../context/CartContext';

const Compare = () => {
    const { compareItems, removeFromCompare, clearCompare } = useCompare();
    const { addToCart } = useCart();

    const styles = {
        container: {
            padding: '120px 5%',
            color: 'white',
            background: '#050505',
            minHeight: '100vh'
        },
        header: {
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            marginBottom: '40px'
        },
        title: {
            fontSize: '2.5rem',
            background: 'var(--grad-text)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent'
        },
        table: {
            width: '100%',
            borderCollapse: 'collapse',
            background: 'rgba(255,255,255,0.02)',
            borderRadius: '15px',
            overflow: 'hidden'
        },
        th: {
            padding: '20px',
            textAlign: 'left',
            color: '#888',
            borderBottom: '1px solid #222',
            textTransform: 'uppercase',
            fontSize: '0.8rem',
            width: '200px'
        },
        td: {
            padding: '20px',
            borderBottom: '1px solid #222',
            borderLeft: '1px solid #222',
            textAlign: 'center',
            verticalAlign: 'top',
            width: '300px'
        },
        productImg: {
            width: '150px',
            height: '150px',
            objectFit: 'contain',
            marginBottom: '15px'
        },
        productName: {
            fontSize: '1.2rem',
            fontWeight: 'bold',
            marginBottom: '10px',
            color: 'var(--primary)'
        },
        price: {
            fontSize: '1.5rem',
            fontWeight: 'bold',
            marginBottom: '15px'
        },
        actionBtn: {
            background: 'var(--grad-main)',
            border: 'none',
            color: 'white',
            padding: '10px 20px',
            borderRadius: '8px',
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
            margin: '0 auto'
        },
        removeBtn: {
            background: 'transparent',
            border: 'none',
            color: '#ef4444',
            cursor: 'pointer',
            marginTop: '10px'
        }
    };

    if (compareItems.length === 0) {
        return (
            <div style={{ ...styles.container, textAlign: 'center', padding: '200px 5%' }}>
                <h2 style={styles.title}>No items to compare</h2>
                <p style={{ color: '#888', marginTop: '10px' }}>Add items from product pages to see them side-by-side.</p>
                <Link to="/products" className="btn-primary" style={{ marginTop: '20px', display: 'inline-block' }}>Browse Products</Link>
            </div>
        );
    }

    // Extract all unique detail labels across all compared items
    const allDetailLabels = new Set();
    compareItems.forEach(item => {
        if (item.details && Array.isArray(item.details)) {
            item.details.forEach(detail => {
                if (detail.label) allDetailLabels.add(detail.label);
            });
        }
    });
    const uniqueSpecs = Array.from(allDetailLabels);

    return (
        <div style={styles.container}>
            <div style={styles.header}>
                <h2 style={styles.title}>Compare Products</h2>
                <button onClick={clearCompare} style={{ ...styles.removeBtn, color: '#aaa', fontSize: '1rem' }}>Clear All</button>
            </div>

            <div style={{ overflowX: 'auto' }}>
                <table style={styles.table}>
                    <thead>
                        <tr>
                            <th style={styles.th}>Attribute</th>
                            {compareItems.map(item => (
                                <th key={item._id} style={{ ...styles.th, textAlign: 'center', color: 'white' }}>
                                    <button onClick={() => removeFromCompare(item._id)} style={{ float: 'right', background: 'none', border: 'none', cursor: 'pointer', color: '#666' }}>
                                        <X size={16} />
                                    </button>
                                </th>
                            ))}
                        </tr>
                    </thead>
                    <tbody>
                        <tr>
                            <td style={styles.th}>Product</td>
                            {compareItems.map(item => (
                                <td key={item._id} style={styles.td}>
                                    <img src={item.image} alt={item.name} style={styles.productImg} />
                                    <div style={styles.productName}>{item.name}</div>
                                    <div style={styles.price}>₹{item.price.toLocaleString()}</div>
                                    <button onClick={() => addToCart(item, 1)} style={styles.actionBtn}>
                                        <ShoppingBag size={16} /> Add to Cart
                                    </button>
                                </td>
                            ))}
                        </tr>
                        <tr>
                            <td style={styles.th}>Brand</td>
                            {compareItems.map(item => (
                                <td key={item._id} style={styles.td}>{item.brand}</td>
                            ))}
                        </tr>
                        <tr>
                            <td style={styles.th}>Rating</td>
                            {compareItems.map(item => (
                                <td key={item._id} style={styles.td}>
                                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '5px' }}>
                                        {item.rating} <span style={{ color: '#fbbf24' }}>★</span>
                                        <span style={{ fontSize: '0.8rem', color: '#888' }}>({item.numReviews})</span>
                                    </div>
                                </td>
                            ))}
                        </tr>
                        <tr>
                            <td style={styles.th}>Availability</td>
                            {compareItems.map(item => (
                                <td key={item._id} style={styles.td}>
                                    {item.countInStock > 0
                                        ? <span style={{ color: '#22c55e', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '5px' }}><CheckCircle size={14} /> In Stock</span>
                                        : <span style={{ color: '#ef4444', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '5px' }}><AlertCircle size={14} /> Out of Stock</span>
                                    }
                                </td>
                            ))}
                        </tr>
                        <tr>
                            <td style={styles.th}>Description</td>
                            {compareItems.map(item => (
                                <td key={item._id} style={{ ...styles.td, fontSize: '0.9rem', color: '#aaa', textAlign: 'left' }}>
                                    {item.description?.substring(0, 100)}...
                                </td>
                            ))}
                        </tr>

                        {/* Dynamic Specifications Block */}
                        {uniqueSpecs.length > 0 && (
                            <tr>
                                <td colSpan={compareItems.length + 1} style={{ ...styles.th, background: 'rgba(255,255,255,0.05)', textAlign: 'center', letterSpacing: '4px', paddingTop: '30px' }}>
                                    TECHNICAL SPECIFICATIONS
                                </td>
                            </tr>
                        )}
                        {uniqueSpecs.map(specLabel => (
                            <tr key={specLabel}>
                                <td style={{ ...styles.th, color: 'var(--primary)' }}>{specLabel}</td>
                                {compareItems.map(item => {
                                    const specDetail = item.details?.find(d => d.label === specLabel);
                                    return (
                                        <td key={item._id} style={{ ...styles.td, fontSize: '0.9rem' }}>
                                            {specDetail ? specDetail.val : <span style={{ opacity: 0.3 }}>-</span>}
                                        </td>
                                    );
                                })}
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default Compare;
