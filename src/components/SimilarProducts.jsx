import products from '../data/products.js';
import ProductCard from './ProductCard.jsx';
import ProductFilters from '../components/ProductFilters.jsx';
import { useProductFilters } from '../hooks/useProductFilters.js';

function SimilarProducts({ product }) {
    const similarProducts = products.filter((item) => item.category === product.category && item.id !== product.id);
    const filterHook = useProductFilters(similarProducts);

    if (similarProducts.length === 0) {
        return null;
    }

    return (
        <div className="similar-details-box">
            <p className='similar-cat-text'>similar category: {product.category}</p>

            <ProductFilters filters={filterHook} />   

            {filterHook.filteredProducts.length > 0 ? (
                <main className="product-grid">
                    {filterHook.filteredProducts.map((p) => (
                        <ProductCard key={p.id} product={p} />  
                    ))}
                </main>
            ) : ( 
                <div className="no-result">
                    <p>😕 এই ফিল্টারে কিছু পাওয়া যায়নি।</p>
                    <button onClick={filterHook.resetFilters}>সব দেখাও</button>
                </div>
            )}
        </div>
    )
}

export default SimilarProducts;