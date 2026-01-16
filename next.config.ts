import type { NextConfig } from "next";
const nextConfig: NextConfig = {
  htmlLimitedBots: /.*/i,
  images: {
    domains: ["i.postimg.cc", "192.168.1.4", "res.cloudinary.com", "lh3.googleusercontent.com"],
  },
};

export default nextConfig;
