import { useContext } from "react";
import "./CartContext";
import { CartContext } from "./CartContext";

export function useCart() {
  const context = useContext(CartContext);

  if (!context) throw new Error("Use CartContext within CartProvider");

  return context;
}
