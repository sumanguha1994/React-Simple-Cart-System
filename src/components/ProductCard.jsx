import { Link } from 'react-router';
import { useState, useEffect } from 'react';
import { useCart } from '../context/CartContext.jsx';

function ProductCard({ product, onAfterAdd }) {
    const { addToCart, getQty, increase, decrease } = useCart();
    const [isFav, setIsFav] = useState(false);
    const [isBookmarked, setIsBookmarked] = useState(false);
    const Qty = getQty(product.id);

    function handleAdd() {
        addToCart(product);
        onAfterAdd?.();
    }

    return (
        <div className="card">
            <div className="card-top-actions">
                <button
                    type="button"
                    className={`icon-btn fav-btn ${isFav ? 'active' : ''}`}
                    onClick={() => setIsFav(!isFav)}
                    title={isFav ? 'ফেভারিট থেকে সরান' : 'ফেভারিট করুন'}
                >
                    {isFav ? '❤️' : '🤍'}
                </button>

                <button
                    type="button"
                    className={`icon-btn bookmark-btn ${isBookmarked ? 'active' : ''}`}
                    onClick={() => setIsBookmarked(!isBookmarked)}
                    title={isBookmarked ? 'বুকমার্ক সরান' : 'সেভ / বুকমার্ক করুন'}
                >
                    {isBookmarked ? '🔖' : '📑'}
                </button>
            </div>
            <div className="card-body">
                <Link to={`/product/${product.id}`} className="card-link">
                    <div className="image">{product.image}</div>
                    <h3>{product.name}</h3>
                </Link>
                <p>{product.category}</p>
                <p className="price">₹{product.price}</p>
            </div>
            <div className="card-footer">
                {Qty >= 1 ? (
                    <div className="cart-action-row">
                        <button
                            type="button"
                            onClick={handleAdd}
                            className="cart-btn product-in-cart"
                        >
                            ✓ Cart
                        </button>

                        <div className="qty-control">
                            <button
                                type="button"
                                className="qty-btn"
                                onClick={() => decrease(product.id)}
                            >
                                −
                            </button>
                            <span className="qty-value">{Qty}</span>
                            <button
                                type="button"
                                className="qty-btn"
                                onClick={() => increase(product.id)}
                            >
                                +
                            </button>
                        </div>
                    </div>
                ) : (
                    <button
                        type="button"
                        onClick={handleAdd}
                        className="cart-btn"
                    >
                        Cart-এ যোগ করো
                    </button>
                )}
            </div>
        </div>
    );
}

export default ProductCard;