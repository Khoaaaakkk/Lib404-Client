import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */

  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "avatar.iran.liara.run", // Add more domains as needed
      },
    ],
  },
};

export default nextConfig;
