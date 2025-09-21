import React from "react";

import { useCart } from "../hooks/useCart";
import {
  APP_CONSTANTS,
  COLOR_OPTIONS,
  POPULAR_COLOR_COMBOS,
} from "../constants";
import { KeychainPreview } from "../components/ui/KeychainPreview";
import { ColorPicker } from "../components/ui/ColorPicker";
import { useCustomization } from "../hooks/useCustomization";

import "./ProductPage.css";
import { useNavigate } from "react-router-dom";

export const ProductPage: React.FC = () => {
  const navigate = useNavigate();
  const { addToCart } = useCart();
  const {
    customization,
    multipleKeychains,
    updateCustomization,
    updateKeychainText,
  } = useCustomization();

  const handleAddToCart = () => {
    multipleKeychains.forEach((keychain) => {
      if (keychain.text.trim()) {
        addToCart({
          text: keychain.text,
          baseColor: keychain.baseColor,
          textColor: keychain.textColor,
          quantity: keychain.quantity,
          price: APP_CONSTANTS.DEFAULT_PRICE,
        });
      }
    });
    navigate("/cart");
  };

  const totalPrice = APP_CONSTANTS.DEFAULT_PRICE * customization.quantity;

  return (
    <div className="product">
      <div className="container">
        <div className="product__content">
          <div className="product__preview">
            <p className="preview-note">
              Hi. Live preview is a digital representation for ease of
              visualization and the final product will vary. Do refer to the
              actual product pics for a more realistic representation.
            </p>

            <div className="preview-grid">
              {Array.from({ length: customization.quantity }, (_, index) => (
                <div key={index} className="preview-item">
                  <span className="preview-number">{index + 1}</span>
                  <KeychainPreview
                    text={multipleKeychains[index]?.text || customization.text}
                    baseColor={customization.baseColor}
                    textColor={customization.textColor}
                  />
                </div>
              ))}
            </div>

            <p className="size-note">
              Nametag dimensions vary as per your input. Don't worry, just go
              ahead and put in your text and we will take care of the rest.
            </p>
          </div>

          <div className="product__customize">
            <h2>Hi. Lets design your keychains</h2>

            <div className="customize-section">
              <h3>FIRST, PICK YOUR COLOURS</h3>
              <p>Popular combos | {POPULAR_COLOR_COMBOS.join(" | ")} |</p>

              <div className="color-selection">
                <ColorPicker
                  label="Base colour"
                  options={COLOR_OPTIONS.base}
                  selectedValue={customization.baseColor}
                  onColorChange={(value) =>
                    updateCustomization("baseColor", value)
                  }
                />

                <ColorPicker
                  label="Text colour"
                  options={COLOR_OPTIONS.text}
                  selectedValue={customization.textColor}
                  onColorChange={(value) =>
                    updateCustomization("textColor", value)
                  }
                />
              </div>
            </div>

            <div className="customize-section">
              <h3>GREAT ! HOW MANY PIECES DO YOU NEED?</h3>
              <select
                value={customization.quantity}
                onChange={(e) =>
                  updateCustomization("quantity", parseInt(e.target.value))
                }
                className="quantity-select"
              >
                {Array.from({ length: APP_CONSTANTS.MAX_QUANTITY }, (_, i) => (
                  <option key={i + 1} value={i + 1}>
                    {i + 1} piece{i > 0 ? "s" : ""} @₹
                    {APP_CONSTANTS.DEFAULT_PRICE}
                    {i > 0 ? " each" : ""}
                  </option>
                ))}
              </select>
              <p>
                Unsure how many you need? Just start typing- you can update
                later. More pieces = better price. If you don't have language
                keyboard use Google Translate.
              </p>
            </div>

            <div className="customize-section">
              <h3>NOW ENTER YOUR TEXT</h3>

              <div className="text-inputs">
                {multipleKeychains.map((keychain, index) => (
                  <div key={index} className="text-input-group">
                    <label>Keychain {index + 1}</label>
                    <input
                      type="text"
                      value={keychain.text}
                      onChange={(e) =>
                        updateKeychainText(index, e.target.value)
                      }
                      placeholder={`Enter text for keychain ${index + 1}`}
                      maxLength={APP_CONSTANTS.MAX_KEYCHAIN_TEXT_LENGTH}
                    />
                  </div>
                ))}
              </div>

              <div className="personal-nametags">
                <label>
                  <input type="checkbox" />
                  Add personal nametags ?
                </label>
                <p>
                  We will make these in the same colour combo as above using the
                  info you enter at checkout.
                </p>
              </div>

              <button className="add-to-cart-btn" onClick={handleAddToCart}>
                Add to Cart - ₹{totalPrice}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
