import React from 'react';
import Select from '../common/Select';
import SearchInput from '../common/SearchInput';
import PrimaryButton from '../common/PrimaryButton';
import '../../styles/FilterBar.css';

const FilterBar = ({
  searchTerm,
  setSearchTerm,
  category,
  setCategory,
  light,
  setLight,
  sortBy,
  setSortBy,
  onReset
}) => {
  const categories = ['Indoor', 'Succulents', 'Large Plants'];
  const lightLevels = ['Low Light', 'Indirect Sun', 'Bright Sun'];
  const sortOptions = ['Price: Low to High', 'Price: High to Low'];

  return (
    <div className="filter-bar">
      <div className="filter-selects">
        <SearchInput
          placeholder="Search plants..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
        <Select
          defaultOption="All Categories"
          options={categories}
          value={category}
          onChange={(e) => setCategory(e.target.value)}
        />
        <Select
          defaultOption="All Light Levels"
          options={lightLevels}
          value={light}
          onChange={(e) => setLight(e.target.value)}
        />
        <Select
          defaultOption="Sort By"
          options={sortOptions}
          value={sortBy}
          onChange={(e) => setSortBy(e.target.value)}
        />
      </div>
      <PrimaryButton text="Reset" onClick={onReset} />
    </div>
  );
};

export default FilterBar;