import React, { createContext, useContext, useState, useEffect } from 'react';
import { usePage } from '@inertiajs/react';

const CartContext = createContext();

export function CartProvider({ children }) {
    const { props } = usePage();
    const userId = props?.auth?.user?.id || null;

    const [cart, setCart] = useState([]);

    useEffect(() => {
        try {
            if (userId) {
                const saved = localStorage.getItem(`cart_user_${userId}`);
                setCart(saved ? JSON.parse(saved) : []);
            } else {
                setCart([]);
            }
        } catch (e) {
            setCart([]);
        }
    }, [userId]);

    useEffect(() => {
        try {
            if (userId) {
                localStorage.setItem(`cart_user_${userId}`, JSON.stringify(cart));
            }
        } catch (e) {}
    }, [cart, userId]);

    const addToCart = (product, qty = 1) => {
        if (!userId) return;
        setCart(prev => {
            const existing = prev.find(item => item.id === product.id);
            if (existing) {
                return prev.map(item =>
                    item.id === product.id ? { ...item, quantity: item.quantity + qty } : item
                );
            }
            return [...prev, { ...product, quantity: qty }];
        });
    };

    const removeFromCart = (id) => {
        setCart(prev => prev.filter(item => item.id !== id));
    };

    const updateQuantity = (id, quantity) => {
        if (quantity <= 0) {
            removeFromCart(id);
            return;
        }
        setCart(prev => prev.map(item => item.id === id ? { ...item, quantity } : item));
    };

    const clearCart = () => {
        setCart([]);
        if (userId) {
            try {
                localStorage.removeItem(`cart_user_${userId}`);
            } catch (e) {}
        }
    };

    const totalCount = cart.reduce((sum, item) => sum + item.quantity, 0);
    const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);

    return (
        <CartContext.Provider value={{
            cart,
            addToCart,
            removeFromCart,
            updateQuantity,
            clearCart,
            totalCount,
            subtotal
        }}>
            {children}
        </CartContext.Provider>
    );
}

export function useCart() {
    const context = useContext(CartContext);
    if (!context) {
        return { cart: [], totalCount: 0, subtotal: 0, addToCart: () => {}, removeFromCart: () => {}, updateQuantity: () => {}, clearCart: () => {} };
    }
    return context;
}