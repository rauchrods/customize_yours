import React from "react";
import type { ColorOption } from "../../types";

interface ColorPickerProps {
  label: string;
  options: ColorOption[];
  selectedValue: string;
  onColorChange: (value: string) => void;
}

export const ColorPicker: React.FC<ColorPickerProps> = ({
  label,
  options,
  selectedValue,
  onColorChange,
}) => {
  return (
    <div className="color-group">
      <label>{label}</label>
      <div className="color-options">
        {options.map((color) => (
          <button
            key={color.value}
            className={`color-option ${color.class} ${
              selectedValue === color.value ? "selected" : ""
            }`}
            style={{ backgroundColor: color.value }}
            onClick={() => onColorChange(color.value)}
            title={color.name}
            type="button"
          />
        ))}
      </div>
    </div>
  );
};
