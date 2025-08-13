// src/components/MapSearch.jsx
import React, { useState } from 'react';
import axios from 'axios';

const MapSearch = ({ onLocationSelect }) => {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState([]);

  const handleSearch = async (e) => {
    const value = e.target.value;
    setQuery(value);
    if (value.length > 2) {
      const response = await axios.get(`https://nominatim.openstreetmap.org/search?format=json&q=${value}`);
      setResults(response.data);
    } else {
      setResults([]);
    }
  };

  const handleSelect = (result) => {
    onLocationSelect({ lat: parseFloat(result.lat), lon: parseFloat(result.lon) });
    setQuery(result.display_name);
    setResults([]);
  };

  return (
    <div className="absolute top-4 left-1/2 -translate-x-1/2 z-[1000] w-full max-w-md px-4">
      <div className="bg-white p-2 rounded-full shadow-lg flex flex-col">
        <input type="text" placeholder="Search address (e.g., Delhi)" className="w-full bg-transparent px-4 py-2 focus:outline-none" value={query} onChange={handleSearch} />
        {results.length > 0 && (
          <ul className="mt-2 border-t">
            {results.map((result) => (
              <li key={result.place_id} onClick={() => handleSelect(result)} className="cursor-pointer p-2 hover:bg-gray-100">
                {result.display_name}
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
};
export default MapSearch;