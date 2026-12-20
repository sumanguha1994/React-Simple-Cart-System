import { createRoot } from 'react-dom/client'
// import { BrowserRouter } from 'react-router';
import { HashRouter } from 'react-router';
import { CartProvider } from './context/CartContext.jsx';
import App from './App.jsx'
import './style.css';

const box = document.getElementById('root');
createRoot(box).render(
    // <BrowserRouter>
    <HashRouter>
        <CartProvider>
            <App />
        </CartProvider>
    </HashRouter>
    // </BrowserRouter>
)
