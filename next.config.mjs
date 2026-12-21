import path from "path";
import { withPayload } from "@payloadcms/next/withPayload";

/** @type {import('next').NextConfig} */
const nextConfig = {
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
