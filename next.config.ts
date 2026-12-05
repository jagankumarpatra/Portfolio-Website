import type { NextConfig } from "next";

const pages = process.env.PORTFOLIO_PAGES === "true";
const nextConfig: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  distDir: process.env.PORTFOLIO_NEXT_DIST_DIR || ".next",
  // Windows local builds use next start. Linux container builds use standalone output.
  output: pages ? "export" : process.platform === "win32" ? undefined : "standalone",
  basePath: process.env.NEXT_PUBLIC_BASE_PATH || "",
  trailingSlash: pages,
  outputFileTracingRoot: process.cwd(),
  headers: pages ? undefined : async () => {
    return [
      {
        source: "/resume.pdf",
        headers: [{ key: "X-Robots-Tag", value: "noindex" }],
      },
      {
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
        ],
      },
    ];
  },
};

export default nextConfig;
