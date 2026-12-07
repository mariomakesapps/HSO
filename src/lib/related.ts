import { allOpportunities, locationState, type Opportunity } from "@/data/opportunities";
import { guidesFor, isOpportunityIndexable } from "@/lib/pageMeta";
import { CATEGORY_META, slugForCategory } from "@/lib/categories";
import { inState, stateHubs } from "@/lib/states";
import { NYC_META, NYC_PATH, nycFeatured } from "@/lib/nyc";
import { REMOTE_META, REMOTE_PATH, isRemoteOrNationwide } from "@/lib/remote";
import { SUB_HUBS, subHubPath } from "@/lib/subHubs";
import { programFamiliesFor, programFamilyPath } from "@/lib/programFamilies";

/** "Cambridge, Massachusetts, USA" -> "Massachusetts". Empty for online or national rows. */
function stateOf(location: string): string {
  const parts = location.split(",").map((p) => p.trim()).filter(Boolean);
  return parts.length >= 3 ? parts[parts.length - 2] : "";
}

/**
 * "Related opportunities" for a listing: same category first, ranked by how many
 * subject tags they share, then same state, then catalogue order. Only indexable
 * listings are suggested, so indexable pages don't send their links to pages kept
 * out of Google. Used by the listing page and the prerendered HTML alike.
 */
export function relatedOpportunities(opp: Opportunity, limit = 6, list = allOpportunities): Opportunity[] {
  const fields = new Set(opp.fields ?? []);
  const state = stateOf(opp.location);
  const scored = list
    .map((o, i) => ({ o, i }))
    .filter(({ o }) => o.id !== opp.id && isOpportunityIndexable(o))
    .map(({ o, i }) => {
      const shared = (o.fields ?? []).filter((f) => fields.has(f)).length;
      const sameState = state && stateOf(o.location) === state ? 1 : 0;
      return { o, i, sameCategory: o.category === opp.category ? 1 : 0, shared, sameState };
    })
    // Another category only qualifies when it shares a subject.
    .filter((s) => s.sameCategory || s.shared > 0);

  scored.sort(
    (a, b) =>
      b.sameCategory - a.sameCategory || b.shared - a.shared || b.sameState - a.sameState || a.i - b.i,
  );
  return scored.slice(0, limit).map((s) => s.o);
}

/** The state a listing takes place in, or "" for online, nationwide and unplaced listings. */
function placeState(o: Opportunity): string {
  if (o.format === "Online") return "";
  const s = locationState(o.location);
  return ["Online", "Nationwide", "Other"].includes(s) ? "" : s;
}

/**
 * "Similar programs" on a listing page: other indexable listings in the same
 * category, the ones in the same state first, then those sharing the most
 * subjects, then the most established, then catalogue order. Same category only,
 * so the links stay on topic; every category has far more than `limit` listings.
 */
export function similarListings(opp: Opportunity, limit = 8, list = allOpportunities): Opportunity[] {
  const fields = new Set(opp.fields ?? []);
  const state = placeState(opp);
  return list
    .map((o, i) => ({ o, i }))
    .filter(({ o }) => o.id !== opp.id && o.category === opp.category && isOpportunityIndexable(o))
    .map(({ o, i }) => ({
      o,
      i,
      sameState: state && placeState(o) === state ? 1 : 0,
      shared: (o.fields ?? []).filter((f) => fields.has(f)).length,
    }))
    .sort(
      (a, b) =>
        b.sameState - a.sameState || b.shared - a.shared || (b.o.prestige ?? 0) - (a.o.prestige ?? 0) || a.i - b.i,
    )
    .slice(0, limit)
    .map((s) => s.o);
}

/**
 * The hub pages a listing belongs on: its category, its state page (or the New
 * York City page), the remote page for online and nationwide listings, the
 * subject pages it matches, and every guide that features it.
 */
export function listingHubLinks(opp: Opportunity): { href: string; label: string }[] {
  const links: { href: string; label: string }[] = [];
  // A state chapter first: the page comparing it with the other states' programs.
  for (const f of programFamiliesFor(opp)) links.push({ href: programFamilyPath(f), label: f.h1 });
  const slug = slugForCategory(opp.category);
  if (slug) links.push({ href: `/categories/${slug}`, label: `All ${CATEGORY_META[slug].h1.toLowerCase()}` });
  const state = stateHubs().find((h) => inState(opp, h.name));
  if (state) links.push({ href: state.path, label: `Programs for high school students in ${state.name}` });
  else if (opp.format !== "Online" && nycFeatured().some((o) => o.id === opp.id))
    links.push({ href: NYC_PATH, label: NYC_META.h1 });
  if (isRemoteOrNationwide(opp)) links.push({ href: REMOTE_PATH, label: REMOTE_META.h1 });
  for (const hub of SUB_HUBS) if (hub.match(opp)) links.push({ href: subHubPath(hub), label: hub.h1 });
  for (const g of guidesFor(opp)) links.push({ href: g.path, label: g.label });
  return links;
}
