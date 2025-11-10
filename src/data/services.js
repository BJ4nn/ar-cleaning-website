export const logoImg = '/logo.png';

export const serviceImages = {
  happyArmchair: '/happy-armchair.png',
  happyCarpet: '/happycarpet.png',
  happyChair: '/happy-chair.png',
  happyMatrac: '/happymatrac.png',
  happyOttoman: '/happy-taburetka.png',
  happyPillow: '/happy-pilow.png',
  happySofa: '/happysofa.png',
  sadArmchair: '/sad-armchair.png',
  sadCarpet: '/sadcarpet.png',
  sadChair: '/sad-chair.png',
  sadMatrac: '/sadmatrac.png',
  sadOttoman: '/sad-taburetka.png',
  sadPillow: '/sad-pilow.png',
  sadSofa: '/sadsofa.png'
};

export const services = {
  sofa: {
    name: 'Tepovanie sedačky',
    sadIcon: serviceImages.sadSofa,
    happyIcon: serviceImages.happySofa,
    types: [
      { id: 'sofa-2', name: 'Pre 2 osoby', price: 45 },
      { id: 'sofa-3', name: 'Pre 3 osoby', price: 50 },
      { id: 'sofa-l', name: 'Tvar L', price: 65 },
      { id: 'sofa-u', name: 'Tvar U', price: 75 }
    ]
  },
  mattress: {
    name: 'Tepovanie matraca',
    sadIcon: serviceImages.sadMatrac,
    happyIcon: serviceImages.happyMatrac,
    types: [
      { id: 'mattress-single', name: 'Jednolôžkový', price: 20 },
      { id: 'mattress-double', name: 'Dvojlôžkový', price: 30 },
      { id: 'mattress-king', name: 'King size', price: 40 }
    ],
    addon: {
      id: 'double-sided',
      name: 'Obojstranné tepovanie +50%',
      multiplier: 1.5
    }
  },
  carpet: {
    name: 'Tepovanie koberca',
    sadIcon: serviceImages.sadCarpet,
    happyIcon: serviceImages.happyCarpet,
    types: [
      { id: 'carpet-small', name: 'Do 2m²', price: 10 },
      { id: 'carpet-medium', name: 'Do 5m²', price: 20 },
      { id: 'carpet-custom', name: 'Podľa m²', pricePerM2: 3.8, minArea: 6, minPrice: 23 }
    ]
  },
  pillow: {
    name: 'Tepovanie vankúša',
    sadIcon: serviceImages.sadPillow,
    happyIcon: serviceImages.happyPillow,
    priceText: '4 €',
    type: 'simple',
    types: [
      { id: 'pillow-standard', name: 'Vankúš', price: 4 }
    ]
  },
  armchair: {
    name: 'Tepovanie kresla',
    sadIcon: serviceImages.sadArmchair,
    happyIcon: serviceImages.happyArmchair,
    priceText: '30 €',
    type: 'simple',
    types: [
      { id: 'armchair-standard', name: 'Štandardné kreslo', price: 30 }
    ]
  },
  ottoman: {
    name: 'Tepovanie taburetky',
    sadIcon: serviceImages.sadOttoman,
    happyIcon: serviceImages.happyOttoman,
    types: [
      { id: 'ottoman-puf', name: 'Puf', price: 15 },
      { id: 'ottoman-large', name: 'Veľká taburetka', price: 20 }
    ]
  },
  chair: {
    name: 'Tepovanie stoličky',
    sadIcon: serviceImages.sadChair,
    happyIcon: serviceImages.happyChair,
    types: [
      { id: 'chair-cushion-seat', name: 'S čalúneným sedákom', price: 7 },
      { id: 'chair-cushion-back', name: 'S čalúneným sedákom a opierkou', price: 10 },
      { id: 'chair-full-cushion', name: 'Celočalúnená stolička s opierkami na ruky', price: 15 }
    ]
  }
};

export const deliveryOptions = [
  { id: 'petrzalka', label: 'Petržalka', price: 0, tag: 'ZADARMO' },
  { id: 'bratislava', label: 'Bratislava', price: 5 },
  { id: 'bratislava_okolie', label: 'Bratislava okolie do 10km', price: 10 }
];
