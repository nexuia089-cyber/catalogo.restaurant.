import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Mesa Digital — Webs exclusivas para restaurantes",
  description:
    "Webs exclusivas y listas para usar para restaurantes. Cada diseño se vende una sola vez.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es">
      <body className="antialiased">{children}</body>
    </html>
  );
}
