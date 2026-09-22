import type { NextConfig } from "next";
import path from "path";

const nextConfig: NextConfig = {
  // A package-lock.json exists in a parent folder, so Next would otherwise
  // treat that as the Turbopack root and skip this app's Tailwind CSS.
  turbopack: {
    root: path.join(__dirname),
  },
};

export default nextConfig;
