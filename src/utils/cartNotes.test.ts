import { formatCartNotes } from "@/src/utils/cartNotes";

describe("formatCartNotes", () => {
  const deliveryOptions = [
    { id: "petrzalka", label: "Petržalka", price: 0 },
    { id: "bratislava", label: "Bratislava", price: 5 },
  ];

  it("returns an empty string when cart has no items", () => {
    expect(formatCartNotes([], deliveryOptions, "petrzalka")).toBe("");
  });

  it("groups identical items and appends delivery information", () => {
    const cart = [
      {
        name: "Tepovanie sedačky - Pre 2 osoby",
        price: 45,
        quantity: 1,
      },
      {
        name: "Tepovanie sedačky - Pre 2 osoby",
        price: 45,
        quantity: 1,
      },
      {
        name: "Tepovanie koberca - Do 5m²",
        price: 20,
        quantity: 1,
      },
    ];

    const formatted = formatCartNotes(cart, deliveryOptions, "bratislava");

    expect(formatted).toContain("TS-2 x2ks 45€ (90€)");
    expect(formatted).toContain("TK-5m² x1ks 20€ (20€)");
    expect(formatted).toContain("Doprava: +5€");
    expect(formatted).toContain("Celk: 115€");
  });
});
