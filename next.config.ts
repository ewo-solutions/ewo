import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // Next only honours `quality` values listed here; without 90 every
    // image is re-encoded at 75, which visibly softens the photography.
    qualities: [75, 90],
  },
  async redirects() {
    // Slug migration: the service-pages design handoff renamed this slug.
    return [
      {
        source: "/services/pay-per-click-advertising",
        destination: "/services/ppc-advertising",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
