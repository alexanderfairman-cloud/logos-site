import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // The app links logosportal.com/privacy; the same short address works here too.
  async redirects() {
    return [{ source: '/privacy', destination: '/logos-privacy', permanent: true }]
  },
};

export default nextConfig;
