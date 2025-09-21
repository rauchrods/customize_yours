import React from "react";

import { CartItem } from "../components/common/CartItem";
import { useCart } from "../hooks/useCart";

import "./CartPage.css";
import { useNavigate } from "react-router-dom";

export const CartPage: React.FC = () => {
  const { cart, getTotalPrice, isEmpty } = useCart();
  const navigate = useNavigate();

  if (isEmpty()) {
    return (
      <div className="cart empty">
        <div className="container">
          <h2>Your Cart is Empty</h2>
          <p>
            Looks like you haven't added any custom keychains to your cart yet.
          </p>
          <button
            onClick={() => navigate("/collections")}
            className="continue-shopping"
          >
            Continue Shopping
          </button>
        </div>
      </div>
    );
  }

  const handleCheckout = () => {
    alert("Checkout functionality would be implemented here!");
  };

  return (
    <div className="cart">
      <div className="container">
        <h2>Your Cart</h2>

        <div className="cart-items">
          {cart.map((item) => (
            <CartItem key={item.id} item={item} />
          ))}
        </div>

        <div className="cart-summary">
          <h3>Total: ₹{getTotalPrice()}</h3>
          <p className="shipping-info">
            {getTotalPrice() >= 300
              ? "Free shipping included!"
              : `Add ₹${300 - getTotalPrice()} more for free shipping`}
          </p>
          <button className="checkout-btn" onClick={handleCheckout}>
            Proceed to Checkout
          </button>
        </div>
      </div>
    </div>
  );
};
