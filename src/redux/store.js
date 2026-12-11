import { legacy_createStore as createStore } from 'redux';
import { cartReducer } from './reducers';

// const savedCart = localStorage.getItem('botanica_cart');
// const preloadedState = savedCart
//   ? { cartItems: JSON.parse(savedCart) }
//   : undefined;

// const store = createStore(cartReducer, preloadedState);
const store = createStore(cartReducer);

// store.subscribe(() => {
//   localStorage.setItem(
//     'botanica_cart',
//     JSON.stringify(store.getState().cartItems)
//   );
// });

export default store;