import React, { createContext, useState } from 'react';
import { mockProducts } from '../data/mockProducts';

export const ProductsContext = createContext();

export const ProductsProvider = ({ children }) => {
  const [products] = useState(mockProducts);

  return (
    <ProductsContext.Provider value={{ products }}>
      {children}
    </ProductsContext.Provider>
  );
};