import React, { useState } from "react";

const SearchBar = ({ onSearch }) => {
  const [searchTerm, setSearchTerm] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (searchTerm.trim()) {
      onSearch(searchTerm.trim());
    }
  };

  const handleInputChange = (e) => {
    setSearchTerm(e.target.value);
  };

  return (
    <div className="w-full max-w-4xl mx-auto">
      <form onSubmit={handleSubmit} className="relative">
        <div className="relative flex items-center">
          <input
            type="text"
            value={searchTerm}
            onChange={handleInputChange}
            placeholder="Search for food products... (e.g., 'Coca Cola', 'Organic Milk', 'Whole Wheat Bread')"
            className="w-full px-6 py-4 pr-16 text-lg border-2 border-gray-300 rounded-full focus:border-green-500 focus:ring-2 focus:ring-green-200 focus:outline-none transition duration-300 shadow-sm"
          />
          <button
            type="submit"
            className="absolute right-2 bg-green-500 hover:bg-green-600 text-white p-3 rounded-full transition duration-300 focus:outline-none focus:ring-2 focus:ring-green-300"
          >
            <svg
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
              />
            </svg>
          </button>
        </div>
      </form>

      {/* Search suggestions or recent searches could go here */}
      <div className="mt-4 text-center">
        <p className="text-white text-sm">
          Popular searches:
          <button
            onClick={() => onSearch("Coca Cola")}
            className="text-green-100 hover:text-white mx-2 underline font-medium"
          >
            Coca Cola
          </button>
          <button
            onClick={() => onSearch("Organic Milk")}
            className="text-green-100 hover:text-white mx-2 underline font-medium"
          >
            Organic Milk
          </button>
          <button
            onClick={() => onSearch("Whole Wheat Bread")}
            className="text-green-100 hover:text-white mx-2 underline font-medium"
          >
            Whole Wheat Bread
          </button>
        </p>
      </div>
    </div>
  );
};

export default SearchBar;
