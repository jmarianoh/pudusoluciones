import type { NextConfig } from "next";

// Sitio 100% estático (`next build` genera la carpeta `out/`), listo para servir con cualquier servidor en Dokploy.
// cacheComponents y partialPrefetching no son compatibles con `output: "export"`.
const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
};

export default nextConfig;
