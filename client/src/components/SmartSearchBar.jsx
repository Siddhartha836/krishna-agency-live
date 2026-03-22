import { useState, useEffect, useRef } from 'react';
import { Search, X, Mic } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { motion, AnimatePresence } from 'framer-motion';

const SmartSearchBar = () => {
    const [query, setQuery] = useState('');
    const [suggestions, setSuggestions] = useState([]);
    const [showSuggestions, setShowSuggestions] = useState(false);
    const [isListening, setIsListening] = useState(false);
    const navigate = useNavigate();
    const searchRef = useRef(null);

    const handleVoiceSearch = () => {
        if (!('webkitSpeechRecognition' in window)) {
            alert('Voice search not supported in this browser.');
            return;
        }

        const recognition = new window.webkitSpeechRecognition();
        recognition.continuous = false;
        recognition.interimResults = false;
        recognition.lang = 'en-US';

        recognition.onstart = () => setIsListening(true);
        recognition.onend = () => setIsListening(false);
        recognition.onresult = (event) => {
            const transcript = event.results[0][0].transcript;
            setQuery(transcript);
            navigate(`/products?search=${transcript}`);
        };

        recognition.start();
    };

    useEffect(() => {
        const fetchSuggestions = async () => {
            if (query.trim().length > 1) {
                try {
                    const { data } = await axios.get(`/api/products/suggestions?search=${query}`);
                    setSuggestions(data);
                } catch (error) {
                    console.error('Search Error', error);
                }
            } else {
                setSuggestions([]);
            }
        };

        const timeoutId = setTimeout(() => {
            fetchSuggestions();
        }, 300); // Debounce

        return () => clearTimeout(timeoutId);
    }, [query]);

    // Close suggestions on click outside
    useEffect(() => {
        const handleClickOutside = (event) => {
            if (searchRef.current && !searchRef.current.contains(event.target)) {
                setShowSuggestions(false);
            }
        };
        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);

    const handleSearch = (e) => {
        e.preventDefault();
        if (query.trim()) {
            navigate(`/products?search=${query}`);
            setShowSuggestions(false);
        }
    };

    const handleSuggestionClick = (keyword) => {
        setQuery(keyword);
        navigate(`/products?search=${keyword}`);
        setShowSuggestions(false);
    };

    return (
        <div ref={searchRef} style={{ position: 'relative', width: '100%', maxWidth: '500px' }}>
            <form onSubmit={handleSearch} style={{ display: 'flex', alignItems: 'center', background: 'rgba(255,255,255,0.05)', borderRadius: '50px', padding: '0.5rem 1.5rem', border: '1px solid rgba(255,255,255,0.1)' }}>
                <input
                    type="text"
                    placeholder="Search for masterpieces..."
                    value={query}
                    onChange={(e) => {
                        setQuery(e.target.value);
                        setShowSuggestions(true);
                    }}
                    onFocus={() => setShowSuggestions(true)}
                    style={{ background: 'transparent', border: 'none', color: 'white', flex: 1, outline: 'none', fontSize: '0.9rem' }}
                />

                {query && (
                    <X size={16} style={{ cursor: 'pointer', opacity: 0.5, margin: '0 10px' }} onClick={() => setQuery('')} />
                )}

                <Mic
                    size={16}
                    style={{ cursor: 'pointer', opacity: isListening ? 1 : 0.5, color: isListening ? '#ef4444' : 'white', margin: '0 10px' }}
                    onClick={handleVoiceSearch}
                />

                <button type="submit" style={{ background: 'none', border: 'none', color: 'var(--primary)', cursor: 'pointer', display: 'flex' }}>
                    <Search size={20} />
                </button>
            </form>

            <AnimatePresence>
                {showSuggestions && suggestions.length > 0 && (
                    <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 10 }}
                        style={{
                            position: 'absolute',
                            top: '110%',
                            left: 0,
                            right: 0,
                            background: 'rgba(20, 20, 30, 0.95)',
                            backdropFilter: 'blur(20px)',
                            borderRadius: '16px',
                            border: '1px solid rgba(255,255,255,0.1)',
                            overflow: 'hidden',
                            zIndex: 1000,
                            boxShadow: '0 10px 40px rgba(0,0,0,0.5)'
                        }}
                    >
                        {suggestions.map((product) => (
                            <div
                                key={product._id}
                                onClick={() => handleSuggestionClick(product.name)}
                                style={{
                                    padding: '12px 20px',
                                    display: 'flex',
                                    alignItems: 'center',
                                    gap: '15px',
                                    cursor: 'pointer',
                                    borderBottom: '1px solid rgba(255,255,255,0.05)',
                                    transition: '0.2s',
                                    ':hover': { background: 'rgba(255,255,255,0.05)' }
                                }}
                                className="suggestion-item"
                            >
                                <img src={product.image} alt={product.name} style={{ width: '40px', height: '40px', borderRadius: '8px', objectFit: 'cover' }} />
                                <div>
                                    <p style={{ fontWeight: 600, fontSize: '0.9rem', color: 'white' }}>{product.name}</p>
                                    <p style={{ fontSize: '0.7rem', opacity: 0.5 }}>{product.category}</p>
                                </div>
                            </div>
                        ))}
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
};

export default SmartSearchBar;
