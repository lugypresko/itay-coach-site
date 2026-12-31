import { readFileSync, existsSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { metadata as metadata02 } from "../../src/app/(site)/fast-code-slow-org/code-review-bottleneck/page";
import { metadata as metadata03 } from "../../src/app/(site)/fast-code-slow-org/ai-agent-vs-engineer-cost/page";
import { metadata as metadata04 } from "../../src/app/(site)/fast-code-slow-org/ai-agent-supervision-cost/page";
import { metadata as metadata05 } from "../../src/app/(site)/fast-code-slow-org/engineering-productivity-vs-business-outcomes/page";
import { indexableFixedPathnames } from "../../src/lib/publication-surface-projection";

const articles = [
  ["02", "code-review-bottleneck", metadata02],
  ["03", "ai-agent-vs-engineer-cost", metadata03],
  ["04", "ai-agent-supervision-cost", metadata04],
  ["05", "engineering-productivity-vs-business-outcomes", metadata05],
] as const;

describe("Fast Code. Slow Org. SEO migration", () => {
  const base = "/fast-code-slow-org/";
  const sourceRoot = "src/app/(site)/fast-code-slow-org/";
  const config = readFileSync("next.config.mjs", "utf8");
  const series = readFileSync(sourceRoot + "page.tsx", "utf8");

  for (const [id, slug, metadata] of articles) {
    it(`moves ${id} to a single indexable canonical while keeping attribution`, () => {
      const oldPath = base + id;
      const newPath = base + slug;
      const canonical = "https://itayfoyerstein.com" + newPath;
      expect(config).toContain(`{ source: "${oldPath}", destination: "${newPath}", statusCode: 301 }`);
      expect(existsSync(sourceRoot + id + "/page.tsx")).toBe(false);
      expect(metadata.alternates?.canonical).toBe(canonical);
      expect(metadata.openGraph?.url).toBe(canonical);
      expect(metadata.robots).toEqual({ index: true, follow: true });
      expect(series).toContain(`href="${newPath}"`);
      expect(series).not.toContain(`href="${oldPath}"`);
      expect(indexableFixedPathnames.has(oldPath)).toBe(false);
      expect(indexableFixedPathnames.has(newPath)).toBe(true);
      const article = readFileSync(sourceRoot + slug + "/page.tsx", "utf8");
      expect(article).toContain(`article_id=fcso_${id}`);
      expect(article).toContain('"@type": "Article"');
      expect(article).toContain(canonical + "#article");
    });
  }
});
