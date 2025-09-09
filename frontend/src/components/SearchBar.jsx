import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext"; // make sure this path is correct

const SearchBar = ({ onSearch }) => {
  const [searchTerm, setSearchTerm] = useState("");
  const { user } = useAuth();
  const isLoggedIn = !!user;
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!isLoggedIn) {
      navigate("/login");
      return;
    }
    if (searchTerm.trim()) {
      onSearch(searchTerm.trim());
    }
  };

  const handleInputClick = () => {
    if (!isLoggedIn) {
      navigate("/login");
    }
  };

  const handleInputChange = (e) => {
    if (!isLoggedIn) {
      navigate("/login");
      return;
    }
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
            onClick={handleInputClick}
            placeholder="Search for food products..."
            className="w-full px-6 py-4 pr-16 text-lg border-2 border-gray-300 rounded-full 
                       focus:border-green-500 focus:ring-2 focus:ring-green-200 focus:outline-none 
                       transition duration-300 shadow-sm"
          />
          <button
            type="submit"
            className="absolute right-2 bg-green-500 hover:bg-green-600 text-white p-3 rounded-full 
                       transition duration-300 focus:outline-none focus:ring-2 focus:ring-green-300"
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
    </div>
  );
};

export default SearchBar;
