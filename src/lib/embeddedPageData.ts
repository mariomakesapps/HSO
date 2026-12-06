/**
 * Data a page's top section needs, embedded as JSON in its prerendered HTML
 * head, so the section draws before the catalogue loads (see
 * src/hooks/useDeferredModule.ts). The prerender writes it with pageDataTag()
 * from the same functions the pages fall back to: src/lib/hubTops.ts for hub
 * pages, src/lib/homeTopData.ts for the home page. No catalogue import here.
 */
export interface HubTop {
  /** The page path the data belongs to; a page reads it only on that path. */
  path: string;
  /** The "At a glance" paragraphs. */
  glance: string[];
  /** The state's name, on state pages. */
  name?: string;
}

const TAG_ID = "hso-page-data";

/** The <script> tag for a page's head. `<` is escaped so the JSON cannot close the tag. */
export function pageDataTag(data: { path: string }): string {
  return `<script type="application/json" id="${TAG_ID}">${JSON.stringify(data).replace(/</g, "\\u003c")}</script>`;
}

let embedded: { path: string } | null | undefined;

/** The embedded data, if this page was loaded directly at `path`. */
export function readPageData<T extends { path: string }>(path: string): T | undefined {
  if (embedded === undefined) {
    embedded = null;
    try {
      const text = typeof document === "undefined" ? null : document.getElementById(TAG_ID)?.textContent;
      if (text) embedded = JSON.parse(text) as { path: string };
    } catch {
      embedded = null;
    }
  }
  return embedded && embedded.path === path ? (embedded as T) : undefined;
}

export const hubTopTag = (top: HubTop) => pageDataTag(top);
export const readHubTop = (path: string) => readPageData<HubTop>(path);
