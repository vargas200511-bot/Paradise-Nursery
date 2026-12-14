import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { removeItem, updateQuantity } from "../CartSlice";

const CartItem = ({ onContinueShopping }) => {
  const dispatch = useDispatch();
  const cartItems = useSelector((state) => state.cart.items);

  const parseCost = (cost) => {
    if (typeof cost === "number") return cost;
    return parseFloat(String(cost).replace(/[^0-9.]/g, "")) || 0;
  };

  const calculateItemSubtotal = (item) => {
    return (parseCost(item.cost) * item.quantity).toFixed(2);
  };

  const calculateTotalAmount = () => {
    return cartItems
      .reduce((total, item) => total + parseCost(item.cost) * item.quantity, 0)
      .toFixed(2);
  };

  const handleIncrement = (item) => {
    dispatch(
      updateQuantity({
        name: item.name,
        quantity: item.quantity + 1,
      })
    );
  };

  const handleDecrement = (item) => {
    if (item.quantity > 1) {
      dispatch(
        updateQuantity({
          name: item.name,
          quantity: item.quantity - 1,
        })
      );
    } else {
      dispatch(removeItem(item.name));
    }
  };

  const handleRemove = (itemName) => {
    dispatch(removeItem(itemName));
  };

  const handleCheckoutShopping = () => {
    alert("Checkout functionality will be added soon.");
  };

  return (
    <div className="main_container">
      <div className="container_main">
        <div className="main_topics">
          <h2>Total Cart Amount: ${calculateTotalAmount()}</h2>
        </div>

        {cartItems.length === 0 ? (
          <p style={{ textAlign: "center", marginBottom: "1.5rem" }}>
            Your cart is currently empty.
          </p>
        ) : (
          <div className="venue_selection">
            {cartItems.map((item) => (
              <div key={item.name} className="venue_main">
                <img src={item.image} alt={item.name} />
                <div className="text">{item.name}</div>
                <div className="cost">Unit Price: ${parseCost(item.cost).toFixed(2)}</div>
                <div className="button_container">
                  <button
                    type="button"
                    aria-label={`Decrease quantity of ${item.name}`}
                    onClick={() => handleDecrement(item)}
                  >
                    -
                  </button>
                  <span className="selected_count">{item.quantity}</span>
                  <button
                    type="button"
                    aria-label={`Increase quantity of ${item.name}`}
                    onClick={() => handleIncrement(item)}
                  >
                    +
                  </button>
                </div>
                <div>
                  <strong>Subtotal: ${calculateItemSubtotal(item)}</strong>
                </div>
                <button
                  type="button"
                  className="details_button"
                  onClick={() => handleRemove(item.name)}
                >
                  Delete
                </button>
              </div>
            ))}
          </div>
        )}

        <div className="btn_wrapper" style={{ gap: "1rem", marginTop: "2rem" }}>
          <button
            type="button"
            className="get-started-btn"
            onClick={onContinueShopping}
          >
            Continue Shopping
          </button>
          <button
            type="button"
            className="get_started_btn"
            onClick={handleCheckoutShopping}
          >
            Checkout
          </button>
        </div>
      </div>
    </div>
  );
};

export default CartItem;
