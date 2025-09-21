import React from "react";
import type { Product } from "../../types";

import { KeychainPreview } from "../ui/KeychainPreview";
import { useNavigate } from "react-router-dom";

interface ProductCardProps {
  product: Product;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const navigate = useNavigate();

  const renderStars = (rating: number) => {
    const fullStars = Math.floor(rating);
    const emptyStars = 5 - fullStars;

    return (
      <>
        {"★".repeat(fullStars)}
        {"☆".repeat(emptyStars)}
      </>
    );
  };

  return (
    <div className="product-card">
      <button
        onClick={() => navigate("/product/" + product.id)}
        className="product-link"
      >
        <div className="product-image">
          <KeychainPreview
            text="SAMPLE"
            baseColor="#dc3545"
            textColor="#fff"
            size="small"
          />
        </div>
        <div className="product-info">
          <h3>{product.name}</h3>
          <div className="rating">
            {renderStars(product.rating)}
            <span>({product.reviews})</span>
          </div>
          <div className="price">₹ {product.price}</div>
        </div>
      </button>
    </div>
  );
};
