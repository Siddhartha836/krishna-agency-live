import { createContext, useContext, useState, useEffect } from 'react';

const CompareContext = createContext();

export const CompareProvider = ({ children }) => {
    const [compareItems, setCompareItems] = useState(() => {
        try {
            const saved = localStorage.getItem('ka_compare');
            return saved ? JSON.parse(saved) : [];
        } catch (e) {
            return [];
        }
    });

    useEffect(() => {
        localStorage.setItem('ka_compare', JSON.stringify(compareItems));
    }, [compareItems]);

    const addToCompare = (product) => {
        if (compareItems.find(item => item._id === product._id)) {
            return { success: false, message: 'Already in comparison list' };
        }
        if (compareItems.length >= 3) {
            return { success: false, message: 'Can compare max 3 items' };
        }
        // Check category consistency (optional but good for UX)
        if (compareItems.length > 0 && compareItems[0].category !== product.category) {
            return { success: false, message: `Compare only similar items (Current: ${compareItems[0].category})` };
        }

        setCompareItems(prev => [...prev, product]);
        return { success: true, message: 'Added to comparison' };
    };

    const removeFromCompare = (id) => {
        setCompareItems(prev => prev.filter(item => item._id !== id));
    };

    const clearCompare = () => setCompareItems([]);

    return (
        <CompareContext.Provider value={{ compareItems, addToCompare, removeFromCompare, clearCompare }}>
            {children}
        </CompareContext.Provider>
    );
};

export const useCompare = () => useContext(CompareContext);
