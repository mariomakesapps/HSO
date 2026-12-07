import { existsSync, readFileSync } from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";

/*
 * Pages that draw their top section before the catalogue loads (see
 * src/hooks/useDeferredModule.ts) must not reach the catalogue through any
 * static import, however indirect: one would put the ~400 KB catalogue chunk
 * back in front of the first paint on every one of those pages. This walks the
 * static import graph from each page (type-only and dynamic imports excluded).
 */
const SRC = path.resolve(__dirname, "..");
const LIGHT_PAGES = [
  "pages/OpportunityDetail.tsx",
  "pages/Category.tsx",
  "pages/SubHub.tsx",
  "pages/StateHub.tsx",
  "pages/Index.tsx",
  "pages/Guide.tsx",
  "pages/RemoteNationwide.tsx",
  "pages/NycPrograms.tsx",
  "pages/Deadlines.tsx",
  "pages/Collections.tsx",
  "pages/SharedCollection.tsx",
  "pages/ProgramFamily.tsx",
];
const CATALOGUE = [
  "data/opportunities.ts",
  "data/listingDates.ts",
  "data/listingSeoOverrides.ts",
  "data/opportunityDetails.ts",
  "data/removedOpportunities.ts",
];

function resolve(from: string, spec: string): string | undefined {
  let base: string;
  if (spec.startsWith("@/")) base = path.join(SRC, spec.slice(2));
  else if (spec.startsWith(".")) base = path.resolve(path.dirname(from), spec);
  else return undefined; // a package
  for (const candidate of [base, `${base}.ts`, `${base}.tsx`, path.join(base, "index.ts"), path.join(base, "index.tsx")]) {
    if (existsSync(candidate) && /\.tsx?$/.test(candidate)) return candidate;
  }
  return undefined;
}

function staticImports(file: string): string[] {
  const src = readFileSync(file, "utf8");
  const specs: string[] = [];
  for (const m of src.matchAll(/^(?:import|export)\s+(?!type\b)([^;]*?)\s+from\s+"([^"]+)"/gms)) specs.push(m[2]);
  for (const m of src.matchAll(/^import\s+"([^"]+)"/gm)) specs.push(m[1]);
  return specs.map((s) => resolve(file, s)).filter((f): f is string => !!f);
}

/** The import chain from `entry` to a catalogue module, if there is one. */
function pathToCatalogue(entry: string): string[] | undefined {
  const seen = new Set<string>();
  const queue: string[][] = [[entry]];
  while (queue.length) {
    const chain = queue.shift()!;
    const file = chain[chain.length - 1];
    if (seen.has(file)) continue;
    seen.add(file);
    if (CATALOGUE.some((c) => file === path.join(SRC, c))) return chain.map((f) => path.relative(SRC, f));
    for (const next of staticImports(file)) queue.push([...chain, next]);
  }
  return undefined;
}

describe("first paint without the catalogue", () => {
  it("finds the catalogue where it is imported (the check itself works)", () => {
    expect(pathToCatalogue(path.join(SRC, "pages/CategoryBody.tsx"))).toBeDefined();
    expect(pathToCatalogue(path.join(SRC, "pages/IndexBody.tsx"))).toBeDefined();
  });

  for (const page of LIGHT_PAGES) {
    it(`${page} reaches no catalogue module through static imports`, () => {
      expect(pathToCatalogue(path.join(SRC, page))).toBeUndefined();
    });
  }
});
