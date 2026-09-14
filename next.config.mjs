/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // Static export for GitHub Pages (meghanagoli.github.io) — no Node
  // server there, and this app needs none: no API routes, no next/image,
  // no dynamic routes, the portfolio agent runs entirely client-side.
  output: "export",
};

export default nextConfig;
