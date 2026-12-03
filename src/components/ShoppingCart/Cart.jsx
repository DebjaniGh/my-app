import { useCart } from "./useCart";
import "./Cart.css";
import { useToast } from "../NotificationSystem/useToast";

export function Cart() {
  const { cart, dispatch, totalPrice, itemCount } = useCart();
  const { addToast } = useToast();

  function handleClearCart() {
    dispatch({ type: "CLEAR" });
    addToast("Cart cleared", "error", 6000);
  }

  return (
    <div className="cart-container">
      <h2 className="cart-header">Cart</h2>
      <p>{`You have ${itemCount} items in your cart.`}</p>
      <p>Total Price: Rs. {totalPrice}</p>
      {cart.length === 0 && <p>No items in Cart.</p>}
      {cart.map((product) => (
        <div key={product.id}>
          <h3>{product.name}</h3>
          <div className="cart-item">
            <p>Rs. {product.price} </p>
            <div className="cart-btns">
              <button
                onClick={() =>
                  dispatch({
                    type: "UPDATE",
                    id: product.id,
                    qty: product.qty - 1,
                  })
                }
              >
                -
              </button>
              <p>{product.qty}</p>
              <button
                onClick={() =>
                  dispatch({
                    type: "UPDATE",
                    id: product.id,
                    qty: product.qty + 1,
                  })
                }
              >
                +
              </button>
            </div>
          </div>
        </div>
      ))}
      <button onClick={handleClearCart}>Clear Cart</button>
    </div>
  );
}
