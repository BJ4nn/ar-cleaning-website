"use client";

import { useRouter } from "next/navigation";
import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from "react";

import { deliveryOptions, services } from "@/src/data/services";
import useCart from "@/src/hooks/useCart";
import { formatCartNotes } from "@/src/utils/cartNotes";

const NOTES_STORAGE_KEY = "ar-cleaning:lastCartNotes";

type CartItem = {
  id: number;
  serviceKey: string;
  typeId: string;
  name: string;
  price: number;
  quantity: number;
  addon: boolean;
};

type DeliveryOption = {
  id: string;
  label: string;
  price: number;
  tag?: string;
};

type UseCartReturn = {
  cart: CartItem[];
  addToCart: (
    serviceKey: string,
    typeId: string,
    quantity?: number,
    addon?: boolean,
    customArea?: number | null,
  ) => void;
  removeFromCart: (itemId: number) => void;
  getTotalPrice: () => number;
  isServiceInCart: (serviceKey: string) => boolean;
  getServiceQuantity: (serviceKey: string) => number;
  getServiceIcon: (serviceKey: string) => string | undefined;
};

type CartContextValue = UseCartReturn & {
  selectedDelivery: string;
  setSelectedDelivery: (value: string) => void;
  deliveryOptions: DeliveryOption[];
  formatCartForNotes: () => string;
  goToReservation: () => void;
  isCartOpen: boolean;
  toggleCart: () => void;
  openCart: () => void;
  closeCart: () => void;
};

const CartContext = createContext<CartContextValue | null>(null);

export function CartProvider({ children }: { children: ReactNode }) {
  const cartApi = useCart(services) as UseCartReturn;
  const router = useRouter();
  const {
    cart,
    addToCart,
    removeFromCart,
    getTotalPrice,
    isServiceInCart,
    getServiceQuantity,
    getServiceIcon,
  } = cartApi;

  const [selectedDelivery, setSelectedDelivery] = useState("");
  const [isCartOpen, setIsCartOpen] = useState(false);

  const toggleCart = useCallback(() => {
    setIsCartOpen((prev) => !prev);
  }, []);

  const openCart = useCallback(() => setIsCartOpen(true), []);
  const closeCart = useCallback(() => setIsCartOpen(false), []);

  const formatCartForNotes = useCallback(() => {
    if (cart.length === 0) {
      if (typeof window === "undefined") {
        return "";
      }
      try {
        return window.sessionStorage.getItem(NOTES_STORAGE_KEY) ?? "";
      } catch {
        return "";
      }
    }
    const notes = formatCartNotes(cart, deliveryOptions, selectedDelivery);
    if (typeof window !== "undefined" && notes) {
      try {
        window.sessionStorage.setItem(NOTES_STORAGE_KEY, notes);
      } catch {
        // ignore storage quota errors
      }
    }
    return notes;
  }, [cart, selectedDelivery]);

  const goToReservation = useCallback(() => {
    setIsCartOpen(false);
    if (cart.length > 0) {
      const notes = formatCartNotes(cart, deliveryOptions, selectedDelivery);
      if (typeof window !== "undefined") {
        try {
          window.sessionStorage.setItem(NOTES_STORAGE_KEY, notes);
        } catch {
          // ignore storage quota errors
        }
      }
    }
    router.push("/rezervacia");
  }, [cart, router, selectedDelivery]);

  const value = useMemo<CartContextValue>(
    () => ({
      cart,
      addToCart,
      removeFromCart,
      getTotalPrice,
      isServiceInCart,
      getServiceQuantity,
      getServiceIcon,
      selectedDelivery,
      setSelectedDelivery,
      deliveryOptions,
      formatCartForNotes,
      goToReservation,
      isCartOpen,
      toggleCart,
      openCart,
      closeCart,
    }),
    [
      cart,
      addToCart,
      removeFromCart,
      getTotalPrice,
      isServiceInCart,
      getServiceQuantity,
      getServiceIcon,
      selectedDelivery,
      formatCartForNotes,
      goToReservation,
      isCartOpen,
      toggleCart,
      openCart,
      closeCart,
    ],
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCartContext() {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error("useCartContext must be used within a CartProvider");
  }
  return context;
}
