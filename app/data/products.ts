export type ProductCategory = "Sneakers" | "Audio" | "Wearables" | "Gadgets";

export interface Product {
  id: string;
  name: string;
  tagline: string;
  price: number;
  category: ProductCategory;
  emoji: string;
  accent: string;
  description: string;
  specs: string[];
  label: string;
}

export const products: Product[] = [
  {
    id: "wave-runner",
    name: "Wave Runner",
    tagline: "Find your pace. Keep your distance.",
    price: 129,
    category: "Sneakers",
    emoji: "👟",
    accent: "#c8e7dc",
    description:
      "A lightweight daily trainer with a springy foam midsole and a breathable knit upper. Built to feel effortless on the first mile and the tenth.",
    specs: ["Breathable knit upper", "Responsive foam midsole", "320 g per shoe", "Unisex sizing"],
    label: "Bestseller",
  },
  {
    id: "pulse-buds",
    name: "Pulse Buds",
    tagline: "Your soundtrack, without the noise.",
    price: 89,
    category: "Audio",
    emoji: "🎧",
    accent: "#ded1f2",
    description:
      "Compact wireless earbuds with focused active noise cancellation and a warm, balanced sound profile for commutes, workouts, and everything in between.",
    specs: ["Active noise cancellation", "8-hour battery", "USB-C charging case", "IPX4 sweat resistant"],
    label: "New arrival",
  },
  {
    id: "summit-watch",
    name: "Summit Watch",
    tagline: "A little more outside, every day.",
    price: 219,
    category: "Wearables",
    emoji: "⌚",
    accent: "#f2d9b8",
    description:
      "A clear, always-on display and dependable health tracking meet a rugged design made for long weekends and everyday routines alike.",
    specs: ["Always-on AMOLED display", "GPS and heart-rate tracking", "10-day battery life", "Water resistant to 50 m"],
    label: "Staff pick",
  },
  {
    id: "orbit-speaker",
    name: "Orbit Speaker",
    tagline: "Big sound, small footprint.",
    price: 149,
    category: "Audio",
    emoji: "🔊",
    accent: "#f2c7c4",
    description:
      "Room-filling, detailed sound from a compact wireless speaker. Pair two together for stereo, or take one along for a day outdoors.",
    specs: ["360° room-filling sound", "Bluetooth 5.3", "12-hour playtime", "IP67 dust and water protection"],
    label: "Limited color",
  },
  {
    id: "drift-pack",
    name: "Drift Pack",
    tagline: "Carry less. Go further.",
    price: 98,
    category: "Gadgets",
    emoji: "🎒",
    accent: "#d8e1f2",
    description:
      "A weather-ready everyday pack with thoughtful pockets for the things you reach for most, and a comfortable fit for long days on the move.",
    specs: ["20 L recycled fabric shell", "Padded 16-inch laptop sleeve", "Water-resistant zippers", "Lifetime repair promise"],
    label: "Everyday essential",
  },
  {
    id: "terra-bottle",
    name: "Terra Bottle",
    tagline: "Cold water, wherever the trail goes.",
    price: 42,
    category: "Gadgets",
    emoji: "🧴",
    accent: "#c9dce9",
    description:
      "A double-wall insulated bottle that keeps drinks cold for hours and slips easily into a daypack side pocket.",
    specs: ["750 ml capacity", "24-hour cold insulation", "Leakproof twist cap", "Made from recycled steel"],
    label: "Low impact",
  },
  {
    id: "cloud-knit",
    name: "Cloud Knit",
    tagline: "Soft landings for everyday miles.",
    price: 115,
    category: "Sneakers",
    emoji: "👟",
    accent: "#e6d9c8",
    description:
      "A flexible knit sneaker with a cushioned ride and an easy on-and-off fit. Ready for a walk around the block or a full day on your feet.",
    specs: ["Single-piece knit upper", "Cushioned recycled foam", "Machine washable", "Wide sizes available"],
    label: "Easy favorite",
  },
  {
    id: "arc-light",
    name: "Arc Light",
    tagline: "A brighter idea for your desk.",
    price: 74,
    category: "Gadgets",
    emoji: "💡",
    accent: "#ede5b8",
    description:
      "A dimmable task light with a warm glow, adjustable arm, and a weighted base that keeps your workspace calm and clear.",
    specs: ["Three adjustable color temperatures", "Touch dimmer", "USB-C powered", "Recycled aluminum body"],
    label: "Desk favorite",
  },
];

export function getProduct(id: string): Product | undefined {
  return products.find((product) => product.id === id);
}
