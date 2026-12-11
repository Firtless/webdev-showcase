export const ADD_TO_CART = 'ADD_TO_CART';
export const INCREMENT_QUANTITY = 'INCREMENT_QUANTITY';
export const DECREMENT_QUANTITY = 'DECREMENT_QUANTITY';
export const REMOVE_FROM_CART = 'REMOVE_FROM_CART';

export const addToCart = (product, quantity = 1, potSize = 'Standard Ceramic') => ({
  type: ADD_TO_CART,
  payload: {
    id: product.id,
    name: product.name,
    price: product.price,
    image: product.image,
    potSize,
    quantity: Number(quantity) || 1,
    cartKey: `${product.id}-${potSize}`,
  },
});

export const incrementQuantity = (cartKey) => ({
  type: INCREMENT_QUANTITY,
  payload: cartKey,
});

export const decrementQuantity = (cartKey) => ({
  type: DECREMENT_QUANTITY,
  payload: cartKey,
});

export const removeFromCart = (cartKey) => ({
  type: REMOVE_FROM_CART,
  payload: cartKey,
});