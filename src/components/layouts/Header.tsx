import React from "react";
import { useCart } from "../../hooks/useCart";

import { APP_CONSTANTS, NAVIGATION_ITEMS } from "../../constants";
import "./Header.css";
import { Link, useNavigate } from "react-router-dom";

export const Header: React.FC = () => {
  const { getTotalItems } = useCart();
  const navigate = useNavigate();

  return (
    <header className="header">
      <div className="header__top">
        <div className="container">
          <p>
            Now offering Partial COD - Pay ₹{APP_CONSTANTS.PARTIAL_COD_AMOUNT}{" "}
            now and rest on delivery. Free Delivery over ₹
            {APP_CONSTANTS.FREE_DELIVERY_THRESHOLD}/-
          </p>
        </div>
      </div>
      <div className="header__main">
        <div className="container">
          <button onClick={() => navigate("/home")} className="header__logo">
            <span className="logo">⚡ CUSTUMIZE_YOURS</span>
          </button>
          <nav className="header__nav">
            {NAVIGATION_ITEMS.map((item, index) =>
              item.page ? (
                <Link key={index} to={item.page} className="nav-link">
                  {item.label}
                </Link>
              ) : (
                <span key={index} className="nav-item">
                  {item.label}
                </span>
              )
            )}
          </nav>
          <div className="header__actions">
            <button className="search-btn" aria-label="Search">
              🔍
            </button>
            <button className="user-btn" aria-label="User account">
              👤
            </button>
            <button
              onClick={() => navigate("/cart")}
              className="cart-btn"
              aria-label="Shopping cart"
            >
              🛒
              {getTotalItems() > 0 && (
                <span className="cart-count">{getTotalItems()}</span>
              )}
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};
