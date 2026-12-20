import { useState } from 'react';

function QtyInput({ qty, onCommit }) {
  const [draft, setDraft] = useState(String(qty));

  function commit() {
    onCommit(draft);
    setDraft(String(qty));
  }

  return (
    <input
      type="number"
      min="1"
      max="10"
      className="qty-input"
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

export default QtyInput;