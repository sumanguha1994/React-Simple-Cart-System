import { useState, useEffect } from 'react';
import products from '../data/products.js';
import ProductCard from '../components/ProductCard.jsx';
import ProductFilters from '../components/ProductFilters.jsx';
import { useProductFilters } from '../hooks/useProductFilters.js';

const categories = ['সব', ...new Set(products.map((p) => p.category))];

function Home({ onCartAdd }) {
  const filterHook = useProductFilters(products);
  const filteredProducts = filterHook.filteredProducts;

  useEffect(() => {
    document.title = 'ছন্দার দোকান';
  }, []);

  return (
    <div className="page">

      <ProductFilters filters={filterHook} categories={categories} />   

      <p className="result-count">{filteredProducts.length}টি প্রোডাক্ট</p>

      {filteredProducts.length > 0 ? (
        <div className="product-grid">
          {filteredProducts.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      ) : (
        <div className="no-result">
          <p>😕 কিছু পাওয়া যায়নি।</p>
          <button onClick={resetFilters}>সব প্রোডাক্ট দেখাও</button>
        </div>
      )}
    </div>
  );
}

export default Home;