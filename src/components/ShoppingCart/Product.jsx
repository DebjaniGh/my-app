import { useToast } from "../NotificationSystem/useToast";
import { useCart } from "./useCart";

export function Product({ product }) {
  const { addToast } = useToast();
  const { dispatch } = useCart();

  function handleAddToCart(product) {
    addToast(`${product.name} added to cart`, "success", 5000);
    dispatch({ type: "ADD", product: product });
  }

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        gap: "4px",
        border: "0.6px solid gray",
        borderRadius: "4px",
        marginBottom: "2px",
        padding: "16px",
      }}
    >
      <h3>{product.name}</h3>
      <p>Lots of Text Lots of Text</p>
      <p>Lots of Text Lots of Text</p>
      <p>Lots of Text Lots of Text</p>
      <p>Lots of Text Lots of Text</p>
      <p>Lots of Text Lots of Text</p>
      <div
        style={{
          display: "flex",
          gap: "6px",
        }}
      >
        <p>Rs. {product.price} </p>
        <button onClick={() => handleAddToCart(product)}>Add to Cart</button>
        <button onClick={() => addToast("There is a problem", "error", 3000)}>
          Report Problem
        </button>
      </div>
    </div>
  );
}
