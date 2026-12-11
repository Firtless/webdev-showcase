import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { getProductById } from '../api/productsApi';
import { addToCart } from '../redux/actions';
import PrimaryButton from '../components/common/PrimaryButton';
import Select from '../components/common/Select';
import Loader from '../components/common/Loader';
import '../styles/ItemPage.css';

const ItemPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const [product, setProduct] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [quantity, setQuantity] = useState(1);
  const [potSize, setPotSize] = useState('Medium (6")');
  const [added, setAdded] = useState(false);

  useEffect(() => {
    window.scrollTo(0, 0);

    const fetchProduct = async () => {
      setIsLoading(true);
      try {
        const data = await getProductById(id);
        setProduct(data);
      } catch (error) {
        setProduct(null);
      } finally {
        setIsLoading(false);
      }
    };

    fetchProduct();
  }, [id]);

  const handleAddToCart = () => {
    const selectedPot = potSize || 'Small (4")';
    dispatch(addToCart(product, quantity, selectedPot));
    setAdded(true);
    setTimeout(() => setAdded(false), 900);
  };

  if (isLoading) {
    return <Loader />;
  }

  if (!product) {
    return (
      <div className="item-not-found">
        <h2>Plant not found</h2>
        <PrimaryButton text="Go back" onClick={() => navigate('/catalog')} />
      </div>
    );
  }

  return (
    <div className="item-page">
      <div className="item-main">
        <div className="item-image-box">
          <img src={product.image} alt={product.name} />
        </div>

        <div className="item-details">
          <div className="item-tags">
            <span className="item-tag">{product.category}</span>
            <span className="item-tag dark">{product.light}</span>
          </div>

          <h1>{product.name}</h1>
          <p className="item-description">{product.description}</p>

          <div className="item-options">
            <div className="option-group">
              <label>Quantity</label>
              <input
                type="number"
                min="1"
                value={quantity}
                onChange={(e) => setQuantity(Math.max(1, Number(e.target.value)))}
                className="custom-input quantity-input"
              />
            </div>

            <div className="option-group">
              <label>Pot Size</label>
              <Select
                defaultOption='Small (4")'
                options={['Medium (6")', 'Large (10")']}
                value={potSize}
                onChange={(e) => setPotSize(e.target.value)}
              />
            </div>
          </div>
        </div>
      </div>

      <div className="item-footer-bar">
        <div className="item-price">Price: ${product.price * quantity}</div>
        <div className="item-actions">
          <button className="secondary-btn" onClick={() => navigate(-1)}>
            Go back
          </button>
          <PrimaryButton
            text={added ? 'Added to cart ✓' : 'Add to cart'}
            onClick={handleAddToCart}
          />
        </div>
      </div>
    </div>
  );
};

export default ItemPage;