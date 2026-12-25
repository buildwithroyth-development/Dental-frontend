import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  cacheComponents: true,
  partialPrefetching: true,
  async redirects() {
    return [{ source: "/blog/invisible-braces-dentist-bangalore-dr-pranav-pradeep", destination: "/blog/invisible-braces-bangalore", permanent: true }];
  },
};

export default nextConfig;
