"use client";

import { useState } from "react";

import { useCartContext } from "@/src/context/CartContext";

import { CarpetSelector, MattressSelector, SofaSelector } from "./ServiceSelectors";

const selectorMap: Record<
  string,
  (props: {
    service: ServiceDefinition;
    serviceKey: string;
    addToCart: (
      serviceKey: string,
      typeId: string,
      quantity?: number,
      addon?: boolean,
      customArea?: number | null,
    ) => void;
  }) => JSX.Element
> = {
  sofa: SofaSelector,
  mattress: MattressSelector,
  carpet: CarpetSelector,
  ottoman: SofaSelector,
  chair: SofaSelector,
};

type ServiceType = {
  id: string;
  name: string;
  price?: number;
  pricePerM2?: number;
  minArea?: number;
  minPrice?: number;
};

type ServiceDefinition = {
  name: string;
  happyIcon?: string;
  priceText?: string;
  types: ServiceType[];
  addon?: {
    name: string;
    multiplier: number;
  };
};

type ServiceGridProps = {
  services: Record<string, ServiceDefinition>;
};

export default function ServiceGrid({ services }: ServiceGridProps) {
  const [expandedService, setExpandedService] = useState<string | null>(null);
  const { cart, addToCart, getServiceIcon, getServiceQuantity } = useCartContext();

  const handleToggle = (serviceKey: string) => {
    setExpandedService((current) => (current === serviceKey ? null : serviceKey));
  };

  return (
    <section className="services">
      <h2>Naše služby</h2>
      <div className="services-grid">
        {Object.entries(services).map(([serviceKey, service]) => {
          const hasMultipleOptions = service.types?.length > 1;
          const SelectorComponent = selectorMap[serviceKey];

          return (
            <div
              key={`${serviceKey}-${cart.length}`}
              className="service-card new-design"
              data-service={serviceKey}
            >
              <div className="service-main">
                <div className="service-icon-section">
                  <img
                    src={getServiceIcon(serviceKey)}
                    alt={service.name}
                    className="service-icon large"
                    key={`icon-${serviceKey}-${cart.length}-${getServiceQuantity(serviceKey)}`}
                  />
                </div>
                <div className="service-info">
                  <h3 className="service-name">{service.name}</h3>
                  {service.priceText && <p className="service-price">{service.priceText}</p>}
                </div>
              </div>

              <div className="service-buttons">
                {hasMultipleOptions ? (
                  <button
                    onClick={() => handleToggle(serviceKey)}
                    className="btn-secondary"
                    type="button"
                  >
                    {expandedService === serviceKey ? "Skryť možnosti" : "Výber možností"}
                  </button>
                ) : (
                  <button
                    onClick={() => addToCart(serviceKey, service.types[0].id)}
                    className="add-btn"
                    type="button"
                  >
                    Pridať do košíka
                  </button>
                )}

              </div>

              {expandedService === serviceKey && hasMultipleOptions && SelectorComponent && (
                <div className="service-options">
                  <SelectorComponent
                    service={service}
                    serviceKey={serviceKey}
                    addToCart={addToCart}
                  />
                </div>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
}
