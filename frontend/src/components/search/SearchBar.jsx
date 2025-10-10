import { useState, useEffect, useRef } from 'react';
import { debounce } from '../../utils/helpers';
import './SearchBar.css';

const SearchBar = ({ onSearch, placeholder = "Rechercher..." }) => {
  const [query, setQuery] = useState('');
  const [isFocused, setIsFocused] = useState(false);
  const inputRef = useRef(null);

  // Debounce la recherche
  const debouncedSearch = useRef(
    debounce((searchQuery) => {
      onSearch(searchQuery);
    }, 300)
  ).current;

  useEffect(() => {
    if (query.trim()) {
      debouncedSearch(query);
    } else {
      onSearch('');
    }
  }, [query, debouncedSearch, onSearch]);

  const handleClear = () => {
    setQuery('');
    onSearch('');
    inputRef.current.focus();
  };

  return (
    <div className={`search-bar ${isFocused ? 'focused' : ''}`}>
      <div className="search-icon">??</div>
      <input
        ref={inputRef}
        type="text"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        onFocus={() => setIsFocused(true)}
        onBlur={() => setIsFocused(false)}
        placeholder={placeholder}
        className="search-input"
      />
      {query && (
        <button onClick={handleClear} className="search-clear">
          ×
        </button>
      )}
    </div>
  );
};

export SearchBar;
