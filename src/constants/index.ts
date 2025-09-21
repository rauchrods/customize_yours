import type { ColorOptions, Product } from "../types";

export const COLOR_OPTIONS: ColorOptions = {
  base: [
    { name: "Red", value: "#dc3545", class: "red" },
    { name: "Blue", value: "#007bff", class: "blue" },
    { name: "Purple", value: "#6f42c1", class: "purple" },
    { name: "Green", value: "#28a745", class: "green" },
    { name: "Orange", value: "#fd7e14", class: "orange" },
    { name: "Pink", value: "#e83e8c", class: "pink" },
  ],
  text: [
    { name: "White", value: "#ffffff", class: "white" },
    { name: "Black", value: "#000000", class: "black" },
    { name: "Blue", value: "#007bff", class: "blue" },
    { name: "Pink", value: "#e83e8c", class: "pink" },
    { name: "Yellow", value: "#ffc107", class: "yellow" },
    { name: "Red", value: "#dc3545", class: "red" },
  ],
};

export const PRODUCTS: Product[] = [
  {
    id: "kemm1",
    name: "RK | 1 Liner | KEMM1",
    price: 199,
    rating: 4.5,
    reviews: 382,
    image: "keychain1",
    category: "keychains",
  },
];

export const APP_CONSTANTS = {
  MAX_KEYCHAIN_TEXT_LENGTH: 15,
  MIN_QUANTITY: 1,
  MAX_QUANTITY: 20,
  DEFAULT_PRICE: 199,
  FREE_DELIVERY_THRESHOLD: 300,
  PARTIAL_COD_AMOUNT: 99,
} as const;

export const NAVIGATION_ITEMS = [
  { label: "All", page: "home" as const },
  { label: "Keychains", page: "collections" as const },
  { label: "Your logo on product", page: null },
  { label: "Décor", page: null },
  { label: "Room Name keys", page: null },
  { label: "Luggage Tags", page: null },
  { label: "Name Badge", page: null },
  { label: "Pet Tag", page: null },
  { label: "Nametags/keychains", page: null },
  { label: "Organizers", page: null },
];

export const POPULAR_COLOR_COMBOS = [
  "red-white",
  "yellow-black",
  "blue-white",
  "green-gold",
  "pink-black",
];
