import type { NextConfig } from "next";
import { visibilidad } from "./config/visibilidad";

// "/" lleva al primer idioma visible (español).
const idioma = (["es", "en", "ko"] as const).find((i) => visibilidad.idiomas[i].visible) ?? "es";

const nextConfig: NextConfig = {
  experimental: { globalNotFound: true },
  async redirects() {
    return [{ source: "/", destination: `/${idioma}`, permanent: false }];
  },
};

export default nextConfig;
