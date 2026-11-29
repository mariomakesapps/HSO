import { useMemo } from "react";
import { Link } from "react-router-dom";
import { SEO } from "@/components/SEO";
import { SiteFooter } from "@/components/SiteFooter";
import { OpportunityCard } from "@/components/OpportunityCard";
import { nycMeta } from "@/lib/pageMeta";
import { NYC_META, nycFeatured } from "@/lib/nyc";
import { useProgressiveList } from "@/hooks/useProgressiveList";
import { useAtmosphere } from "@/lib/atmosphere";

/**
 * The New York City hub: every New York program in the catalogue, as cards.
 */
const NycPrograms = () => {
  useAtmosphere("default");
  const featured = useMemo(() => nycFeatured(), []);
  const shown = useProgressiveList(featured);

  return (
    <div className="min-h-screen text-foreground">
      <SEO {...nycMeta()} />
      <main className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16">
        <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground">New York City</p>
        <h1 className="mt-2 font-display text-4xl font-semibold tracking-tight sm:text-6xl">
          {NYC_META.h1}
        </h1>
        <p className="mt-4 max-w-3xl text-lg leading-relaxed text-muted-foreground">
          {NYC_META.intro}
        </p>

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
      </main>
      <SiteFooter />
    </div>
  );
};

export default NycPrograms;
