import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { SEO } from "@/components/SEO";
import { SiteFooter } from "@/components/SiteFooter";
import NotFound from "@/pages/NotFound";
import { opportunityPath, programFamilyMembers, programFamilyMeta, programFamilyNational } from "@/lib/pageMeta";
import { PROGRAMS_PATH, programFamilyBySlug, programFamilyPath } from "@/lib/programFamilies";
import { familyRow, familySummariesUrl, type FamilySummaries } from "@/lib/programFamilyRows";
import { readPageData } from "@/lib/embeddedPageData";
import { todayIso } from "@/lib/listingSeo";
import { useAtmosphere } from "@/lib/atmosphere";

/** /programs/<slug>: every state program of one national program, with what each state's own page says. */
const ProgramFamily = () => {
  useAtmosphere("default");
  const { slug } = useParams();
  const family = programFamilyBySlug(slug);
  const path = family ? programFamilyPath(family) : "";
  const [summaries, setSummaries] = useState<Record<string, string>>(
    () => (path ? readPageData<FamilySummaries>(path)?.summaries : undefined) ?? {},
  );

  useEffect(() => {
    if (!family || readPageData<FamilySummaries>(path)) return;
    let active = true;
    fetch(familySummariesUrl(family.slug))
      .then((r) => (r.ok ? r.json() : null))
      .then((d: FamilySummaries | null) => {
        if (active && d?.summaries) setSummaries(d.summaries);
      })
      .catch(() => undefined);
    return () => {
      active = false;
    };
  }, [family, path]);

  if (!family) return <NotFound />;
  const today = todayIso();
  const members = programFamilyMembers(family);
  const national = programFamilyNational(family);

  return (
    <div className="min-h-screen text-foreground">
      <SEO {...programFamilyMeta(family)} />
      <main className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16">
        <nav aria-label="Breadcrumb" className="text-sm text-muted-foreground">
          <ol className="flex flex-wrap items-center gap-1.5">
            <li><Link to="/" className="font-semibold hover:text-coral">Home</Link></li>
            <li aria-hidden="true">/</li>
            <li><Link to={PROGRAMS_PATH} className="font-semibold hover:text-coral">State programs</Link></li>
            <li aria-hidden="true">/</li>
            <li aria-current="page">{family.name}</li>
          </ol>
        </nav>
        <h1 className="mt-4 font-display text-4xl font-semibold tracking-tight sm:text-6xl">{family.h1}</h1>
        <p className="mt-4 max-w-3xl text-lg leading-relaxed text-muted-foreground">
          These programs are run separately by {family.runBy}, so dates, places and costs differ from one to the
          next. HSO lists {members.length} of them. Where a state program has posted its own details, the summary below is
          taken from its official page; each name links to the full listing.
          {national && (
            <>
              {" "}For the program as a whole, see{" "}
              <Link to={opportunityPath(national.id)} className="text-coral hover:underline">{national.title}</Link>.
            </>
          )}
        </p>

        <section className="hso-glass-panel mt-10 rounded-3xl p-6 sm:p-10">
          <h2 className="font-display text-2xl font-semibold text-ink sm:text-3xl">State programs</h2>
          <ul className="mt-6 divide-y divide-border">
            {members.map((o) => {
              const row = familyRow(o, today);
              const summary = summaries[o.id];
              return (
                <li key={o.id} className="py-4">
                  <h3 className="font-display text-lg font-semibold text-ink">
                    <Link to={opportunityPath(o.id)} className="hover:text-coral">{row.title}</Link>
                  </h3>
                  <p className="mt-1 text-sm text-muted-foreground">{row.facts}</p>
                  {summary && <p className="mt-2 text-base leading-relaxed text-foreground/90">{summary}</p>}
                </li>
              );
            })}
          </ul>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
};

export default ProgramFamily;
