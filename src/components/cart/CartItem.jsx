import React from 'react';
import { useDispatch } from 'react-redux';
import { Link } from 'react-router-dom';
import {
  incrementQuantity,
  decrementQuantity,
  removeFromCart,
} from '../../redux/actions';
import '../../styles/CartItem.css';

const CartItem = ({ item }) => {
  const dispatch = useDispatch();
  const itemTotal = item.price * item.quantity;

  return (
    <div className="cart-item-card">
      <div className="cart-item-info">
        <Link to={`/item/${item.id}`} className="cart-item-image-link">
          <img src={item.image} alt={item.name} className="cart-item-image" />
        </Link>
        <div className="cart-item-details">
          <Link to={`/item/${item.id}`} className="cart-item-title">
            {item.name}
          </Link>
          {item.potSize && (
            <span className="cart-item-meta">Pot: {item.potSize}</span>
          )}
          <span className="cart-item-unit-price">${item.price} each</span>
        </div>
      </div>

      <div className="cart-item-controls">
        <div className="cart-qty-stepper">
          <button
            type="button"
            className="qty-btn"
            onClick={() => dispatch(decrementQuantity(item.cartKey))}
            aria-label={`Decrease quantity of ${item.name}`}
          >
            −
          </button>
          <span className="qty-value">{item.quantity}</span>
          <button
            type="button"
            className="qty-btn"
            onClick={() => dispatch(incrementQuantity(item.cartKey))}
            aria-label={`Increase quantity of ${item.name}`}
          >
            +
          </button>
        </div>

        <span className="cart-item-price">${itemTotal}</span>

        <button
          type="button"
          className="cart-remove-btn"
          onClick={() => dispatch(removeFromCart(item.cartKey))}
          aria-label={`Remove ${item.name} from cart`}
          title="Remove item"
        >
          ×
        </button>
      </div>
    </div>
  );
};

export default CartItem;