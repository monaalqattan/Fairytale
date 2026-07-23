export interface Product {
  name: string;
  notes: string;
  burnHours: number;
  price: string;
}

export const products: Product[] = [
  { name: "Hearth & Pine", notes: "Cedar, black pine, smoked vanilla", burnHours: 45, price: "$32" },
  { name: "Wet Moss", notes: "Fig leaf, damp stone, green fern", burnHours: 38, price: "$28" },
  { name: "Amber Dusk", notes: "Cardamom, dried orange, sandalwood", burnHours: 52, price: "$34" },
  { name: "First Frost", notes: "Eucalyptus, white cedar, cold air", burnHours: 40, price: "$28" },
];

export const maxBurn = Math.max(...products.map((p) => p.burnHours));