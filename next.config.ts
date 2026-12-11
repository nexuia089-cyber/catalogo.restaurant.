import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: { unoptimized: true },
  // La categoría "Autor & Grill" pasó a llamarse "Urbano": la ruta antigua sigue funcionando.
  async redirects() {
    return [
      { source: "/catalogo/autor-grill", destination: "/catalogo/urbano", permanent: true },
      // Espacios de artefactos renombrados.
      { source: "/catalogo/artefactos/ubicacion-horarios", destination: "/catalogo/artefactos/horarios-ubicacion-redes", permanent: true },
      { source: "/catalogo/artefactos/contacto-redes", destination: "/catalogo/artefactos/reservas", permanent: true },
    ];
  },
};

export default nextConfig;
