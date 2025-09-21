import React from "react";
import "./KeychainPreview.css";

interface KeychainPreviewProps {
  text: string;
  baseColor: string;
  textColor: string;
  size?: "small" | "large";
  className?: string;
}

export const KeychainPreview: React.FC<KeychainPreviewProps> = ({
  text,
  baseColor,
  textColor,
  size = "large",
  className = "",
}) => {
  return (
    <div className={`keychain-preview ${size} ${className}`}>
      {/* Keychain Ring */}
      <div
        className="keychain-ring"
        style={{ backgroundColor: baseColor }}
      ></div>

      {/* Keychain Tag */}
      <div className="keychain-tag" style={{ backgroundColor: baseColor }}>
        <span className="keychain-text" style={{ color: textColor }}>
          {text || "...TEXT..."}
        </span>
      </div>
    </div>
  );
};
