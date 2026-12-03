import { useReducer } from "react";
import { CartContext } from "./CartContext";

/** add itm to cart, remove item from cart, update the qty of the item, clear the cart */
function cartReducer(state, action) {
  const type = action.type;
  switch (type) {
    case "ADD": {
      const existing = state.find(
        (product) => product.id === action.product.id,
      );

      if (existing) {
        // increase the product qty by 1
        return state.map((product) =>
          product.id === action.product.id
            ? { ...product, qty: product.qty + 1 }
            : product,
        );
      }
      return [...state, { ...action.product, qty: 1 }];
    }
    case "REMOVE":
      return state.filter((product) => product.id !== action.id);

    case "UPDATE": {
      if (action.qty <= 0) {
        return state.filter((product) => product.id !== action.id);
      }
      return state.map((product) =>
        product.id === action.id ? { ...product, qty: action.qty } : product,
      );
    }

    case "CLEAR":
      return [];

    default:
      return state;
  }
}

export function CartProvider({ children }) {
  const [cart, dispatch] = useReducer(cartReducer, []);

  // derived state
  const itemCount = cart.reduce((sum, item) => sum + item.qty, 0);
  const totalPrice = cart.reduce((sum, item) => sum + item.qty * item.price, 0);

  return (
    <CartContext.Provider value={{ cart, dispatch, totalPrice, itemCount }}>
      {children}
    </CartContext.Provider>
  );
}
