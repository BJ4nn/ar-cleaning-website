"use client";

import { useMemo, useState } from "react";

type BaseProps = {
  service: {
    addon?: {
      name: string;
      multiplier: number;
    };
    types: Array<{
      id: string;
      name: string;
      price?: number;
      pricePerM2?: number;
      minArea?: number;
      pricePer?: string;
      minPrice?: number;
    }>;
  };
  serviceKey: string;
  addToCart: (
    serviceKey: string,
    typeId: string,
    quantity?: number,
    addon?: boolean,
    customArea?: number | null,
  ) => void;
};

export function SofaSelector({ service, serviceKey, addToCart }: BaseProps) {
  return (
    <div className="service-types">
      {service.types.map((type) => (
        <div key={type.id} className="type-option">
          <div className="type-info">
            <span className="type-name">{type.name}</span>
            <span className="type-price">{type.price}€</span>
          </div>
          <button
            onClick={() => addToCart(serviceKey, type.id)}
            className="add-btn"
            type="button"
          >
            Pridať do košíka
          </button>
        </div>
      ))}
    </div>
  );
}

export function MattressSelector({ service, serviceKey, addToCart }: BaseProps) {
  const [selectedAddons, setSelectedAddons] = useState<Record<string, boolean>>({});

  const toggleAddon = (typeId: string) => {
    setSelectedAddons((prev) => ({
      ...prev,
      [typeId]: !prev[typeId],
    }));
  };

  return (
    <div className="service-types">
      {service.types.map((type) => {
        const isAddonSelected = selectedAddons[type.id] ?? false;
        const price = isAddonSelected
          ? Math.round((type.price ?? 0) * (service.addon?.multiplier ?? 1))
          : type.price;

        return (
          <div key={type.id} className="type-option mattress-option">
            <div className="type-info">
              <span className="type-name">{type.name}</span>
              <span className="type-price">{price}€</span>
            </div>
            {service.addon && (
              <div className="addon-section">
                <label className="addon-checkbox">
                  <input
                    type="checkbox"
                    checked={isAddonSelected}
                    onChange={() => toggleAddon(type.id)}
                  />
                  {service.addon.name}
                </label>
              </div>
            )}
            <button
              onClick={() => addToCart(serviceKey, type.id, 1, isAddonSelected)}
              className="add-btn"
              type="button"
            >
              Pridať do košíka
            </button>
          </div>
        );
      })}
    </div>
  );
}

export function CarpetSelector({ service, serviceKey, addToCart }: BaseProps) {
  const [area, setArea] = useState(6);
  const [error, setError] = useState<string>("");

  const customType = useMemo(
    () => service.types.find((type) => typeof type.pricePerM2 === "number"),
    [service.types],
  );

  const calculateCarpetPrice = (value: number) => {
    if (value < 6) return 24;

    if (value <= 14) {
      return Math.round(value * 4);
    }
    if (value <= 30) {
      return Math.round(value * 3.5);
    }
    return Math.round(value * 3);
  };

  const calculatedPrice = customType ? calculateCarpetPrice(area) : 0;
  const basicPrice = area * 4;
  const savings = basicPrice - calculatedPrice;
  const showSavings = savings > 0;

  const handleAreaChange = (value: number) => {
    setArea(value);
    if (customType && customType.minArea && value < customType.minArea) {
      setError(`Minimálna plocha je ${customType.minArea}m²`);
    } else {
      setError("");
    }
  };

  const canAddToCart =
    !customType || !customType.minArea || area >= customType.minArea;

  return (
    <div className="service-types">
      {service.types
        .filter((type) => !type.pricePerM2)
        .map((type) => (
          <div key={type.id} className="type-option">
            <div className="type-info">
              <span className="type-name">{type.name}</span>
              <span className="type-price">{type.price}€</span>
            </div>
            <button
              onClick={() => addToCart(serviceKey, type.id)}
              className="add-btn"
              type="button"
            >
              Pridať do košíka
            </button>
          </div>
        ))}

      {customType && (
        <div className="carpet-calculator">
          <div className="calculator-header">
            <h4>Kalkulačka plochy koberca</h4>
            <div className="price-tiers">
              <p>
                <strong>Cenové pásma:</strong>
              </p>
              <ul>
                <li>
                  6-14m²: <strong>4€/m²</strong>
                </li>
                <li>
                  15-30m²: <strong>3.5€/m²</strong>{" "}
                  <span className="discount">(-12%)</span>
                </li>
                <li>
                  31m²+: <strong>3€/m²</strong>{" "}
                  <span className="discount">(-25%)</span>
                </li>
              </ul>
            </div>
          </div>

          <div className="area-input">
            <label>Plocha koberca (m²):</label>
            <input
              type="number"
              min={customType.minArea}
              value={area}
              onChange={(event) => {
                const value = parseFloat(event.target.value);
                handleAreaChange(Number.isNaN(value) ? 0 : value);
              }}
              className={error ? "error" : undefined}
            />
            {error && <span className="error-message">{error}</span>}
          </div>

          <div className="price-display">
            <span className="calculated-price">Celková cena: {calculatedPrice}€</span>
            {showSavings && (
              <div className="savings-info">
                <span className="savings">Úspora: {savings}€ oproti základnej cene!</span>
                <span className="basic-price">Základná cena by bola: {basicPrice}€</span>
              </div>
            )}
          </div>

          <button
            onClick={() => addToCart(serviceKey, customType.id, 1, false, area)}
            className={`add-btn ${!canAddToCart ? "disabled" : ""}`}
            disabled={!canAddToCart}
            type="button"
          >
            Pridať do košíka
          </button>
        </div>
      )}
    </div>
  );
}
