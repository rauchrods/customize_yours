import { useState, useEffect } from "react";
import { COLOR_OPTIONS } from "../constants";
import type { CustomizationState } from "../types";

interface UseCustomizationReturn {
  customization: CustomizationState;
  multipleKeychains: CustomizationState[];
  updateCustomization: (field: keyof CustomizationState, value: any) => void;
  updateKeychainText: (index: number, text: string) => void;
}

export const useCustomization = (): UseCustomizationReturn => {
  const [customization, setCustomization] = useState<CustomizationState>({
    text: "Enter Text",
    baseColor: COLOR_OPTIONS.base[0].value,
    textColor: COLOR_OPTIONS.text[2].value,
    quantity: 1,
  });

  const [multipleKeychains, setMultipleKeychains] = useState<
    CustomizationState[]
  >([
    {
      text: "RAUCH",
      baseColor: COLOR_OPTIONS.base[0].value,
      textColor: COLOR_OPTIONS.text[2].value,
      quantity: 1,
    },
  ]);

  const updateCustomization = (field: keyof CustomizationState, value: any) => {
    setCustomization((prev) => ({ ...prev, [field]: value }));
    setMultipleKeychains((prev) =>
      prev.map((item, index) =>
        index === 0 ? { ...item, [field]: value } : item
      )
    );
  };

  const updateKeychainText = (index: number, text: string) => {
    setMultipleKeychains((prev) =>
      prev.map((item, i) => (i === index ? { ...item, text } : item))
    );
  };

  const generateMultipleKeychains = () => {
    const newCount = customization.quantity;
    const newKeychains = Array.from({ length: newCount }, (_, index) => ({
      text: index === 0 ? customization.text : "",
      baseColor: customization.baseColor,
      textColor: customization.textColor,
      quantity: 1,
    }));
    setMultipleKeychains(newKeychains);
  };

  useEffect(() => {
    generateMultipleKeychains();
  }, [customization.quantity]);

  return {
    customization,
    multipleKeychains,
    updateCustomization,
    updateKeychainText,
  };
};
