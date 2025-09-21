import React from "react";
import { PRODUCTS } from "../constants";
import { ProductCard } from "../components/common/ProductCard";
import "./CollectionPage.css";

export const CollectionPage: React.FC = () => {
  return (
    <div className="collection">
      <div className="container">
        <div className="collection__header">
          <h1>Custom Keychains</h1>
          <div className="collection__filters">
            <div className="filter-group">
              <label>Filter:</label>
              <select>
                <option>Price</option>
                <option>Low to High</option>
                <option>High to Low</option>
              </select>
            </div>
            <div className="filter-group">
              <select>
                <option>Number of Lines</option>
                <option>1 Line</option>
                <option>2 Lines</option>
                <option>3 Lines</option>
              </select>
            </div>
            <div className="filter-group">
              <select>
                <option>Number of letters per line</option>
                <option>Up to 10 characters</option>
                <option>Up to 15 characters</option>
                <option>Up to 20 characters</option>
              </select>
            </div>
            <div className="filter-group">
              <select>
                <option>Letter case</option>
                <option>Uppercase</option>
                <option>Lowercase</option>
                <option>Mixed Case</option>
              </select>
            </div>
            <div className="sort-group">
              <label>Sort by:</label>
              <select>
                <option>Featured</option>
                <option>Best Selling</option>
                <option>Newest</option>
                <option>Price: Low to High</option>
                <option>Price: High to Low</option>
              </select>
            </div>
            <span className="results-count">
              {PRODUCTS.length} product{PRODUCTS.length !== 1 ? "s" : ""}
            </span>
          </div>
        </div>

        <div className="products-grid">
          {PRODUCTS.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </div>
  );
};
