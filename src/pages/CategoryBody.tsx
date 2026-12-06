import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { useProgressiveList } from "@/hooks/useProgressiveList";
import { SiteFooter } from "@/components/SiteFooter";
import { SEO } from "@/components/SEO";
import { CATEGORY_META, CATEGORY_SLUGS, type CategorySlug } from "@/lib/categories";
import { allOpportunities } from "@/data/opportunities";
import { OpportunityCard } from "@/components/OpportunityCard";
import { SortBar, SortKey } from "@/components/SortBar";
import { applySort } from "@/lib/filterSort";
import { categoryMeta } from "@/lib/pageMeta";
import { categoryListings, categoryTop } from "@/lib/hubTops";

/**
 * Everything on a category page that needs the catalogue: metadata tags, the
 * sortable list of programs, FAQ, links to other categories and the footer.
 * Category.tsx draws the heading and "About" panel first and loads this after.
 */

export { SiteFooter };

export const categoryGlance = (slug: CategorySlug) => categoryTop(slug).glance;

export function CategoryList({ slug }: { slug: CategorySlug }) {
  const meta = CATEGORY_META[slug];
  const [sort, setSort] = useState<SortKey>("recommended");
  const indexMap = useMemo(() => new Map(allOpportunities.map((o, i) => [o.id, i])), []);
  const list = useMemo(() => applySort(categoryListings(slug), sort, indexMap), [slug, sort, indexMap]);
  const shown = useProgressiveList(list);

  return (
    <>
      <SEO {...categoryMeta(slug)} />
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
          {meta.faqs.map((f, i) => (
            <details key={i} className="hso-glass-panel group rounded-2xl p-5 [&_summary::-webkit-details-marker]:hidden">
              <summary className="cursor-pointer list-none font-display text-lg font-semibold text-ink">
                {f.q}
              </summary>
              <p className="mt-3 text-base leading-relaxed text-muted-foreground">{f.a}</p>
            </details>
          ))}
        </div>
      </section>

      <section className="hso-glass-panel mt-16 rounded-3xl p-6 sm:p-10">
        <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground">Browse more categories</p>
        <div className="mt-4 flex flex-wrap gap-2">
          {CATEGORY_SLUGS.filter((s) => s !== slug).map((s) => (
            <Link key={s} to={`/categories/${s}`} className="rounded-full border border-border bg-background px-4 py-2 text-sm hover:border-coral hover:text-coral">
              {CATEGORY_META[s].h1}
            </Link>
          ))}
        </div>
      </section>
    </>
  );
}
