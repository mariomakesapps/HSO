import { useMemo } from "react";
import { Link, useParams } from "react-router-dom";
import { SEO } from "@/components/SEO";
import { SiteFooter } from "@/components/SiteFooter";
import { OpportunityCard } from "@/components/OpportunityCard";
import { stateMembers, stateMeta } from "@/lib/pageMeta";
import { findStateHub, stateHubs } from "@/lib/states";
import { glanceParagraphs, hubFaqs, hubStats } from "@/lib/hubStats";
import { useProgressiveList } from "@/hooks/useProgressiveList";
import { useAtmosphere } from "@/lib/atmosphere";
import NotFound from "@/pages/NotFound";

/** A state page such as /states/california (see lib/states.ts). */
const StateHub = () => {
  const { state } = useParams<{ state: string }>();
  const hub = findStateHub(state);
  useAtmosphere("default");
  const members = useMemo(() => (hub ? stateMembers(hub) : []), [hub]);
  const shown = useProgressiveList(members);
  if (!hub) return <NotFound />;

  const label = `programs in ${hub.name}`;
  const stats = hubStats(members);
  const others = stateHubs().filter((h) => h.slug !== hub.slug);

  return (
    <div className="min-h-screen text-foreground">
      <SEO {...stateMeta(hub)} />
      <main className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16">
        <nav aria-label="Breadcrumb" className="text-sm text-muted-foreground">
          <ol className="flex flex-wrap items-center gap-1.5">
            <li><Link to="/" className="font-semibold hover:text-coral">Home</Link></li>
            <li aria-hidden="true">/</li>
            <li aria-current="page">{hub.name}</li>
          </ol>
        </nav>
        <h1 className="mt-4 font-display text-4xl font-semibold tracking-tight sm:text-6xl">
          Programs for high school students in {hub.name}
        </h1>
        <p className="mt-4 max-w-3xl text-lg leading-relaxed text-muted-foreground">
          Internships, summer programs, research, competitions and scholarships that take place in {hub.name}, from
          universities, hospitals, museums, state agencies and other organizations. Online and nationwide programs open to{" "}
          {hub.name} students are on the <Link to="/remote" className="text-coral hover:underline">remote and nationwide page</Link>.
        </p>

        <section className="hso-glass-panel mt-10 rounded-3xl p-6 sm:p-8">
          <h2 className="font-display text-2xl font-semibold text-ink sm:text-3xl">At a glance</h2>
          <div className="mt-4 space-y-4 text-base leading-relaxed text-muted-foreground">
            {glanceParagraphs(label, stats).map((p, i) => <p key={i}>{p}</p>)}
          </div>
        </section>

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
      </main>
      <SiteFooter />
    </div>
  );
};

export default StateHub;
