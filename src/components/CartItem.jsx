import React from "react";

function CartItem({ item, removeFromCart }) {
  return (
    <div className="card">
      <h3>{item.name}</h3>
      <p>₹{item.price}</p>
      <button onClick={() => removeFromCart(item.id)}>
        Remove
      </button>
    </div>
  );
}

export default CartItem;