"use client";

import { useCallback } from "react";

import CartPopover from "@/src/components/cart/CartPopover";
import { useCartContext } from "@/src/context/CartContext";
import { logoImg } from "@/src/data/services";

const navItems = [
  { id: "services", label: "Služby" },
  { id: "why-us", label: "Prečo my" },
  { id: "how-it-works", label: "Ako to funguje" },
  { id: "our-work", label: "Naša práca" },
  { id: "faq", label: "FAQ" },
] as const;

const sectionFallbacks: Record<string, string> = {
  services: "vyber",
  "why-us": "benefits",
  "how-it-works": "process",
  "our-work": "our-work",
  faq: "faq",
};

export default function Header() {
  const { cart, getTotalPrice, toggleCart, isCartOpen } = useCartContext();

  const scrollToSection = useCallback((sectionId: string) => {
    if (typeof document === "undefined") {
      return;
    }

    const fallbackId = sectionFallbacks[sectionId];
    const target =
      document.getElementById(sectionId) ||
      (fallbackId ? document.getElementById(fallbackId) : null);

    if (target) {
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }, []);

  return (
    <header className="header">
      <div className="header-content">
        <a href="#top" className="logo-section" aria-label="AR Cleaning - domov">
          <img src={logoImg} alt="AR Cleaning" className="logo" />
          <div className="company-info">
            <h1>AR Cleaning</h1>
            <p>Profesionálne čistenie</p>
          </div>
        </a>

        <nav className="navigation" aria-label="Hlavná navigácia">
          {navItems.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => scrollToSection(item.id)}
              className="nav-link"
            >
              {item.label}
            </button>
          ))}
        </nav>

        <div className="cart-section">
          <button className="cart-trigger" type="button" onClick={toggleCart}>
            <span className="cart-icon" aria-hidden="true">
              🛍️
            </span>
            <span className="cart-price">
              {cart.length > 0 ? `${getTotalPrice()}€` : "0€"}
            </span>
            {cart.length > 0 && <span className="cart-badge">{cart.length}</span>}
          </button>
        </div>
      </div>
      {isCartOpen && <CartPopover />}
    </header>
  );
}
