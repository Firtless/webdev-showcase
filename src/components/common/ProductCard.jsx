import React from 'react';
import { useNavigate } from 'react-router-dom';
import PrimaryButton from './PrimaryButton';
import '../../styles/ProductCard.css';

const ProductCard = ({ product }) => {
  const navigate = useNavigate();

  return (
    <div className="product-card">
      <img src={product.image} alt={product.name} />
      <h3>{product.name}</h3>
      <p>{product.description}</p>
      <div className="card-bottom">
        <span className="product-price">${product.price}</span>
        <PrimaryButton
          text="View more"
          onClick={() => navigate(`/item/${product.id}`)}
        />
      </div>
    </div>
  );
};

export default ProductCard;