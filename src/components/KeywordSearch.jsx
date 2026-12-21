function KeywordSearch({ value, onChange, placeholder = '🔍 প্রোডাক্ট খুঁজুন...' }){
    return (
        <input
          type="text"
          placeholder={placeholder}
          value={value}
          onChange={(e) => onChange(e.target.value)}
        />
    );
}

export default KeywordSearch;