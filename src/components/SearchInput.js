import React, { useState, useCallback } from 'react';
import './SearchInput.css';

const SearchInput = ({ 
  value, 
  onChange, 
  placeholder = 'Search...', 
  onClear,
  debounceMs = 300,
  className = ''
}) => {
  const [localValue, setLocalValue] = useState(value || '');

  const handleChange = useCallback((e) => {
    const newValue = e.target.value;
    setLocalValue(newValue);
    
    // Debounced onChange
    clearTimeout(window.searchTimeout);
    window.searchTimeout = setTimeout(() => {
      onChange(newValue);
    }, debounceMs);
  }, [onChange, debounceMs]);

  const handleClear = useCallback(() => {
    setLocalValue('');
    if (onClear) {
      onClear();
    }
    onChange('');
  }, [onChange, onClear]);

  const handleKeyDown = useCallback((e) => {
    if (e.key === 'Escape') {
      handleClear();
    }
  }, [handleClear]);

  return (
    <div className={`search-input-wrapper ${className}`}>
      <span className="search-icon">🔍</span>
      <input
        type="text"
        className="search-input"
        value={localValue}
        onChange={handleChange}
        onKeyDown={handleKeyDown}
        placeholder={placeholder}
        aria-label="Search"
      />
      {localValue && (
        <button 
          className="search-clear"
          onClick={handleClear}
          aria-label="Clear search"
        >
          ✕
        </button>
      )}
    </div>
  );
};

export default SearchInput;