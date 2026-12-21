import KeywordSearch from '../components/KeywordSearch.jsx';
import PriceInput from '../components/PriceInput.jsx';

const priceSortingDef = { 'ডিফল্ট': 'ডিফল্ট', 'asc': 'কম থেকে বেশি', 'desc': 'বেশি থেকে কম' };

function ProductFilters({ filters, categories }) {
    return(
        <>
            <div className="filters">
                <KeywordSearch value={filters.search} onChange={filters.setSearch} placeholder="🔍 অর্ডার খুঁজুন..." />
                
                {categories && (
                    <select value={filters.category} onChange={(e) => filters.setCategory(e.target.value)}>
                        {categories.map((c) => (
                            <option key={c} value={c}>{c}</option>
                        ))}
                    </select>
                )}

                <select value={filters.sortby} onChange={(e) => filters.setSortby(e.target.value)}>
                    {Object.entries(priceSortingDef).map(([key, label]) => (
                        <option key={key} value={key}>{label}</option>
                    ))}
                </select>

                <div className="price-filter">
                    দাম:
                    <PriceInput
                        key={'min-' + filters.minPrice}
                        value={filters.minPrice}
                        onCommit={filters.changeMin}
                        placeholder="সর্বনিম্ন ₹"
                    />
                    থেকে
                    <PriceInput
                        key={'max-' + filters.maxPrice}
                        value={filters.maxPrice}
                        onCommit={filters.changeMax}
                        placeholder="সর্বোচ্চ ₹"
                    />
                    {filters.priceError && (
                        <p className="filter-error">⚠️ সর্বনিম্ন দাম সর্বোচ্চের চেয়ে বেশি হতে পারে না</p>
                    )}
                </div>

                {filters.isFiltering && (
                    <button onClick={filters.resetFilters}>✕ ফিল্টার মুছুন</button>
                )}
            </div>
            {categories && (
                <div className="cat-buttons">
                    {categories.map((c) => {
                        return <button key={c} className={c == filters.category ? 'cat-each-button active' : 'cat-each-button'} value={c} onClick={() => filters.setCategory(c)}>{c}</button>
                    })}
                </div>
            )}
        </>
    )
}

export default ProductFilters;