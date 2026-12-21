import { useState } from 'react';
import { useSearchParams } from 'react-router';

function toPrice(pValue) {
    const text = String(pValue).trim();
    if (text == '') {
        return '';
    }

    const priceNumber = Math.floor(Number(text));
    if (Number.isNaN(priceNumber) || priceNumber < 0) {
        return null;
    }

    return String(priceNumber);
}

export function useProductFilters(products) {
    const [searchParams, setSearchParams] = useSearchParams();
    const search = searchParams.get('q') ?? '';
    function setSearch(value) {
        setSearchParams({ q: value });
    }
    
    const [minPrice, setMinPrice] = useState('');
    const [maxPrice, setMaxPrice] = useState('');
    const [sortby, setSortby] = useState('ডিফল্ট');
    const [category, setCategory] = useState('সব');

    const searchText = search.trim().toLowerCase();
    const sortingProduct = sortby.trim().toLowerCase();

    const min = minPrice === '' ? 0 : Number(minPrice);
    const max = maxPrice === '' ? Infinity : Number(maxPrice);
    const priceError = min > max;

    let filteredProducts = products.filter((p) => {
        const matchSearch = p.name.toLowerCase().includes(searchText);
        const matchCategory = category === 'সব' || p.category === category;
        const matchPriceRange = priceError || (p.price >= min && p.price <= max);
        return matchSearch && matchCategory && matchPriceRange;
    });

    if (sortingProduct === 'asc') {
        filteredProducts = [...filteredProducts].sort((a, b) => a.price - b.price);
    } else if (sortingProduct === 'desc') {
        filteredProducts = [...filteredProducts].sort((a, b) => b.price - a.price);
    }

    const isFiltering = search !== '' || category !== 'সব' || sortingProduct !== 'ডিফল্ট' || minPrice !== '' || maxPrice !== '';

    function changeMin(value) {
        const price = toPrice(value);
        if (price != null) {
            setMinPrice(price);
        }
    }

    function changeMax(value) {
        const price = toPrice(value);
        if (price != null) {
            setMaxPrice(price);
        }
    }

    function resetFilters() {
        setSearch('');
        setMinPrice('');
        setMaxPrice('');
        setSortby('ডিফল্ট');
        setCategory('সব');
    }

    return {
        search, setSearch, minPrice, setMinPrice, maxPrice, setMaxPrice, sortby, setSortby,
        category, setCategory,
        priceError, isFiltering,
        changeMin, changeMax, resetFilters,
        filteredProducts
    }
}

