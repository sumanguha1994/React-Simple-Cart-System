import { useState } from 'react';

function PriceInput({ value, onCommit, placeholder }) {
  const [draft, setDraft] = useState(value);

  function commit() {
    onCommit(draft);
    setDraft(value);
  }

  return (
    <input
      type="number"
      min="0"
      className="price-input"
      placeholder={placeholder}
      value={draft}
      onChange={(e) => setDraft(e.target.value)}
      onBlur={commit}
      onKeyDown={(e) => {
        if (e.key === 'Enter') {
          commit();
        }
      }}
    />
  );
}

export default PriceInput;