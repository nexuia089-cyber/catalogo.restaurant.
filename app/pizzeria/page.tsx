import type { Metadata } from "next";
import { Archivo, Archivo_Narrow, Fraunces } from "next/font/google";
import Pizzeria from "@/components/pizzeria/Pizzeria";
import "./pizzeria.css";

const archivo = Archivo({ subsets: ["latin"], weight: ["400", "500", "600", "800", "900"], variable: "--font-archivo" });
const archivoNarrow = Archivo_Narrow({ subsets: ["latin"], weight: ["500", "600", "700"], variable: "--font-archivo-narrow" });
const fraunces = Fraunces({ subsets: ["latin"], weight: ["400", "500"], style: ["italic"], variable: "--font-fraunces" });

export const metadata: Metadata = {
  title: "CUVÉE · Pizza Napoletana · Italiano",
  description: "CUVÉE, pizzería napoletana artesanal. Masa de 48 horas, horno de leña a 485 °C. Sección Italiano de CUVÉE.",
};

export default function PizzeriaPage() {
  return (
    <div className={`${archivo.variable} ${archivoNarrow.variable} ${fraunces.variable}`}>
      <Pizzeria />
    </div>
  );
}
