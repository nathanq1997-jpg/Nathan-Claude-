import type { NextConfig } from "next";

// Static export, served by GitHub Pages from the "mortgage-calculator"
// subfolder of the Pages site (https://<user>.github.io/<repo>/mortgage-calculator/).
// basePath only applies to production builds so `npm run dev` still serves at "/".
const isProd = process.env.NODE_ENV === "production";

const nextConfig: NextConfig = {
  output: "export",
  basePath: isProd ? "/mortgage-calculator" : "",
  trailingSlash: true,
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
