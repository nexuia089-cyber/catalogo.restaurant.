import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: { unoptimized: true },
  // La categoría "Autor & Grill" pasó a llamarse "Urbano": la ruta antigua sigue funcionando.
  async redirects() {
    return [{ source: "/catalogo/autor-grill", destination: "/catalogo/urbano", permanent: true }];
  },
};

export default nextConfig;
