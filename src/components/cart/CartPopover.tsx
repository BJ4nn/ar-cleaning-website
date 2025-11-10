"use client";

import { useMemo, useState } from "react";
import { createPortal } from "react-dom";

import { useCartContext } from "@/src/context/CartContext";

const MINIMUM_ORDER = 40;

export default function CartPopover() {
  const {
    cart,
    removeFromCart,
    getTotalPrice,
    goToReservation,
    selectedDelivery,
    setSelectedDelivery,
    deliveryOptions,
  } = useCartContext();
  const [emergencyChecked, setEmergencyChecked] = useState(false);

  const basePrice = getTotalPrice();

  const groupedItems = useMemo(() => {
    return cart.reduce<Record<string, { name: string; price: number; quantity: number; ids: number[] }>>(
      (acc, item) => {
        const key = `${item.name}-${item.price}`;
        if (!acc[key]) {
          acc[key] = {
            name: item.name,
            price: item.price,
            quantity: 0,
            ids: [],
          };
        }
        acc[key].quantity += 1;
        acc[key].ids.push(item.id);
        return acc;
      },
      {},
    );
  }, [cart]);

  const groupedItemsArray = Object.values(groupedItems);

  const selectedOption = deliveryOptions.find((option) => option.id === selectedDelivery);
  const deliveryPrice = selectedOption?.price ?? 0;
  const totalPrice = basePrice + deliveryPrice;
  const isMinimumMet = totalPrice >= MINIMUM_ORDER;

  if (typeof document === "undefined") {
    return null;
  }

  return createPortal(
    <div className="portal">
      <div
        className="cart-popover"
        style={{
          position: "fixed",
          top: "90px",
          right: "16px",
          left: "auto",
          bottom: "20px",
          zIndex: 9998,
          backgroundColor: "white",
          border: "1px solid #ddd",
          borderRadius: "12px",
          padding: "12px",
          minWidth: "320px",
          maxWidth: "400px",
          boxShadow: "0 8px 32px rgba(0, 0, 0, 0.3)",
          display: "flex",
          flexDirection: "column",
          overflowY: "auto",
        }}
        role="dialog"
        aria-label="Obsah košíka"
      >
        <div className="cart">
          <h3>Košík ({cart.length})</h3>
          {cart.length === 0 ? (
            <p className="empty-cart">Košík je prázdny</p>
          ) : (
            <>
              <div
                className="cart-items"
                style={{
                  flex: "1",
                  overflowY: "auto",
                  marginBottom: "0.6rem",
                  minHeight: "0",
                }}
              >
                {groupedItemsArray.map((group) => (
                  <div key={group.name} className="cart-item">
                    <div className="item-details">
                      <span className="item-name">{group.name}</span>
                      {group.quantity > 1 && (
                        <span className="item-quantity">× {group.quantity}</span>
                      )}
                    </div>
                    <span className="item-price">{group.price}€</span>
                    <button
                      onClick={() => removeFromCart(group.ids[0])}
                      className="remove-btn"
                      type="button"
                      aria-label={`Odstrániť ${group.name} z košíka`}
                    >
                      ×
                    </button>
                  </div>
                ))}
              </div>

              <div className="delivery-section">
                <h4
                  style={{
                    marginBottom: "8px",
                    fontSize: "0.9rem",
                    color: selectedDelivery ? "#333" : "#dc3545",
                  }}
                >
                  🚚 Doprava:{" "}
                  {!selectedDelivery && (
                    <span style={{ color: "#dc3545", fontSize: "0.8rem" }}>(vybrať povinné)</span>
                  )}
                </h4>
                <div className="delivery-options">
                  {deliveryOptions.map((option) => (
                    <label key={option.id} className="delivery-option">
                      <input
                        type="radio"
                        name="delivery"
                        value={option.id}
                        checked={selectedDelivery === option.id}
                        onChange={(event) => setSelectedDelivery(event.target.value)}
                        required
                      />
                      <span className="option-text">
                        {option.label}
                        {option.price === 0 ? (
                          <span className="free-tag"> ({option.tag})</span>
                        ) : (
                          <span className="price-tag"> (+{option.price}€)</span>
                        )}
                      </span>
                    </label>
                  ))}
                </div>
              </div>

              <div className="cart-summary">
                <div className="summary-line">
                  <span>Služby:</span>
                  <span>{basePrice}€</span>
                </div>
                <div className="summary-line">
                  <span>Doprava:</span>
                  <span>
                    {!selectedDelivery
                      ? "NEVYBRATÁ"
                      : deliveryPrice === 0
                        ? "ZADARMO"
                        : `+${deliveryPrice}€`}
                  </span>
                </div>
                <hr style={{ margin: "4px 0", borderColor: "#eee" }} />
                <div className="summary-total">
                  <strong>CELKOM: {totalPrice}€</strong>
                </div>
              </div>

              {!isMinimumMet && (
                <div className="minimum-warning">
                  <p className="warning-text">
                    <strong>Minimálna objednávka je 40€</strong>
                  </p>
                  <div className="emergency-option">
                    <label className="emergency-checkbox">
                      <input
                        type="checkbox"
                        checked={emergencyChecked}
                        onChange={(event) => setEmergencyChecked(event.target.checked)}
                      />
                      <span>Súhlasím s minimálnou cenou 40€ za objednávku</span>
                    </label>
                  </div>
                </div>
              )}

              <div
                className="cart-actions"
                style={{
                  flexShrink: "0",
                  marginTop: "auto",
                }}
              >
                <button
                  onClick={() => {
                    if (typeof window !== "undefined" && window.gtag_report_conversion) {
                      window.gtag_report_conversion();
                    }
                    goToReservation();
                  }}
                  className={`reservation-btn ${
                    (!isMinimumMet && !emergencyChecked) || !selectedDelivery ? "disabled" : ""
                  }`}
                  disabled={(!isMinimumMet && !emergencyChecked) || !selectedDelivery}
                  type="button"
                >
                  Prejsť na rezerváciu
                </button>
              </div>
            </>
          )}
        </div>
      </div>
    </div>,
    document.body,
  );
}
