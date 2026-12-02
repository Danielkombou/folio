import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    formats: ["image/avif", "image/webp"],
  },
  async redirects() {
    return [
      // CertiGen was renamed to Veni; keep old links and shares working.
      {
        source: "/projects/certigen",
        destination: "/projects/veni",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
