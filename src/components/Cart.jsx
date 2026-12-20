import { useEffect, useState } from 'react';
import { Link } from 'react-router';
import products from '../data/products.js';
import ProductCard from './ProductCard.jsx';
import { useCart } from '../context/CartContext.jsx';
import QtyInput from './QtyInput.jsx';

const FREE_DELIVERY_LIMIT = 5000;
const COUPONS = {
    SAVE10: { percent: 10, min: 0 },
    BIG20: { percent: 20, min: 20000 },
};

function Cart() {
    const {
        cart: items,
        increase: onIncrease,
        decrease: onDecrease,
        removeFromCart: onRemove,
        getQty: getQty,
        setQty: setQty,
        appliedCode, coupon, couponActive, discount, finalTotal,
        applyCoupon, removeCoupon,
    } = useCart();

    const [couponInput, setCouponInput] = useState('');
    const [couponMsg, setCouponMsg] = useState('');
    const total = items.reduce((sum, item) => sum + (item.price * item.qty), 0);

    const cartcategories = [...new Set(items.map((item) => item.category))];
    const cartIds = items.map((item) => item.id);
    const totalQty = items.reduce((sum, item) => sum + item.qty, 0);

    function scrollToTop(product) {
        window.scrollTo({
            top: 0,
            left: 0,
            behavior: 'smooth'
        });
    }

    useEffect(() => {
        document.title = `Cart (${items.length == 0 ? 'খালি' : items.length}) | আমার দোকান`;
    }, [items]);

    if (items.length === 0) {
        return (
            <div className='page'>
                <aside className="cart">
                    <h2>🛒 Cart</h2>
                    <Link to="/">Cart খালি। কিছু যোগ করো!</Link>
                </aside>
            </div>
        );
    }

    function getCategoryQty(category) {
        return items.filter((item) => {
            return item.category === category
        }).reduce((sum, item) => sum + item.qty, 0);
    }

    function handleCouponSubmit(e) {
        e.preventDefault();
        const msg = applyCoupon(couponInput);
        setCouponMsg(msg);
        if (msg === '') {
            setCouponInput('');
        }
    }

    return (
        <div className="page">
            <Link to="/">← সব প্রোডাক্ট</Link>
            <aside className="cart cart-page">
                <h2>🛒 Cart — {`${cartcategories.length} ক্যাটাগরি ${items.length} ধরনের পণ্য, ${totalQty} পিস`}</h2>
                {/* টেবিলে */}
                <div className="table-container">
                    <table className="product-table">
                        <thead>
                            <tr>
                                <th>পণ্য (Product)</th>
                                <th>QTY (Quantity)</th>
                                <th>দাম (Price)</th>
                                <th>শ্রেণি (Category)</th>
                                <th>অ্যাকশন (Action)</th>
                            </tr>
                        </thead>
                        <tbody>
                            {items.map((item, index) => (
                                <tr key={index}>
                                    <td className="product-info">
                                        <Link to={`/product/${item.id}`} className="card-link">
                                            <span className="product-emoji">{item.image}</span>
                                            <span>{item.name}</span>
                                        </Link>
                                    </td>
                                    <td>
                                        <div className="qty">
                                            <button onClick={() => onDecrease(item.id)}>−</button>
                                            <span>
                                                <QtyInput
                                                    key={item.qty}
                                                    qty={item.qty}
                                                    onCommit={(value) => setQty(item.id, value)}
                                                />
                                            </span>
                                            <button onClick={() => onIncrease(item.id)}>+</button>
                                        </div>
                                    </td>
                                    <td className="product-price">
                                        ₹{item.qty * item.price}
                                        {
                                            item.qty > 1 && (
                                                <small className="qty-sup">(per QTY: /₹{item.price})</small>
                                            )
                                        }
                                    </td>
                                    <td className="product-qty">
                                        {item.category} X {getCategoryQty(item.category)}
                                    </td>
                                    <td className="product-action">
                                        <button className="remove-btn" onClick={() => onRemove(item.id)} title="বাদ দিন"> ✕ </button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>

                <div className='coupon-section'>
                    <div>
                        <p>ℹ️ ₹5000 বা তার বেশি কেনাকাটায় ফ্রি ডেলিভারি</p>
                        <p>Status: {total >= FREE_DELIVERY_LIMIT ? "🎉 ফ্রি ডেলিভারি!" : `আরও ₹${FREE_DELIVERY_LIMIT - total} কিনলে ফ্রি ডেলিভারি`}</p>
                        <form className="coupon-box" onSubmit={handleCouponSubmit}>
                            <input
                                className="coupon-input"
                                placeholder="কুপন কোড লিখুন"
                                value={couponInput}
                                onChange={(e) => {
                                    setCouponInput(e.target.value);
                                    setCouponMsg('');
                                }}
                            />
                            <button type="submit" className="coupon-btn">প্রয়োগ করো</button>
                        </form>
                        {couponMsg && <p className="coupon-error">❌ {couponMsg}</p>}
                        {coupon && (
                            couponActive ? (
                                <p className="coupon-success">
                                    ✅ {appliedCode} প্রয়োগ হয়েছে, {coupon.percent}% ছাড়
                                    <button className="coupon-remove" onClick={removeCoupon}>✕ সরাও</button>
                                </p>
                            ) : (
                                <p className="coupon-error">
                                    ⚠️ {appliedCode}-এর জন্য অন্তত ₹{coupon.min} কেনাকাটা লাগবে (আরও ₹{coupon.min - total})
                                    <button className="coupon-remove" onClick={removeCoupon}>✕ সরাও</button>
                                </p>
                            )
                        )}
                    </div>
                    <div>
                        <p className="total">মোট পণ্য: {items.length}, দাম: ₹{total}</p>
                        <p className="discount-line">ছাড়: −₹{discount}</p>
                        <p className="final-total">দিতে হবে: ₹{finalTotal}</p>
                        <Link to="/checkout" className="checkout-btn">Checkout করুন →</Link>
                    </div>
                </div>

            </aside>

            {cartcategories.map((category) => {
                const suggestions = products.filter((p) => {
                    return p.category === category && !cartIds.includes(p.id)
                });

                if (suggestions.length === 0) {
                    return null;
                }
                return (
                    <div key={category} className="similar-details-box">
                        <h3>আরও দেখুন: {category} (Cart-এ: {getCategoryQty(category)} পিস) (মোট পণ্য: {suggestions.length})</h3>
                        <div className="product-grid">
                            {suggestions.map((p) => (
                                <ProductCard key={p.id} product={p} onAfterAdd={scrollToTop} />
                            ))}
                        </div>
                    </div>
                );
            })}
        </div>
    );
}

export default Cart;