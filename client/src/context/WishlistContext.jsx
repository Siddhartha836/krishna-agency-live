import { createContext, useContext, useState, useEffect } from 'react';
import { useAuth } from './AuthContext';
import axios from 'axios';

const WishlistContext = createContext();

export const WishlistProvider = ({ children }) => {
    const { user } = useAuth();
    const [wishlistItems, setWishlistItems] = useState(() => {
        const saved = localStorage.getItem('ka_wishlist');
        return saved ? JSON.parse(saved) : [];
    });

    useEffect(() => {
        if (user) {
            // Fetch server wishlist on login
            axios.get('/api/users/wishlist')
                .then(({ data }) => setWishlistItems(data))
                .catch(err => console.error('Wishlist Sync Error:', err));
        } else {
            // Load local wishlist on logout
            const saved = localStorage.getItem('ka_wishlist');
            setWishlistItems(saved ? JSON.parse(saved) : []);
        }
    }, [user]);

    useEffect(() => {
        if (!user) {
            localStorage.setItem('ka_wishlist', JSON.stringify(wishlistItems));
        }
    }, [wishlistItems, user]);

    const addToWishlist = async (product) => {
        if (!wishlistItems.find(item => item._id === product._id)) {
            setWishlistItems(prev => [...prev, product]);

            if (user) {
                try {
                    await axios.post('/api/users/wishlist', { productId: product._id });
                } catch (err) {
                    console.error('Server Add Error:', err);
                }
            }
        }
    };

    const removeFromWishlist = async (id) => {
        setWishlistItems(prev => prev.filter(item => item._id !== id));

        if (user) {
            try {
                await axios.delete(`/api/users/wishlist/${id}`);
            } catch (err) {
                console.error('Server Remove Error:', err);
            }
        }
    };

    const isInWishlist = (id) => {
        return !!wishlistItems.find(item => item._id === id);
    };

    const toggleWishlist = (product) => {
        if (isInWishlist(product._id)) {
            removeFromWishlist(product._id);
        } else {
            addToWishlist(product);
        }
    };

    return (
        <WishlistContext.Provider value={{ wishlistItems, addToWishlist, removeFromWishlist, isInWishlist, toggleWishlist }}>
            {children}
        </WishlistContext.Provider>
    );
};

export const useWishlist = () => useContext(WishlistContext);
