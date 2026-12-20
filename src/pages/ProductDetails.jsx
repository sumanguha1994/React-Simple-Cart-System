import { useEffect, useState } from 'react';
import products from '../data/products.js';
import { useParams, Link } from 'react-router';
import ProductCard from '../components/ProductCard.jsx';
import { useCart } from '../context/CartContext.jsx';
import AddToCartBox from '../components/AddToCartBox.jsx';

function ProductDetails() {
    const { addToCart, getQty } = useCart();
    const { id } = useParams();
    const product = products.find((p) => p.id === Number(id));
    const similarProducts = product ? products.filter((item) => item.category === product.category && item.id !== product.id) : [];
    const Qty = getQty(product.id);

    useEffect(() => {
        window.scrollTo({
            top: 0,
            left: 0,
            behavior: 'smooth'
        });
    }, [id]);

    useEffect(() => {
        if(product){
            document.title = `${product.name} - ${product.price} | আমার দোকান`
        }else{
            document.title = 'প্রোডাক্ট পাওয়া যায়নি | আমার দোকান';
        }
    }, [id]);

    if (!product) {
        return (
            <div className="page">
                <h2>প্রোডাক্ট পাওয়া যায়নি 😕</h2>
                <Link to="/">← সব প্রোডাক্টে ফেরো</Link>
            </div>
        );
    }

    return (
        <div className="page">
            <Link to="/">← সব প্রোডাক্ট</Link>
            <div className="details-box">
                <div className="details-image">{product.image}</div>
                <div>
                    <h2>{product.name}</h2>
                    <p>{product.category}</p>
                    <p className="price">₹{product.price}</p>
                    {product.shortDescription && <p>{product.shortDescription}</p>}
                    <hr />
                    {product.longDescription && <p>{product.longDescription}</p>}
                    <AddToCartBox key={product.id} product={product} />
                </div>
            </div>

            {similarProducts.length > 0 && (
                <div className="similar-details-box">
                    <p className='similar-cat-text'>similar category: {product.category}</p>
                    <main className="product-grid">
                        {similarProducts.map((p) => (
                            <ProductCard key={p.id} product={p} />
                        ))}
                    </main>
                </div>
            )}
        </div>
    );
}

export default ProductDetails;