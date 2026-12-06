import { useMemo, useState } from "react";
import { SiteFooter } from "@/components/SiteFooter";
import { SEO } from "@/components/SEO";
import { OpportunityCard } from "@/components/OpportunityCard";
import { allOpportunities } from "@/data/opportunities";
import type { CuratedCollection } from "@/data/curatedCollections";
import { collectionMeta } from "@/lib/pageMeta";

/**
 * A curated collection's programs list and metadata tags, with the footer:
 * everything on the page that needs the catalogue. SharedCollection.tsx draws
 * the header first and loads this after.
 */

export { SiteFooter };

export function SharedCollectionRest({ collection }: { collection: CuratedCollection }) {
  const allOpps = useMemo(
    () => collection.opportunityIds.map((oid) => allOpportunities.find((o) => o.id === oid)).filter(Boolean),
    [collection],
  );

  const [filterCat, setFilterCat] = useState<string>("All");
  const cats = useMemo(() => Array.from(new Set(allOpps.map((o: any) => o.category))), [allOpps]);
  const opportunities = useMemo(
    () => filterCat === "All" ? allOpps : allOpps.filter((o: any) => o.category === filterCat),
    [allOpps, filterCat],
  );

  return (
    <>
      {/* Same metadata as the prerendered page. */}
      <SEO {...collectionMeta(collection)} />
      <section className="mt-8">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-sage">In this collection</p>
            <h2 className="font-display text-3xl font-semibold text-ink">{opportunities.length} of {allOpps.length} opportunities</h2>
          </div>
          {cats.length > 1 && (
            <select
              value={filterCat}
              onChange={(e) => setFilterCat(e.target.value)}
              className="rounded-lg border border-border bg-background px-3 py-2 text-sm font-semibold text-ink"
              aria-label="Filter by type"
            >
              <option value="All">All types</option>
              {cats.map((c) => <option key={c as string} value={c as string}>{c as string}</option>)}
            </select>
          )}
        </div>
        {opportunities.length ? (
          <div className="mt-5 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            {opportunities.map((opportunity: any, index) => (
              <OpportunityCard key={opportunity.id} opp={opportunity} index={index} />
            ))}
          </div>
        ) : (
          <div className="mt-5 rounded-[1.5rem] border border-dashed border-border bg-card/60 p-8 text-center text-sm text-muted-foreground">
            No active opportunities are listed in this collection yet.
          </div>
        )}
      </section>
    </>
  );
}
