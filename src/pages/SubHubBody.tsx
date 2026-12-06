import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { useProgressiveList } from "@/hooks/useProgressiveList";
import { SiteFooter } from "@/components/SiteFooter";
import { SEO } from "@/components/SEO";
import { OpportunityCard } from "@/components/OpportunityCard";
import { SortBar, SortKey } from "@/components/SortBar";
import { applySort } from "@/lib/filterSort";
import { CATEGORY_META } from "@/lib/categories";
import { allOpportunities } from "@/data/opportunities";
import { subHubMeta, subHubMembers } from "@/lib/pageMeta";
import { subHubPath, subHubsFor, type SubHub } from "@/lib/subHubs";
import { hubFaqs, hubStats } from "@/lib/hubStats";
import { subHubTop } from "@/lib/hubTops";

/**
 * Everything on a subject page that needs the catalogue: metadata tags, the
 * sortable list, FAQ, sibling subjects and the footer. SubHub.tsx draws the
 * top of the page first and loads this after.
 */

export { SiteFooter };

export const subHubGlance = (hub: SubHub) => subHubTop(hub).glance;

export function SubHubList({ hub }: { hub: SubHub }) {
  const [sort, setSort] = useState<SortKey>("recommended");
  const indexMap = useMemo(() => new Map(allOpportunities.map((o, i) => [o.id, i])), []);
  const members = useMemo(() => subHubMembers(hub), [hub]);
  const list = useMemo(() => applySort(members, sort, indexMap), [members, sort, indexMap]);
  const shown = useProgressiveList(list);
  const parent = CATEGORY_META[hub.parent];
  const stats = hubStats(members);
  const siblings = subHubsFor(hub.parent).filter((h) => h.slug !== hub.slug);

  return (
    <>
      <SEO {...subHubMeta(hub)} />
      <div className="mt-8">
        <SortBar value={sort} onChange={setSort} count={list.length} />
      </div>

      <h2 className="sr-only">Programs</h2>
      <div className="mt-6 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
        {shown.map((o, i) => <OpportunityCard key={o.id} opp={o} index={i} />)}
      </div>

      <section className="mt-16">
        <h2 className="font-display text-2xl font-semibold text-ink sm:text-3xl">Frequently asked questions</h2>
        <div className="mt-5 space-y-4">
          {hubFaqs(hub.label, stats).map((f, i) => (
            <details key={i} className="hso-glass-panel group rounded-2xl p-5 [&_summary::-webkit-details-marker]:hidden">
              <summary className="cursor-pointer list-none font-display text-lg font-semibold text-ink">{f.q}</summary>
              <p className="mt-3 text-base leading-relaxed text-muted-foreground">{f.a}</p>
            </details>
          ))}
        </div>
      </section>

      <section className="hso-glass-panel mt-16 rounded-3xl p-6 sm:p-10">
        <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground">More {parent.h1.toLowerCase()}</p>
        <div className="mt-4 flex flex-wrap gap-2">
          <Link to={`/categories/${hub.parent}`} className="rounded-full border border-border bg-background px-4 py-2 text-sm hover:border-coral hover:text-coral">
            All {parent.h1.toLowerCase()}
          </Link>
          {siblings.map((h) => (
            <Link key={h.slug} to={subHubPath(h)} className="rounded-full border border-border bg-background px-4 py-2 text-sm hover:border-coral hover:text-coral">
              {h.h1.replace(/ for high school students$/i, "").replace(/^./, (c) => c.toUpperCase())}
            </Link>
          ))}
        </div>
      </section>
    </>
  );
}
