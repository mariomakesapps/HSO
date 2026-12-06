import { useMemo } from "react";
import { SEO } from "@/components/SEO";
import { SiteFooter } from "@/components/SiteFooter";
import { OpportunityCard } from "@/components/OpportunityCard";
import { nycMeta } from "@/lib/pageMeta";
import { NYC_META, nycFeatured } from "@/lib/nyc";
import { useProgressiveList } from "@/hooks/useProgressiveList";

/**
 * Everything on the NYC page that needs the catalogue: the featured programs,
 * guide sections, FAQ, metadata tags and footer. NycPrograms.tsx draws the
 * heading and intro first.
 */

export { SiteFooter };

export function NycProgramsRest() {
  const featured = useMemo(() => nycFeatured(), []);
  const shown = useProgressiveList(featured);

  return (
    <>
      <SEO {...nycMeta()} />
      <section className="mt-12">
        <h2 className="font-display text-2xl font-semibold">
          Programs in New York City ({featured.length})
        </h2>
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {shown.map((o) => (
            <OpportunityCard key={o.id} opp={o} />
          ))}
        </div>
      </section>

      <section className="mt-16">
        <h2 className="font-display text-2xl font-semibold">How to use this page</h2>
        {NYC_META.guide.map((p, i) => (
          <p key={i} className="mt-3 max-w-3xl text-sm leading-relaxed text-muted-foreground">
            {p}
          </p>
        ))}
      </section>

      <section className="mt-16">
        <h2 className="font-display text-2xl font-semibold">Frequently asked questions</h2>
        {NYC_META.faqs.map((f, i) => (
          <div key={i} className="mt-6 max-w-3xl">
            <h3 className="font-semibold text-ink">{f.q}</h3>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{f.a}</p>
          </div>
        ))}
      </section>
    </>
  );
}
