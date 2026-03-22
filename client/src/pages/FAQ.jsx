
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, ChevronUp, Search, Info } from 'lucide-react';

const FAQ = () => {
    const [activeIndex, setActiveIndex] = useState(null);
    const [search, setSearch] = useState('');

    const faqs = [
        {
            category: 'Orders & Payments',
            questions: [
                { q: 'Is financing available?', a: 'Yes, we offer EMI options on major credit cards and Baja Finserv for purchases above ₹10,000.' },
                { q: 'Can I modify my order?', a: 'Modifications are allowed within 1 hour of placing the order via the "My Account" section.' },
                { q: 'Do you accept international cards?', a: 'Currently, we accept all domestic (Indian) credit and debit cards, as well as UPI.' }
            ]
        },
        {
            category: 'Products & Warranty',
            questions: [
                { q: 'Are your products authentic?', a: '100% Genuine. We source directly from brands like Apple, Sony, and Samsung, or authorized master distributors.' },
                { q: 'What is the KA Gold Shield?', a: 'Our proprietary extended warranty program covering accidental damage and liquid spills for 1 year.' },
                { q: 'Do you offer custom furniture?', a: 'Yes, our "Design Studio" allows customization of fabric, wood finish, and dimensions for select sofa and dining sets.' }
            ]
        },
        {
            category: 'Delivery & Returns',
            questions: [
                { q: 'Do you deliver to remote areas in Odisha?', a: 'Yes, our logistics network covers every pin code in Odisha, including rural interiors.' },
                { q: 'What if I receive a damaged product?', a: 'Report it within 24 hours with photos. We will arrange an immediate replacement at no cost.' },
                { q: 'Is there a restocking fee?', a: 'Returns for "change of mind" on large furniture incur a 10% restocking fee. Defective items have no fee.' }
            ]
        }
    ];

    const filteredFaqs = faqs.map(cat => ({
        ...cat,
        questions: cat.questions.filter(q => q.q.toLowerCase().includes(search.toLowerCase()) || q.a.toLowerCase().includes(search.toLowerCase()))
    })).filter(cat => cat.questions.length > 0);

    return (
        <div style={{ color: 'white', padding: '10rem 8% 5rem', minHeight: '100vh', background: 'var(--grad-cosmic)' }}>
            <motion.div
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                style={{ textAlign: 'center', marginBottom: '5rem' }}
            >
                <h1 style={title}>ACQUISITION <span className="text-gradient">FAQ</span></h1>
                <p style={sub}>Answers to common queries regarding your purchase journey.</p>

                <div className="glass-effect" style={searchBar}>
                    <Search size={20} color="var(--primary)" />
                    <input
                        type="text"
                        placeholder="Search for answers..."
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        style={input}
                    />
                </div>
            </motion.div>

            <div style={faqContainer}>
                {filteredFaqs.map((cat, i) => (
                    <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ delay: i * 0.1 }}
                        key={i}
                        style={{ marginBottom: '4rem' }}
                    >
                        <h3 style={catTitle}>{cat.category}</h3>
                        {cat.questions.map((item, j) => {
                            const index = `${i}-${j}`;
                            const open = activeIndex === index;
                            return (
                                <motion.div
                                    layout
                                    className="glass-effect"
                                    key={j}
                                    style={{ ...itemBox, background: open ? 'rgba(255,255,255,0.05)' : 'rgba(255,255,255,0.02)' }}
                                >
                                    <button
                                        style={qBtn}
                                        onClick={() => setActiveIndex(open ? null : index)}
                                    >
                                        <span style={{ flex: 1, textAlign: 'left', fontWeight: open ? 800 : 500 }}>{item.q}</span>
                                        {open ? <ChevronUp size={20} color="var(--primary)" /> : <ChevronDown size={20} />}
                                    </button>
                                    <AnimatePresence>
                                        {open && (
                                            <motion.div
                                                initial={{ opacity: 0, height: 0 }}
                                                animate={{ opacity: 1, height: 'auto' }}
                                                exit={{ opacity: 0, height: 0 }}
                                                style={{ overflow: 'hidden' }}
                                            >
                                                <p style={answerBox}>{item.a}</p>
                                            </motion.div>
                                        )}
                                    </AnimatePresence>
                                </motion.div>
                            );
                        })}
                    </motion.div>
                ))}
            </div>

            <div style={contactCta}>
                <Info size={24} color="var(--primary)" />
                <p>Still have questions? Contact our <a href="/contact" style={{ color: 'var(--primary)', fontWeight: 'bold', textDecoration: 'none' }}>Experience Hub</a>.</p>
            </div>
        </div>
    );
};

const title = { fontSize: '4rem', fontWeight: 950, marginBottom: '1rem', lineHeight: 1 };
const sub = { fontSize: '1.2rem', color: 'rgba(255,255,255,0.6)', maxWidth: '600px', margin: '0 auto 3rem' };

const searchBar = {
    display: 'flex', alignItems: 'center', gap: '15px',
    maxWidth: '600px', margin: '0 auto', padding: '15px 25px',
    borderRadius: '50px', border: '1px solid rgba(255,255,255,0.1)'
};
const input = { background: 'transparent', border: 'none', color: 'white', fontSize: '1.1rem', width: '100%', outline: 'none' };

const faqContainer = { maxWidth: '800px', margin: '0 auto' };
const catTitle = { fontSize: '1.5rem', color: 'var(--primary)', marginBottom: '1.5rem', fontWeight: 900, textTransform: 'uppercase', letterSpacing: '2px', opacity: 0.8 };

const itemBox = { borderRadius: '16px', marginBottom: '1rem', border: '1px solid rgba(255,255,255,0.05)', overflow: 'hidden' };
const qBtn = {
    width: '100%', display: 'flex', justifyContent: 'space-between', alignItems: 'center',
    background: 'none', border: 'none', color: 'white', fontSize: '1.1rem',
    padding: '1.5rem', cursor: 'pointer', transition: '0.2s'
};
const answerBox = { padding: '0 1.5rem 1.5rem', color: 'rgba(255,255,255,0.7)', lineHeight: 1.6 };

const contactCta = { textAlign: 'center', marginTop: '6rem', display: 'flex', justifyContent: 'center', gap: '10px', alignItems: 'center', padding: '2rem', background: 'rgba(255,255,255,0.03)', borderRadius: '20px', maxWidth: '400px', margin: '6rem auto 0' };

export default FAQ;
