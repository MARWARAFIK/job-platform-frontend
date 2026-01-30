import React from "react";
import "../../components/SearchBar.css";
import { FaSearch, FaMapMarkerAlt, FaBriefcase } from "react-icons/fa";

const SearchBar = () => {
  return (
    <div className="search-section">
      <div className="container">
        <div className="search-box d-flex align-items-center">

          {/* Keyword */}
          <div className="search-item">
            <FaSearch className="search-icon" />
            <input
              type="text"
              placeholder="Search your Keywords"
            />
          </div>

          {/* Location */}
          <div className="search-item">
            <FaMapMarkerAlt className="search-icon" />
            <select>
              <option>Select Location</option>
              <option>Morocco</option>
              <option>USA</option>
              <option>France</option>
            </select>
          </div>

          {/* Category */}
          <div className="search-item">
            <FaBriefcase className="search-icon" />
            <select>
              <option>Select Category</option>
              <option>Web Developer</option>
              <option>Designer</option>
              <option>Marketing</option>
            </select>
          </div>

          {/* Button */}
          <button className="btn search-btn">
            Search
          </button>

        </div>
      </div>
    </div>
  );
};

export default SearchBar;
