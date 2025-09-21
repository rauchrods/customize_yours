export interface CartItem {
  id: string;
  text: string;
  baseColor: string;
  textColor: string;
  quantity: number;
  price: number;
}

export interface CustomizationState {
  text: string;
  baseColor: string;
  textColor: string;
  quantity: number;
}

export interface ColorOption {
  name: string;
  value: string;
  class: string;
}

export interface ColorOptions {
  base: ColorOption[];
  text: ColorOption[];
}

export interface Product {
  id: string;
  name: string;
  price: number;
  rating: number;
  reviews: number;
  image: string;
  category: string;
}

export type PageType = "home" | "collections" | "product" | "cart";

// Redux state types
export interface CartState {
  items: CartItem[];
}

export interface NavigationState {
  currentPage: PageType;
}

export interface RootState {
  cart: CartState;
  navigation: NavigationState;
}
