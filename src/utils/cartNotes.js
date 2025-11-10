export function formatCartNotes(cart, deliveryOptions, selectedDelivery) {
  if (cart.length === 0) {
    return '';
  }

  const groupedItems = cart.reduce((accumulator, item) => {
    const key = `${item.name}-${item.price}`;
    if (accumulator[key]) {
      accumulator[key].quantity += 1;
    } else {
      accumulator[key] = { ...item, quantity: 1 };
    }
    return accumulator;
  }, {});

  const getAbbreviation = (name) => {
    if (name.includes('sedačky')) {
      if (name.includes('Pre 2')) return 'TS-2';
      if (name.includes('Pre 3')) return 'TS-3';
      if (name.includes('Tvar L')) return 'TS-L';
      if (name.includes('Tvar U')) return 'TS-U';
    }
    if (name.includes('matraca')) {
      const isDoubleSided = name.includes('Obojstranné');
      if (name.includes('Jednolôžkový')) return isDoubleSided ? 'TM-1L-obojs.' : 'TM-1L-jednos.';
      if (name.includes('Dvojlôžkový')) return isDoubleSided ? 'TM-2L-obojs.' : 'TM-2L-jednos.';
      if (name.includes('King size')) return isDoubleSided ? 'TM-KS-obojs.' : 'TM-KS-jednos.';
    }
    if (name.includes('koberca')) {
      if (name.includes('Do 2m²')) return 'TK-2m²';
      if (name.includes('Do 5m²')) return 'TK-5m²';
      const areaMatch = name.match(/(\d+\.?\d*)\s*m²/);
      const area = areaMatch ? areaMatch[1] : '?';
      return `TK-${area}m²`;
    }
    if (name.includes('stoličky')) {
      if (name.includes('čalúneným sedákom a opierkou')) return 'TST-sedák+op.';
      if (name.includes('čalúneným sedákom')) return 'TST-sedák';
      if (name.includes('Celočalúnená')) return 'TST-celo';
    }
    if (name.includes('taburetky')) {
      if (name.includes('Puf')) return 'TT-puf';
      if (name.includes('Veľká')) return 'TT-veľká';
    }
    if (name.includes('kresla')) {
      return 'TK-štand.';
    }
    if (name.includes('vankúša')) {
      return 'TV';
    }
    return name.substring(0, 10);
  };

  const cartText = Object.values(groupedItems)
    .map((item) => {
      const abbrev = getAbbreviation(item.name);
      const subtotal = item.price * item.quantity;
      return `${abbrev} x${item.quantity}ks ${item.price}€ (${subtotal}€)`;
    })
    .join('\n');

  const baseTotal = cart.reduce((total, item) => total + item.price * item.quantity, 0);

  const selectedOption = deliveryOptions.find((option) => option.id === selectedDelivery);
  const deliveryPrice = selectedOption?.price || 0;
  const totalWithDelivery = baseTotal + deliveryPrice;

  const deliveryText = selectedDelivery
    ? deliveryPrice === 0
      ? 'Doprava: ZADARMO'
      : `Doprava: +${deliveryPrice}€`
    : 'Doprava: NEVYBRATÁ';

  return `${cartText}\n${deliveryText}\nCelk: ${totalWithDelivery}€`;
}
