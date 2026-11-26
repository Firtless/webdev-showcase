import React from 'react';
import '../../styles/FilterBar.css';

const Select = ({ defaultOption, options, value, onChange }) => {
  return (
    <select className="custom-select" value={value} onChange={onChange}>
      <option value="">{defaultOption}</option>
      {options.map((option, index) => (
        <option key={index} value={option}>
          {option}
        </option>
      ))}
    </select>
  );
};

export default Select;