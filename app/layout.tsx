import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "ShipYard — Good gear. Further out.",
    template: "%s | ShipYard",
  },
  description: "Considered essentials for wherever the day takes you. Built to move, made to last, ready when you are.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
