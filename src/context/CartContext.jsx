import { createContext, useContext, useState, useReducer, useEffect } from 'react';
import { cartReducer } from './cartReducer.js';
import COUPONS from '../data/coupons.js';

const CartContext = createContext(null);

function loadCart() {
    try {
        const saved = localStorage.getItem('cart');
        return saved ? JSON.parse(saved) : [];
    } catch {
        return [];
    }
}

export function CartProvider({ children }) {
    const [cart, dispatch] = useReducer(cartReducer, [], loadCart);
    const [appliedCode, setAppliedCode] = useState('');

    useEffect(() => {
        localStorage.setItem('cart', JSON.stringify(cart))
    }, [cart]);

    function addToCart(product, qty = 1) {
        dispatch({ type: 'ADD', product: product, qty: qty });
    }

    function increase(id) {
        dispatch({ type: 'INCREASE', id });
    }

    function decrease(id) {
        dispatch({ type: 'DECREASE', id });
    }

    function removeFromCart(id) {
        dispatch({ type: 'REMOVE', id });
    }

    function clearCart() {
        dispatch({ type: 'CLEAR' });
        setAppliedCode('');
    }

    function setQty(id, qty){
        dispatch({ type: 'SETQTY', id: id, qty: qty });
    }

    function getQty(id) {
        const item = cart.find((i) => i.id === id);
        return item ? item.qty : 0;
    }

    function applyCoupon(couponInput) {
        const couponCode = couponInput.trim().toUpperCase();

        if (couponInput === '') {
            setCouponMsg('কুপন কোড লিখুন');
            return;
        }

        if (!COUPONS[couponCode]) {
            setCouponMsg(`"${couponCode}" সঠিক কুপন নয়`);
            return;
        }

        setAppliedCode(couponCode);
        return;
    }

    function removeCoupon(){
        setAppliedCode(''); 
    }

    const totalItems = cart.reduce((sum, item) => sum + item.qty, 0);
    const totalPrice = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
    {/* coupon */ }
    const coupon = appliedCode ? COUPONS[appliedCode] : null;
    const couponActive = coupon !== null && totalPrice >= coupon.min;
    const discount = couponActive ? Math.floor((totalPrice * coupon.percent) / 100) : 0;
    const finalTotal = totalPrice - discount;

    const value = {
        cart,
        addToCart,increase,decrease,removeFromCart,clearCart,
        getQty,setQty,
        totalItems,totalPrice,
        appliedCode, coupon, couponActive, discount, finalTotal,
        applyCoupon, removeCoupon,
    };

    return <CartContext value={value}>{children}</CartContext>;
}

export function useCart() {
    const context = useContext(CartContext);
    if (!context) {
        throw new Error('useCart() শুধু CartProvider-এর ভেতরে ব্যবহার করা যায়');
    }
    return context;
}
