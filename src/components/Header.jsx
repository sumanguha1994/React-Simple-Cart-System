import { Link } from 'react-router';
import { useCart } from '../context/CartContext.jsx';

function Header() {
  const { totalItems, totalPrice, clearCart } = useCart();

  return (
    <header className="header">
      <h1>🛒 ছন্দার দোকান</h1>
      <div className='header-button'>
        <Link to="/cart" className="cart-btn">Cart ({totalItems >= 1 ? `${totalItems} পিস পণ্য, দাম: ₹${totalPrice}` : `খালি`})</Link>
        <button onClick={clearCart}>Clear</button>
      </div>
    </header>
  );
}

export default Header;