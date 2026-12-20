import { Link } from 'react-router';
import { useEffect, useRef, useState } from 'react';
import { useCart } from '../context/CartContext.jsx';
import { validateCheckout } from '../utils/validateCheckout.js';

const FIELD_ORDER = ['name', 'phone', 'address', 'pincode'];

function Checkout() {
    const { cart, totalItems, totalPrice, clearCart, appliedCode, discount, finalTotal } = useCart();
    const [form, setForm] = useState({
        name: '',
        phone: '',
        address: '',
        pincode: '',
        payment: 'cod',
    });

    useEffect(() => {
        document.title = `checkout (${cart.length == 0 ? 'খালি' : cart.length}) | আমার দোকান`;
    }, [cart]);

    const [submitted, setSubmitted] = useState(false);
    const [placedOrder, setPlacedOrder] = useState(null);

    const nameRef = useRef(null);
    const phoneRef = useRef(null);
    const addressRef = useRef(null);
    const pincodeRef = useRef(null);
    const refs = { name: nameRef, phone: phoneRef, address: addressRef, pincode: pincodeRef };

    const errors = validateCheckout(form);
    const isValid = Object.keys(errors).length === 0;
    function showError(field) {
        return submitted && errors[field];
    }

    function handleChange(e) {
        const { name, value } = e.target;
        setForm({ ...form, [name]: value });
    }

    function handleSubmit(e) {
        e.preventDefault();
        setSubmitted(true);

        if (!isValid) {
            const firstBad = FIELD_ORDER.find((field) => errors[field]);
            refs[firstBad].current.focus();
            return;
        }

        setPlacedOrder({
            id: 'ORD' + Date.now(),
            name: form.name.trim(),
            items: totalItems,
            total: finalTotal,
            discount: discount,
            payment: form.payment,
        });
        clearCart();
    }

    if (placedOrder) {
        return (
            <div className="page">
                <div className="order-success">
                    <h2>✅ অর্ডার সফল হয়েছে!</h2>
                    <p>ধন্যবাদ, {placedOrder.name}।</p>
                    <p>অর্ডার নম্বর: <strong>{placedOrder.id}</strong></p>
                    <p>{placedOrder.items} পিস পণ্য, মোট ₹{placedOrder.total}</p>
                    <p>পেমেন্ট: {placedOrder.payment === 'cod' ? 'ক্যাশ অন ডেলিভারি' : 'UPI'}</p>
                    <Link to="/" className="checkout-btn">আরও কেনাকাটা করুন</Link>
                </div>
            </div>
        );
    }

    if (cart.length === 0) {
        return (
            <div className="page">
                <h2>Cart খালি, Checkout করার কিছু নেই।</h2>
                <Link to="/">← কেনাকাটা করুন</Link>
            </div>
        );
    }

    return (
        <div className="page">
            <Link to="/cart">← Cart-এ ফিরুন</Link>
            <div className="checkout-layout">
                <form className="checkout-form" onSubmit={handleSubmit} noValidate>
                    <h2>ডেলিভারির তথ্য</h2>

                    <div className="field">
                        <label htmlFor="name">পুরো নাম</label>
                        <input
                            id="name"
                            name="name"
                            ref={nameRef}
                            value={form.name}
                            onChange={handleChange}
                            className={showError('name') ? 'invalid' : ''}
                        />
                        {showError('name') && <p className="field-error">{errors.name}</p>}
                    </div>

                    <div className="field">
                        <label htmlFor="phone">মোবাইল নম্বর</label>
                        <input
                            id="phone"
                            name="phone"
                            type="tel"
                            maxLength={10}
                            ref={phoneRef}
                            value={form.phone}
                            onChange={handleChange}
                            className={showError('phone') ? 'invalid' : ''}
                        />
                        {showError('phone') && <p className="field-error">{errors.phone}</p>}
                    </div>

                    <div className="field">
                        <label htmlFor="address">ঠিকানা</label>
                        <textarea
                            id="address"
                            name="address"
                            rows={3}
                            ref={addressRef}
                            value={form.address}
                            onChange={handleChange}
                            className={showError('address') ? 'invalid' : ''}
                        />
                        {showError('address') && <p className="field-error">{errors.address}</p>}
                    </div>

                    <div className="field">
                        <label htmlFor="pincode">পিনকোড</label>
                        <input
                            id="pincode"
                            name="pincode"
                            inputMode="numeric"
                            maxLength={6}
                            ref={pincodeRef}
                            value={form.pincode}
                            onChange={handleChange}
                            className={showError('pincode') ? 'invalid' : ''}
                        />
                        {showError('pincode') && <p className="field-error">{errors.pincode}</p>}
                    </div>

                    <div className="field">
                        <span className="field-label">পেমেন্ট পদ্ধতি</span>
                        <div className="payment-options">
                            <label>
                                <input
                                    type="radio"
                                    name="payment"
                                    value="cod"
                                    checked={form.payment === 'cod'}
                                    onChange={handleChange}
                                />
                                ক্যাশ অন ডেলিভারি
                            </label>
                            <label>
                                <input
                                    type="radio"
                                    name="payment"
                                    value="upi"
                                    checked={form.payment === 'upi'}
                                    onChange={handleChange}
                                />
                                UPI
                            </label>
                        </div>
                    </div>

                    <button type="submit" className="place-order-btn">
                        অর্ডার করুন (₹{finalTotal})
                    </button>
                </form>

                <aside className="order-summary">
                    <h3>অর্ডারের সারাংশ</h3>
                    {cart.map((item) => (
                        <div key={item.id} className="summary-row">
                            <span>{item.image} {item.name} × {item.qty}</span>
                            <span>₹{item.price * item.qty}</span>
                        </div>
                    ))}
                    <div className="summary-total">
                        <div className="summary-row">
                            <span>মোট ({totalItems} পিস)</span>
                            <span>₹{totalPrice}</span>
                        </div>
                        {discount > 0 && (
                            <div className="summary-row discount-line">
                                <span>ছাড় ({appliedCode})</span>
                                <span>−₹{discount}</span>
                            </div>
                        )}
                        <div className="summary-total">
                            <span>দিতে হবে</span>
                            <span className='final-amount-show'>₹{finalTotal}</span>
                        </div>
                    </div>
                </aside>
            </div>
        </div>
    )
}
export default Checkout;