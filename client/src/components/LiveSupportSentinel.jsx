import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MessageSquare, X, Send, Sparkles, User, Bot, Loader2 } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const LiveSupportSentinel = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [messages, setMessages] = useState([
        { id: 1, type: 'bot', text: 'Greeting, distinguished guest. I am the KA Sentinel. How may I assist your curation today?' }
    ]);
    const [input, setInput] = useState('');
    const [isTyping, setIsTyping] = useState(false);
    const { user } = useAuth();
    const chatEndRef = useRef(null);

    const scrollToBottom = () => {
        chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    };

    useEffect(() => {
        scrollToBottom();
    }, [messages]);

    const handleSend = (e) => {
        e.preventDefault();
        if (!input.trim()) return;

        const userMsg = { id: Date.now(), type: 'user', text: input };
        setMessages(prev => [...prev, userMsg]);
        setInput('');
        setIsTyping(true);

        // Simulated AI Response Logic
        setTimeout(() => {
            let botText = "Our curators are currently analyzing your request. We'll synchronize with you shortly.";
            const query = input.toLowerCase();

            if (query.includes('price') || query.includes('cost')) {
                botText = "Our pricing matrix reflects the elite craftsmanship of each item. You can view the Acquisition Cost on any product card.";
            } else if (query.includes('delivery') || query.includes('shipping') || query.includes('track')) {
                botText = "We offer White-Glove delivery across the region. You can track your acquisitions in your Profile -> Orders section. Logistics usually synchronize within 24-48 hours.";
            } else if (query.includes('return') || query.includes('exchange') || query.includes('refund')) {
                botText = "We possess a 7-day pristine return policy. If the artifact does not resonate with your aura, initiate a return via your Order History or visit our Exchange Offer section on product pages.";
            } else if (query.includes('gift') || query.includes('card')) {
                botText = "Elevate your gifting. Explore our digital Gift Cards collection in the menu to share the Krishna legacy.";
            } else if (query.includes('member') || query.includes('subscription') || query.includes('circle')) {
                botText = "The Inner Circle awaits. Our Silver, Gold, and Platinum tiers offer exclusive privileges like priority access and complimentary logistics. Check the 'Membership' section.";
            } else if (query.includes('admin') || query.includes('login')) {
                botText = "The Administrative Terminal is restricted to authorized curators only. Please use your secure phone registry to gain access.";
            } else if (query.includes('hello') || query.includes('hi') || query.includes('hey')) {
                botText = `Greetings, ${user ? user.name : 'distinguished client'}. I am the KA Sentinel, your personal AI liaison. How may I facilitate your journey today?`;
            } else if (query.includes('bye') || query.includes('exit')) {
                botText = "Safe travels in the physical realm. The Sentinel remains vigilant for your return.";
            }

            setMessages(prev => [...prev, { id: Date.now() + 1, type: 'bot', text: botText }]);
            setIsTyping(false);
        }, 1200);
    };

    return (
        <div style={fixedContainer}>
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9, y: 20 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.9, y: 20 }}
                        className="glass-effect"
                        style={chatBox}
                    >
                        {/* Header */}
                        <div style={chatHeader}>
                            <div style={sentinelOrb}>
                                <Sparkles size={16} color="var(--primary)" />
                            </div>
                            <div style={{ flex: 1 }}>
                                <h4 style={headerTitle}>KA SENTINEL</h4>
                                <div style={statusRow}>
                                    <div style={onlineDot}></div>
                                    <span style={statusText}>QUANTUM SUPPORT ACTIVE</span>
                                </div>
                            </div>
                            <button onClick={() => setIsOpen(false)} style={closeBtn}><X size={20} /></button>
                        </div>

                        {/* Messages Area */}
                        <div style={messageArea}>
                            {messages.map((m) => (
                                <div key={m.id} style={m.type === 'user' ? userRow : botRow}>
                                    <div style={m.type === 'user' ? userMsg : botMsg}>
                                        {m.text}
                                    </div>
                                </div>
                            ))}
                            {isTyping && (
                                <div style={botRow}>
                                    <div style={botMsg}>
                                        <Loader2 size={16} className="spinning" opacity={0.5} />
                                    </div>
                                </div>
                            )}
                            <div ref={chatEndRef} />
                        </div>

                        {/* Input Area */}
                        <form onSubmit={handleSend} style={inputArea}>
                            <input
                                value={input}
                                onChange={(e) => setInput(e.target.value)}
                                placeholder="Consult the Sentinel..."
                                style={chatInput}
                            />
                            <button type="submit" style={sendBtn} disabled={!input.trim()}>
                                <Send size={18} />
                            </button>
                        </form>
                    </motion.div>
                )}
            </AnimatePresence>

            <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                onClick={() => setIsOpen(!isOpen)}
                style={triggerBtn}
                className="pulse-glow"
            >
                {isOpen ? <X size={24} /> : <MessageSquare size={24} />}
            </motion.button>
        </div>
    );
};

// Styles
const fixedContainer = { position: 'fixed', bottom: '40px', right: '40px', zIndex: 9999, display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: '20px' };
const triggerBtn = { width: '70px', height: '70px', borderRadius: '50%', background: 'var(--grad-main)', border: 'none', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', boxShadow: '0 10px 30px rgba(139, 92, 246, 0.4)' };

const chatBox = { width: '400px', height: '550px', borderRadius: '30px', overflow: 'hidden', display: 'flex', flexDirection: 'column', border: '1px solid var(--border)', boxShadow: '0 30px 60px rgba(0,0,0,0.5)' };

const chatHeader = { padding: '25px', display: 'flex', alignItems: 'center', gap: '15px', borderBottom: '1px solid var(--border)', background: 'rgba(139, 92, 246, 0.05)' };
const sentinelOrb = { width: '45px', height: '45px', borderRadius: '15px', background: 'rgba(255,255,255,0.03)', display: 'flex', alignItems: 'center', justifyContent: 'center', border: '1px solid var(--border)' };
const headerTitle = { fontSize: '0.8rem', fontWeight: 900, letterSpacing: '2px', color: 'white' };
const statusRow = { display: 'flex', alignItems: 'center', gap: '8px', marginTop: '4px' };
const onlineDot = { width: '6px', height: '6px', borderRadius: '50%', background: '#10b981', boxShadow: '0 0 10px #10b981' };
const statusText = { fontSize: '0.6rem', fontWeight: 800, opacity: 0.5, letterSpacing: '1px' };
const closeBtn = { background: 'none', border: 'none', color: 'white', opacity: 0.5, cursor: 'pointer' };

const messageArea = { flex: 1, padding: '25px', overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: '20px' };
const userRow = { display: 'flex', justifyContent: 'flex-end' };
const botRow = { display: 'flex', justifyContent: 'flex-start' };

const botMsg = { maxWidth: '80%', padding: '15px 20px', borderRadius: '20px 20px 20px 5px', background: 'rgba(255,255,255,0.05)', fontSize: '0.9rem', lineHeight: '1.5', color: 'rgba(255,255,255,0.8)', border: '1px solid var(--border)' };
const userMsg = { maxWidth: '80%', padding: '15px 20px', borderRadius: '20px 20px 5px 20px', background: 'var(--grad-main)', fontSize: '0.9rem', lineHeight: '1.5', color: 'white', fontWeight: 600 };

const inputArea = { padding: '20px', display: 'flex', gap: '10px', background: 'rgba(0,0,0,0.2)', borderTop: '1px solid var(--border)' };
const chatInput = { flex: 1, background: 'rgba(255,255,255,0.03)', border: '1px solid var(--border)', padding: '15px 20px', borderRadius: '15px', color: 'white', fontSize: '0.9rem', outline: 'none' };
const sendBtn = { width: '50px', borderRadius: '12px', background: 'var(--primary)', border: 'none', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer' };

export default LiveSupportSentinel;
