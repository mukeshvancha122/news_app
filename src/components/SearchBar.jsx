import React, { useState, useEffect } from 'react';

const SearchBar = ({ onSearch }) => {
  const [query, setQuery] = useState('');
  
  useEffect(() => {
    const timer = setTimeout(() => {
      onSearch(query);
    }, 500); // Debounce: 500ms after typing stops

    return () => clearTimeout(timer);
  }, [query, onSearch]);

  return (
    <input
      type="text"
      placeholder="Search news..."
      value={query}
      onChange={(e) => setQuery(e.target.value)}
      style={{ padding: '10px', width: '80%', margin: '20px 0', fontSize: '16px' }}
    />
  );
};

export default SearchBar;
