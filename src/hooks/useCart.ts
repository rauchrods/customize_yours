import { useMemo } from "react";
import type { CartItem } from "../types";
import { useAppDispatch } from "./useAppDispatch";
import { useAppSelector } from "./useAppSelector";
import {
  addToCart,
  clearCart,
  removeFromCart,
  updateQuantity,
} from "../store/slices/cartSlice";

export const useCart = () => {
  const dispatch = useAppDispatch();
  const cartItems = useAppSelector((state) => state.cart.items);

  const cartActions = useMemo(
    () => ({
      addToCart: (item: Omit<CartItem, "id">) => dispatch(addToCart(item)),
      removeFromCart: (id: string) => dispatch(removeFromCart(id)),
      updateQuantity: (id: string, quantity: number) =>
        dispatch(updateQuantity({ id, quantity })),
      clearCart: () => dispatch(clearCart()),
    }),
    [dispatch]
  );

  const cartSelectors = useMemo(
    () => ({
      getTotalItems: () =>
        cartItems.reduce((total, item) => total + item.quantity, 0),
      getTotalPrice: () =>
        cartItems.reduce(
          (total, item) => total + item.price * item.quantity,
          0
        ),
      getItemCount: () => cartItems.length,
      isEmpty: () => cartItems.length === 0,
    }),
    [cartItems]
  );

  return {
    cart: cartItems,
    ...cartActions,
    ...cartSelectors,
  };
};
