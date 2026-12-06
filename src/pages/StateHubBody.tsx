import { useMemo } from "react";
import { Link } from "react-router-dom";
import { SEO } from "@/components/SEO";
import { SiteFooter } from "@/components/SiteFooter";
import { OpportunityCard } from "@/components/OpportunityCard";
import { stateMembers, stateMeta } from "@/lib/pageMeta";
import { findStateHub, stateHubs, type StateHub } from "@/lib/states";
import { hubFaqs, hubStats } from "@/lib/hubStats";
import { useProgressiveList } from "@/hooks/useProgressiveList";
import { stateTop } from "@/lib/hubTops";

/**
 * Everything on a state page that needs the catalogue: metadata tags, the list
 * of programs, FAQ, other states and the footer. StateHub.tsx draws the top of
 * the page first and loads this after.
 */

export { SiteFooter, findStateHub };

export const stateGlance = (hub: StateHub) => stateTop(hub).glance;

export function StateList({ hub }: { hub: StateHub }) {
  const members = useMemo(() => stateMembers(hub), [hub]);
  const shown = useProgressiveList(members);
  const label = `programs in ${hub.name}`;
  const stats = hubStats(members);
  const others = stateHubs().filter((h) => h.slug !== hub.slug);

  return (
    <>
      <SEO {...stateMeta(hub)} />
      <h2 className="mt-12 font-display text-2xl font-semibold text-ink sm:text-3xl">
        Programs in {hub.name} ({members.length})
      </h2>
      <div className="mt-6 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
        {shown.map((o, i) => <OpportunityCard key={o.id} opp={o} index={i} />)}
      </div>

      <section className="mt-16">
        <h2 className="font-display text-2xl font-semibold text-ink sm:text-3xl">Frequently asked questions</h2>
        <div className="mt-5 space-y-4">
          {hubFaqs(label, stats).map((f, i) => (
            <details key={i} className="hso-glass-panel rounded-2xl p-5 [&_summary::-webkit-details-marker]:hidden">
              <summary className="cursor-pointer list-none font-display text-lg font-semibold text-ink">{f.q}</summary>
              <p className="mt-3 text-base leading-relaxed text-muted-foreground">{f.a}</p>
            </details>
          ))}
        </div>
      </section>

      <section className="hso-glass-panel mt-16 rounded-3xl p-6 sm:p-10">
        <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground">Other states</p>
        <div className="mt-4 flex flex-wrap gap-2">
          {others.map((h) => (
            <Link key={h.slug} to={h.path} className="rounded-full border border-border bg-background px-4 py-2 text-sm hover:border-coral hover:text-coral">
              {h.name}
            </Link>
          ))}
          <Link to="/nyc-programs-for-high-school-students" className="rounded-full border border-border bg-background px-4 py-2 text-sm hover:border-coral hover:text-coral">
            New York City
          </Link>
        </div>
      </section>
    </>
  );
}
