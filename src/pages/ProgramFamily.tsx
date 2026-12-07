import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import NotFound from "@/pages/NotFound";
import { PROGRAMS_PATH, programFamilyBySlug, programFamilyPath } from "@/lib/programFamilies";
import { familyDataUrl, type FamilyPageData } from "@/lib/programFamilyRows";
import { readPageData } from "@/lib/embeddedPageData";
import { deferredModule } from "@/hooks/useDeferredModule";
import { useAtmosphere } from "@/lib/atmosphere";

/*
 * /programs/<slug>: every state program of one national program, with what each
 * state's own page says. Drawn from rows the prerender ships with the page (its
 * head, or /data/programs/<slug>.json after an in-app link), so it paints without
 * the catalogue; ProgramFamilyBody.tsx then adds the metadata tags and footer.
 */
const useBody = deferredModule(() => import("./ProgramFamilyBody"));

const ProgramFamily = () => {
  useAtmosphere("default");
  const { slug } = useParams();
  const family = programFamilyBySlug(slug);
  const path = family ? programFamilyPath(family) : "";
  const embedded = path ? readPageData<FamilyPageData>(path) : undefined;
  const [fetched, setFetched] = useState<FamilyPageData | undefined>();
  const data = embedded ?? fetched;
  const body = useBody(!!embedded);

  useEffect(() => {
    if (!family || embedded) return;
    let active = true;
    fetch(familyDataUrl(family.slug))
      .then((r) => (r.ok ? r.json() : null))
      .then((d: FamilyPageData | null) => {
        if (active && d?.rows) setFetched(d);
      })
      .catch(() => undefined);
    return () => {
      active = false;
    };
  }, [family, embedded]);

  if (!family) return <NotFound />;
  if (!data) return <div aria-hidden="true" className="min-h-[70vh]" />;

  return (
    <div className="min-h-screen text-foreground">
      {body && <body.FamilySeo family={family} />}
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
          next. HSO lists {data.rows.length} of them. Where a state program has posted its own details, the summary
          below is taken from its official page; each name links to the full listing.
          {data.national && (
            <>
              {" "}For the program as a whole, see{" "}
              <Link to={`/opportunities/${data.national.id}`} className="text-coral hover:underline">{data.national.title}</Link>.
            </>
          )}
        </p>

        <section className="hso-glass-panel mt-10 rounded-3xl p-6 sm:p-10">
          <h2 className="font-display text-2xl font-semibold text-ink sm:text-3xl">State programs</h2>
          <ul className="mt-6 divide-y divide-border">
            {data.rows.map((row) => (
              <li key={row.id} className="py-4">
                <h3 className="font-display text-lg font-semibold text-ink">
                  <Link to={`/opportunities/${row.id}`} className="hover:text-coral">{row.title}</Link>
                </h3>
                <p className="mt-1 text-sm text-muted-foreground">{row.facts}</p>
                {row.summary && <p className="mt-2 text-base leading-relaxed text-foreground/90">{row.summary}</p>}
              </li>
            ))}
          </ul>
        </section>
      </main>
      {body && <body.SiteFooter />}
    </div>
  );
};

export default ProgramFamily;
