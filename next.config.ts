import type { NextConfig } from "next";

// replyai.vip показує окрему сторінку B2B-баз (/data), kadex.vip лишається головним сайтом
const dataHosts = ["replyai.vip", "www.replyai.vip"];

const nextConfig: NextConfig = {
  async rewrites() {
    return {
      beforeFiles: dataHosts.map((host) => ({
        source: "/",
        has: [{ type: "host" as const, value: host }],
        destination: "/data",
      })),
      afterFiles: [],
      fallback: [],
    };
  },
};

export default nextConfig;
