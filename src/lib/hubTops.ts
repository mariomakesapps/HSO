import { allOpportunities } from "@/data/opportunities";
import { CATEGORY_META, type CategorySlug } from "@/lib/categories";
import { glanceParagraphs, hubStats } from "@/lib/hubStats";
import { stateMembers, subHubMembers } from "@/lib/pageMeta";
import type { StateHub } from "@/lib/states";
import { subHubPath, type SubHub } from "@/lib/subHubs";
import type { HubTop } from "@/lib/embeddedPageData";
import { guideMembers } from "@/lib/pageMeta";
import { latestLastModified } from "@/data/listingDates";
import type { Guide, GuideTop } from "@/lib/guides";

/*
 * The catalogue-derived text at the top of the hub pages ("At a glance"), in
 * one place: the prerender embeds it in each page's HTML and the pages use the
 * same functions when they are reached by an in-app link.
 */

/** Every listing in a category (the category page lists them all). */
export function categoryListings(slug: CategorySlug) {
  const category = CATEGORY_META[slug].category;
  return allOpportunities.filter((o) => o.category === category);
}

export function categoryTop(slug: CategorySlug): HubTop {
  const label = CATEGORY_META[slug].h1.replace(/ for high school students$/i, "").toLowerCase();
  return { path: `/categories/${slug}`, glance: glanceParagraphs(label, hubStats(categoryListings(slug))) };
}

export function subHubTop(hub: SubHub): HubTop {
  return { path: subHubPath(hub), glance: glanceParagraphs(hub.label, hubStats(subHubMembers(hub))) };
}

export function stateTop(hub: StateHub): HubTop {
  return { path: hub.path, name: hub.name, glance: glanceParagraphs(`programs in ${hub.name}`, hubStats(stateMembers(hub))) };
}

/** A guide's "Updated" date: the latest change among its programs. */
export function guideTop(guide: Guide): GuideTop {
  return { path: guide.path, updated: latestLastModified(guideMembers(guide).map((o) => o.id)) };
}
