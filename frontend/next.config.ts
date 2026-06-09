import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  allowedDevOrigins: [
    'sacred-journeys-in.preview.emergentagent.com',
    'sacred-journeys-in.cluster-2.preview.emergentcf.cloud',
    '*.preview.emergentagent.com',
    '*.preview.emergentcf.cloud',
  ],
};

export default nextConfig;
