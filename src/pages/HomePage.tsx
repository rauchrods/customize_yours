import React from "react";

import { KeychainPreview } from "../components/ui/KeychainPreview";

import "./HomePage.css";
import { useNavigate } from "react-router-dom";

export const HomePage: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="home">
      <section className="hero">
        <div className="container">
          <h1>Collections</h1>
          <div className="collections-grid">
            <button
              onClick={() => navigate("/collections")}
              className="collection-card"
            >
              <div className="collection-image">
                <KeychainPreview
                  text="daddy"
                  baseColor="#ffc107"
                  textColor="#000"
                  size="small"
                />
                <KeychainPreview
                  text="cool"
                  baseColor="#007bff"
                  textColor="#fff"
                  size="small"
                />
                <KeychainPreview
                  text="daddy"
                  baseColor="#dc3545"
                  textColor="#fff"
                  size="small"
                />
              </div>
              <h3>Custom Keychains</h3>
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};
