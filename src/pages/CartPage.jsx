import React from 'react';
import { useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import CartItem from '../components/cart/CartItem';
import PrimaryButton from '../components/common/PrimaryButton';
import '../styles/CartPage.css';

const CartPage = () => {
  const cartItems = useSelector((state) => state.cartItems);
  const navigate = useNavigate();

  const totalAmount = cartItems.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  const handleContinue = () => {
    alert(`Ready for checkout! Total amount: $${totalAmount}`);
  };

  return (
    <div className="cart-page">
      <h1 className="cart-page-title">Shopping Cart</h1>

      {cartItems.length === 0 ? (
        <div className="cart-empty-state">
          <p className="cart-empty-text">Your shopping cart is currently empty.</p>
          <PrimaryButton
            text="Back to Catalog"
            onClick={() => navigate('/catalog')}
          />
        </div>
      ) : (
        <>
          <div className="cart-items-list">
            {cartItems.map((item) => (
              <CartItem key={item.cartKey} item={item} />
            ))}
          </div>

          <div className="cart-summary">
            <span className="cart-total-label">Total amount:</span>
            <span className="cart-total-value">${totalAmount}</span>
          </div>

          <div className="cart-actions">
            <button
              type="button"
              className="cart-back-btn"
              onClick={() => navigate('/catalog')}
            >
              Back to Catalog
            </button>
            <PrimaryButton text="Continue" onClick={handleContinue} />
          </div>
        </>
      )}
    </div>
  );
};

export default CartPage;