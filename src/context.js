import { createContext, useContext } from "react";

const noop = () => {};

export const AppContext = createContext({
  cart: [],
  cartItemCount: 0,
  addToCart: noop,
  removeFromCart: noop,
  cartTotal: 0,
  data: [],
  search: "",
  setSearch: noop,
  isCartOpen: false,
  toggleCart: noop,
  closeCart: noop,
});

export const useAppState = () => useContext(AppContext);
