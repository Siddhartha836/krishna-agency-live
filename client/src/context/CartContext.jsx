import { createContext, useContext, useState, useEffect } from 'react';
import { useAuth } from './AuthContext';
import axios from 'axios';

const CartContext = createContext();

export const CartProvider = ({ children }) => {
    const { user } = useAuth();
    const [cartItems, setCartItems] = useState(() => {
        const saved = localStorage.getItem('ka_cart');
        if (saved) {
            try {
                return JSON.parse(saved);
            } catch (err) {
                console.error('Curation Restoration Failure:', err);
                return [];
            }
        }
        return [];
    });

    const [coupon, setCoupon] = useState(null);
    const [isInitialLoad, setIsInitialLoad] = useState(true);

    // Initial Fetch on Login
    useEffect(() => {
        if (user) {
            axios.get('/api/users/cart')
                .then(({ data }) => {
                    // Format response from backend which has data structure: { product: {}, qty, ... }
                    const formattedCart = data.map(item => ({
                        ...(item.product || {}), 
                        qty: item.qty,
                        installationDetails: item.installationDetails,
                        exchangeDetails: item.exchangeDetails,
                        selectedVariant: item.selectedVariant,
                        cartItemId: item.cartItemId || (item.product ? item.product._id : null)
                    })).filter(item => item.cartItemId); // Filter out logically null products
                    
                    // Merge local cart with remote cart, prioritizing remote format
                    setCartItems(formattedCart);
                    setIsInitialLoad(false);
                })
                .catch(err => {
                    console.error('Cart Sync Curation Error:', err);
                    setIsInitialLoad(false);
                });
        } else {
            const saved = localStorage.getItem('ka_cart');
            if (saved) setCartItems(JSON.parse(saved));
            setIsInitialLoad(false);
        }
    }, [user]);

    // Save to Local & Backend on Change
    useEffect(() => {
        if (!isInitialLoad) {
            localStorage.setItem('ka_cart', JSON.stringify(cartItems));
            if (user) {
                // Formatting payload for backend
                const payload = cartItems.map(item => ({
                    product: item._id,
                    qty: item.qty,
                    installationDetails: item.installationDetails,
                    exchangeDetails: item.exchangeDetails,
                    selectedVariant: item.selectedVariant,
                    cartItemId: item.cartItemId
                }));
                axios.put('/api/users/cart', { cartItems: payload })
                    .catch(err => console.error('Cart Backend Sync Failed:', err));
            }
        }
    }, [cartItems, user, isInitialLoad]);

    // Calculations
    const cartCount = cartItems.reduce((acc, item) => acc + item.qty, 0);
    const subtotal = cartItems.reduce((acc, item) => {
        const itemPrice = item.price;
        const installCost = item.installationDetails?.isRequired ? 499 : 0;
        const exchangeVal = item.exchangeDetails?.applied ? item.exchangeDetails.value : 0;
        return acc + ((itemPrice + installCost - exchangeVal) * item.qty);
    }, 0);

    // Enhanced Add to Cart with Variants Support
    const addToCart = (product, qty = 1, options = {}) => {
        let installation = options.installation || (options.isRequired !== undefined ? options : { isRequired: false });
        let exchange = options.exchange || { applied: false, value: 0 };
        let selectedVariant = options.selectedVariant || {};

        let variantKey = Object.keys(selectedVariant).length ? '__' + Object.values(selectedVariant).join('-').replace(/\s+/g, '_') : '';
        let cartItemId = product._id + variantKey;

        setCartItems(prev => {
            const existItem = prev.find((x) => x.cartItemId === cartItemId);
            if (existItem) {
                return prev.map((x) =>
                    x.cartItemId === existItem.cartItemId
                        ? { ...x, qty: x.qty + qty, installationDetails: installation, exchangeDetails: exchange }
                        : x
                );
            } else {
                return [...prev, { ...product, qty, installationDetails: installation, exchangeDetails: exchange, selectedVariant, cartItemId }];
            }
        });
    };

    // Explicit quantity update
    const updateCartQty = (cartItemId, checkQty) => {
        setCartItems(prev => prev.map(item =>
            item.cartItemId === cartItemId ? { ...item, qty: Math.max(1, checkQty) } : item
        ));
    };

    const removeFromCart = (cartItemId) => {
        setCartItems(prev => prev.filter((x) => x.cartItemId !== cartItemId));
    };

    const clearCart = () => {
        setCartItems([]);
        setCoupon(null);
    };

    // Coupon Handler
    const applyCoupon = (code) => {
        // Hardcoded coupons for demonstration
        const coupons = {
            'WELCOME10': { type: 'percent', val: 10, min: 1000 },
            'FLAT500': { type: 'flat', val: 500, min: 5000 },
            'KA2025': { type: 'percent', val: 15, min: 10000 }
        };

        const found = coupons[code.toUpperCase()];
        if (found) {
            if (subtotal >= found.min) {
                setCoupon({ code: code.toUpperCase(), ...found });
                return { success: true, message: 'Coupon Applied Successfully!' };
            }
            return { success: false, message: `Minimum cart value of ₹${found.min} required.` };
        }
        return { success: false, message: 'Invalid Coupon Code' };
    };

    const removeCoupon = () => setCoupon(null);

    // Discount Calculation
    let discount = 0;
    if (coupon) {
        if (coupon.type === 'percent') {
            discount = Math.floor((subtotal * coupon.val) / 100);
        } else {
            discount = coupon.val;
        }
    }

    // Shipping Calculation (Free above 50,000)
    const shippingCost = subtotal > 50000 || subtotal === 0 ? 0 : 500;

    // Final Total
    const grandTotal = Math.max(0, subtotal - discount + shippingCost);

    return (
        <CartContext.Provider value={{
            cartItems, addToCart, removeFromCart, updateCartQty,
            clearCart, cartCount, subtotal,
            applyCoupon, removeCoupon, coupon, discount,
            shippingCost, grandTotal
        }}>
            {children}
        </CartContext.Provider>
    );
};

export const useCart = () => useContext(CartContext);
