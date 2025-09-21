import React from "react";

import type { CartItem as CartItemType } from "../../types";
import { KeychainPreview } from "../ui/KeychainPreview";
import { useCart } from "../../hooks/useCart";


interface CartItemProps {
  item: CartItemType;
}

export const CartItem: React.FC<CartItemProps> = ({ item }) => {
  const { removeFromCart, updateQuantity } = useCart();

  const handleQuantityChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newQuantity = parseInt(e.target.value);
    if (newQuantity > 0) {
      updateQuantity(item.id, newQuantity);
    }
  };

  const handleRemove = () => {
    removeFromCart(item.id);
  };

  return (
    <div className="cart-item">
      <KeychainPreview
        text={item.text}
        baseColor={item.baseColor}
        textColor={item.textColor}
        size="small"
      />
      <div className="item-details">
        <h3>{item.text}</h3>
        <p>Custom Keychain</p>
        <div className="item-controls">
          <input
            type="number"
            min="1"
            value={item.quantity}
            onChange={handleQuantityChange}
            aria-label="Quantity"
          />
          <button
            onClick={handleRemove}
            className="remove-btn"
            aria-label="Remove item"
          >
            Remove
          </button>
        </div>
      </div>
      <div className="item-price">₹{item.price * item.quantity}</div>
    </div>
  );
};
