// src/components/SearchBar.jsx
import { useState } from 'react';

const SearchBar = ({ onSearch }) => {
  const [query, setQuery] = useState('');

  const handleChange = (e) => {
    setQuery(e.target.value);
    onSearch(e.target.value);
  };

  return (
    <div className="mb-6">
      <label htmlFor="planet-search" className="block text-sm font-medium text-gray-300 mb-2">
        Search Planets
      </label>
      <div className="relative">
        <svg
          className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M21 21l-4.35-4.35m0 0A7.5 7.5 0 105.636 12.364m0 0A7.5 7.5 0 1112.364 5.636z"
          />
        </svg>
        <input
          type="text"
          id="planet-search"
          placeholder="Enter planet name..."
          value={query}
          onChange={handleChange}
          className="w-full pl-10 pr-4 py-2 bg-white border border-green rounded-lg text-white placeholder-white focus:outline-none focus:ring-2 focus:ring-gray-600 focus:bg-black/90 transition-colors"
        />
      </div>
    </div>
  );
};

export default SearchBar;