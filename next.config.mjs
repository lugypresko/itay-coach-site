import path from "path";
import { withPayload } from "@payloadcms/next/withPayload";

/** @type {import('next').NextConfig} */
const nextConfig = {
  // Preserve published links and their campaign query parameters during the SEO migration.
  async redirects() {
    return [
      { source: "/fast-code-slow-org/02", destination: "/fast-code-slow-org/code-review-bottleneck", statusCode: 301 },
      { source: "/fast-code-slow-org/03", destination: "/fast-code-slow-org/ai-agent-vs-engineer-cost", statusCode: 301 },
      { source: "/fast-code-slow-org/04", destination: "/fast-code-slow-org/ai-agent-supervision-cost", statusCode: 301 },
      { source: "/fast-code-slow-org/05", destination: "/fast-code-slow-org/engineering-productivity-vs-business-outcomes", statusCode: 301 },
    ];
  },
  // Serve metadata in the initial HTML head even to unknown/non-rendering crawlers.
  // Next.js 15 otherwise streams it after the initial UI on dynamic routes.
  htmlLimitedBots: /.*/,
  webpack: (config) => {
    config.resolve.alias = {
      ...(config.resolve.alias ?? {}),
      "@payload-config": path.resolve(process.cwd(), "payload.config.ts"),
    };

    return config;
  },
};

export default withPayload(nextConfig);
