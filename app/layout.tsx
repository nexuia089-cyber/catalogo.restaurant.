import type { Metadata } from "next";
import "./globals.css";
import CustomCursor from "@/components/CustomCursor";

export const metadata: Metadata = {
  title: "CUVÉE — Webs exclusivas para restaurantes",
  description:
    "Webs exclusivas y listas para usar para restaurantes. Cada diseño se vende una sola vez.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es">
      <body className="antialiased">
        <CustomCursor />
        {children}
      </body>
    </html>
  );
}
