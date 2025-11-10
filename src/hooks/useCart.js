import { useState, useCallback } from 'react';

function useCart(services) {
  const [cart, setCart] = useState([]);

  const getServiceQuantity = useCallback(
    (serviceKey) => cart.filter((item) => item.serviceKey === serviceKey).length,
    [cart]
  );

  const getServiceIcon = useCallback(
    (serviceKey) => services[serviceKey]?.happyIcon,
    [services]
  );

  const getTotalPrice = useCallback(
    () => cart.reduce((total, item) => total + item.price * item.quantity, 0),
    [cart]
  );

  const isServiceInCart = useCallback(
    (serviceKey) => cart.some((item) => item.serviceKey === serviceKey),
    [cart]
  );

  const addToCart = useCallback(
    (serviceKey, typeId, quantity = 1, addon = false, customArea = null) => {
      const service = services[serviceKey];
      if (!service) {
        return;
      }

      const type = service.types.find((option) => option.id === typeId);
      if (!type) {
        return;
      }

      let price = type.price;
      let itemName = `${service.name} - ${type.name}`;

      if (serviceKey === 'carpet' && customArea) {
        price = Math.max(customArea * type.pricePerM2, type.minPrice);
        itemName = `${service.name} - ${customArea}m²`;
      }

      if (addon && service.addon) {
        price = Math.round(price * service.addon.multiplier);
        itemName += ` (${service.addon.name})`;
      }

      const cartItem = {
        id: Date.now() + Math.random(),
        serviceKey,
        typeId,
        name: itemName,
        price,
        quantity,
        addon
      };

      const canUseDom = typeof document !== 'undefined';
      const serviceCard = canUseDom
        ? document.querySelector(`[data-service="${serviceKey}"]`)
        : null;
      const iconElement = serviceCard?.querySelector('.service-icon');
      const skipVisualEffects = serviceCard?.dataset.staticCartEffects === 'true';

      if (serviceCard && !skipVisualEffects) {
        serviceCard.classList.add('glow-add');
        setTimeout(() => {
          serviceCard.classList.remove('glow-add');
        }, 800);
      }

      if (iconElement && serviceCard && !skipVisualEffects) {
        const previousQuantity = getServiceQuantity(serviceKey);

        iconElement.classList.add('changing');
        setTimeout(() => {
          iconElement.classList.remove('changing');

          if (previousQuantity === 0) {
            iconElement.classList.add('happy-bounce');
            setTimeout(() => {
              iconElement.classList.remove('happy-bounce');
            }, 600);
          }
        }, 400);
      }

      setCart((prev) => [...prev, cartItem]);
    },
    [services, getServiceQuantity]
  );

  const removeFromCart = useCallback((itemId) => {
    const canUseDom = typeof document !== 'undefined';

    setCart((prevCart) => {
      const item = prevCart.find((entry) => entry.id === itemId);
      if (!item) {
        return prevCart;
      }

      const updatedCart = prevCart.filter((entry) => entry.id !== itemId);

      const serviceCard = canUseDom
        ? document.querySelector(`[data-service="${item.serviceKey}"]`)
        : null;
      const skipVisualEffects = serviceCard?.dataset.staticCartEffects === 'true';

      if (serviceCard && !skipVisualEffects) {
        serviceCard.classList.add('glow-remove');
        setTimeout(() => {
          serviceCard.classList.remove('glow-remove');
        }, 800);
      }

      if (
        !skipVisualEffects &&
        !updatedCart.some((entry) => entry.serviceKey === item.serviceKey)
      ) {
        const iconElement = serviceCard?.querySelector('.service-icon');
        if (iconElement) {
          iconElement.classList.add('changing');
          setTimeout(() => {
            iconElement.classList.remove('changing');
          }, 400);
        }
      }

      return updatedCart;
    });
  }, []);

  return {
    cart,
    addToCart,
    removeFromCart,
    getTotalPrice,
    isServiceInCart,
    getServiceQuantity,
    getServiceIcon
  };
}

export default useCart;
