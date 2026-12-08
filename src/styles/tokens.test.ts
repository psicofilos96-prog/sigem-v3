import { readdirSync, readFileSync, statSync } from "node:fs";
import { join, relative } from "node:path";
import { describe, expect, it } from "vitest";

const SRC = join(__dirname, "..");
const TOKENS = join(__dirname, "tokens.css");

function files(dir: string): string[] {
  return readdirSync(dir).flatMap((name) => {
    const path = join(dir, name);
    return statSync(path).isDirectory() ? files(path) : [path];
  });
}

const sources = files(SRC).filter(
  (f) =>
    /\.(tsx?|css)$/.test(f) &&
    !f.endsWith(".test.ts") &&
    !f.endsWith(".test.tsx") &&
    f !== TOKENS,
);

// Cores literais e medidas soltas em classes arbitrárias (ex.: p-[13px], text-[0.8rem]).
const RAW_COLOR =
  /#[0-9a-fA-F]{3,8}\b|\b(?:rgba?|hsla?|oklch|oklab|lab|lch|color-mix)\(/;
const RAW_LENGTH = /-\[[^\]]*\d(?:px|rem|em|%|vh|vw)[^\]]*\]/;

describe("tokens de design", () => {
  it("tokens.css define cores, tipografia, espaçamento e raios", () => {
    const css = readFileSync(TOKENS, "utf8");
    for (const token of [
      "--color-primary",
      "--font-sans",
      "--text-base",
      "--spacing",
      "--radius-lg",
    ]) {
      expect(css).toContain(token);
    }
  });

  it.each(sources.map((f) => [relative(SRC, f), f]))(
    "%s não usa valores soltos",
    (_, file) => {
      const text = readFileSync(file, "utf8");
      expect(text).not.toMatch(RAW_COLOR);
      expect(text).not.toMatch(RAW_LENGTH);
    },
  );
});
