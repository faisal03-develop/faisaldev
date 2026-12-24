import type { NextConfig } from "next";

// Plain static files, so the site can be hosted on Vercel or anywhere else.
const config: NextConfig = {
  output: "export",
  images: { unoptimized: true },
};

export default config;
