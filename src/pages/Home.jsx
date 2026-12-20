import { useState, useEffect } from 'react';
import products from '../data/products.js';
import ProductCard from '../components/ProductCard.jsx';
import PriceInput from '../components/PriceInput.jsx';

const categories = ['সব', ...new Set(products.map((p) => p.category))];
const priceSortingDef = { 'ডিফল্ট': 'ডিফল্ট', 'asc': 'কম থেকে বেশি', 'desc': 'বেশি থেকে কম' };

function Home({ onCartAdd }) {
  const [search, setSearch] = useState('');
  const [minPrice, setMinPrice] = useState('');
  const [maxPrice, setMaxPrice] = useState('');
  const [sortby, setSortby] = useState('ডিফল্ট');
  const [category, setCategory] = useState('সব');

  useEffect(() => {
    document.title = 'ছন্দার দোকান';
  }, []);

  const searchText = search.trim().toLowerCase();
  const sortingProduct = sortby.trim().toLowerCase();

  function toPrice(pValue){
    const text = String(pValue).trim();
    if(text == ''){
      return '';
    }

    const priceNumber = Math.floor(Number(text));
    if(Number.isNaN(priceNumber) || priceNumber < 0){
      return null;
    }

    return String(priceNumber);
  }

  function changeMin(value) {
    const price = toPrice(value);
    if(price != null){
      setMinPrice(price);
    }
  }

  function changeMax(value) {
    const price = toPrice(value);
    if(price != null){
      setMaxPrice(price);
    }
  }

  const min = minPrice === '' ? 0 : Number(minPrice);
  const max = maxPrice === '' ? Infinity : Number(maxPrice);
  const priceError = min > max;

  let filteredProducts = products.filter((p) => {
    const matchSearch = p.name.toLowerCase().includes(searchText);
    const matchCategory = category === 'সব' || p.category === category;
    const matchPriceRange = priceError || (p.price >= min && p.price <= max);
    return matchSearch && matchCategory && matchPriceRange;
  });

  const isFiltering = search !== '' || category !== 'সব' || sortingProduct !== 'ডিফল্ট' || minPrice !== '' || maxPrice !== '';

  if (sortingProduct === 'asc') {
    filteredProducts = [...filteredProducts].sort((a, b) => a.price - b.price);
  } else if (sortingProduct === 'desc') {
    filteredProducts = [...filteredProducts].sort((a, b) => b.price - a.price);
  }

  function resetFilters() {
    setSearch('');
    setMinPrice('');
    setMaxPrice('');
    setSortby('ডিফল্ট');
    setCategory('সব');
  }

  return (
    <div className="page">
      <div className="filters">
        <input
          type="text"
          placeholder="🔍 প্রোডাক্ট খুঁজুন..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <select value={category} onChange={(e) => setCategory(e.target.value)}>
          {categories.map((c) => (
            <option key={c} value={c}>{c}</option>
          ))}
        </select>

        <select value={sortby} onChange={(e) => setSortby(e.target.value)}>
          {Object.entries(priceSortingDef).map(([key, label]) => (
            <option key={key} value={key}>{label}</option>
          ))}
        </select>

        <div className="price-filter">
          দাম:
          <PriceInput
            key={'min-' + minPrice}
            value={minPrice}
            onCommit={changeMin}
            placeholder="সর্বনিম্ন ₹"
          />
          থেকে
          <PriceInput
            key={'max-' + maxPrice}
            value={maxPrice}
            onCommit={changeMax}
            placeholder="সর্বোচ্চ ₹"
          />
          {priceError && (
            <p className="filter-error">⚠️ সর্বনিম্ন দাম সর্বোচ্চের চেয়ে বেশি হতে পারে না</p>
          )}
        </div>

        {isFiltering && (
          <button onClick={resetFilters}>✕ ফিল্টার মুছুন</button>
        )}
      </div>
      <div className="cat-buttons">
        {categories.map((c) => {
          return <button key={c} className={c == category ? 'cat-each-button active' : 'cat-each-button'} value={c} onClick={() => setCategory(c)}>{c}</button>
        })}
      </div>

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