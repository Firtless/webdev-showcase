import React from 'react';
import '../../styles/FilterBar.css';

const SearchInput = ({ placeholder, value, onChange }) => {
  return (
    <input
      type="text"
      className="custom-input"
      placeholder={placeholder}
      value={value}
      onChange={onChange}
    />
  );
};

export default SearchInput;