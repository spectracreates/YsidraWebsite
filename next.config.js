/** @type {import('next').NextConfig} */
module.exports = {
  reactStrictMode: true,
  poweredByHeader: false,
  compress: true,
  async headers() {
    // Photos and logos never change name, so browsers can keep them for a year.
    return [
      { source: "/img/:path*", headers: [{ key: "Cache-Control", value: "public, max-age=31536000, immutable" }] },
      { source: "/og.jpg", headers: [{ key: "Cache-Control", value: "public, max-age=86400" }] },
    ];
  },
  async rewrites() {
    // Client website concepts: clean, shareable links.
    return [
      ...["vitapur", "batok", "mainstreet"].map((s) => ({ source: `/concepts/${s}`, destination: `/concepts/${s}/index.html` })),
      { source: "/notebook-photos", destination: "/notebook-photos/index.html" },
    ];
  },
  async redirects() {
    return [
      { source: "/p/our-portfolio.html", destination: "/gallery", permanent: true },
      { source: "/p/about-us.html", destination: "/about", permanent: true },
      { source: "/p/impact.html", destination: "/about", permanent: true },
      { source: "/p/contact.html", destination: "/quote", permanent: true },
      { source: "/books", destination: "/collections", permanent: true },
      { source: "/books/:slug", destination: "/collections", permanent: true },
      { source: "/cart", destination: "https://ysidra-shop.vercel.app", permanent: false },
      { source: "/checkout", destination: "https://ysidra-shop.vercel.app", permanent: false },
    ];
  },
};
