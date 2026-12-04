import React, { useState, useEffect } from 'react';
import { getProducts } from '../api/productsApi';
import FilterBar from '../components/catalog/FilterBar';
import ProductCard from '../components/common/ProductCard';
import Loader from '../components/common/Loader';
import '../styles/CatalogPage.css';

const CatalogPage = () => {
  const [products, setProducts] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [category, setCategory] = useState('');
  const [light, setLight] = useState('');
  const [sortBy, setSortBy] = useState('');
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchFilteredProducts = async () => {
      setIsLoading(true);
      setError(null);
      try {
        const data = await getProducts({ category, light, sortBy });
        setProducts(data);
      } catch (err) {
        setError('Could not load plants. Make sure the backend server is running.');
      } finally {
        setIsLoading(false);
      }
    };

    fetchFilteredProducts();
  }, [category, light, sortBy]);

  const handleReset = () => {
    setSearchTerm('');
    setCategory('');
    setLight('');
    setSortBy('');
  };

  const filteredProducts = products.filter((item) => {
    if (searchTerm.trim() === '') return true;
    const query = searchTerm.toLowerCase();
    return (
      item.name.toLowerCase().includes(query) ||
      item.description.toLowerCase().includes(query)
    );
  });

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

      {isLoading ? (
        <Loader />
      ) : error ? (
        <p className="no-results">{error}</p>
      ) : filteredProducts.length > 0 ? (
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