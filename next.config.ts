import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  env: {
    NEXT_PUBLIC_SECRET_CODE: process.env.SECRET_CODE,
  },
};

export default nextConfig;
