import React, { useContext, useState, useEffect } from 'react';
import { ProductsContext } from '../context/ProductsContext';
import FilterBar from '../components/catalog/FilterBar';
import ProductCard from '../components/common/ProductCard';
import '../styles/CatalogPage.css';

const CatalogPage = () => {
  const { products } = useContext(ProductsContext);

  const [searchTerm, setSearchTerm] = useState('');
  const [category, setCategory] = useState('');
  const [light, setLight] = useState('');
  const [sortBy, setSortBy] = useState('');
  const [filteredProducts, setFilteredProducts] = useState(products);

  useEffect(() => {
    let result = [...products];

    if (searchTerm.trim() !== '') {
      const query = searchTerm.toLowerCase();
      result = result.filter(
        (item) =>
          item.name.toLowerCase().includes(query) ||
          item.description.toLowerCase().includes(query)
      );
    }

    if (category !== '') {
      result = result.filter((item) => item.category === category);
    }

    if (light !== '') {
      result = result.filter((item) => item.light === light);
    }

    if (sortBy === 'Price: Low to High') {
      result.sort((a, b) => a.price - b.price);
    } else if (sortBy === 'Price: High to Low') {
      result.sort((a, b) => b.price - a.price);
    }

    setFilteredProducts(result);
  }, [products, searchTerm, category, light, sortBy]);

  const handleReset = () => {
    setSearchTerm('');
    setCategory('');
    setLight('');
    setSortBy('');
  };

  return (
    <div className="catalog-page">
      <FilterBar
        searchTerm={searchTerm}
        setSearchTerm={setSearchTerm}
        category={category}
        setCategory={setCategory}
        light={light}
        setLight={setLight}
        sortBy={sortBy}
        setSortBy={setSortBy}
        onReset={handleReset}
      />

      {filteredProducts.length > 0 ? (
        <div className="catalog-grid">
          {filteredProducts.map((item) => (
            <ProductCard key={item.id} product={item} />
          ))}
        </div>
      ) : (
        <p className="no-results">No plants match your filters.</p>
      )}
    </div>
  );
};

export default CatalogPage;