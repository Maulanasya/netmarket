import React, { createContext, useContext, useState, useEffect } from 'react';
import { usePage } from '@inertiajs/react';

const CompareContext = createContext();

export function CompareProvider({ children }) {
    const { props } = usePage();
    const userId = props?.auth?.user?.id || null;

    const [compareItems, setCompareItems] = useState([]);

    useEffect(() => {
        try {
            if (userId) {
                const saved = localStorage.getItem(`compare_user_${userId}`);
                setCompareItems(saved ? JSON.parse(saved) : []);
            } else {
                setCompareItems([]);
            }
        } catch (e) {
            setCompareItems([]);
        }
    }, [userId]);

    useEffect(() => {
        try {
            if (userId) {
                localStorage.setItem(`compare_user_${userId}`, JSON.stringify(compareItems));
            }
        } catch (e) {}
    }, [compareItems, userId]);

    const toggleCompare = (product) => {
        if (!userId) {
            alert('Silakan masuk ke akun Anda terlebih dahulu untuk menggunakan fitur perbandingan!');
            return;
        }
        setCompareItems(prev => {
            const exists = prev.some(item => item.id === product.id);
            if (exists) {
                return prev.filter(item => item.id !== product.id);
            }
            if (prev.length >= 4) {
                alert('Batas maksimal perbandingan adalah 4 perangkat!');
                return prev;
            }
            return [...prev, product];
        });
    };

    const clearCompare = () => {
        setCompareItems([]);
        if (userId) {
            try {
                localStorage.removeItem(`compare_user_${userId}`);
            } catch (e) {}
        }
    };

    return (
        <CompareContext.Provider value={{
            compareItems,
            toggleCompare,
            clearCompare
        }}>
            {children}
        </CompareContext.Provider>
    );
}

export function useCompare() {
    const context = useContext(CompareContext);
    if (!context) {
        return { compareItems: [], toggleCompare: () => {}, clearCompare: () => {} };
    }
    return context;
}