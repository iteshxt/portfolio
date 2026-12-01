import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  cacheComponents: true,
  partialPrefetching: true,
  // The resume's first address, already handed out by Arcee; it lives at /itesh-resume.pdf now.
  async redirects() {
    return [{ source: "/Itesh_Singh_Tomar_Resume.pdf", destination: "/itesh-resume.pdf", permanent: true }];
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
