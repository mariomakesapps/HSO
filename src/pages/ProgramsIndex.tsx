import { Link } from "react-router-dom";
import { SEO } from "@/components/SEO";
import { SiteFooter } from "@/components/SiteFooter";
import { programFamilyMembers, programsIndexMeta } from "@/lib/pageMeta";
import { PROGRAM_FAMILIES, programFamilyPath } from "@/lib/programFamilies";
import { useAtmosphere } from "@/lib/atmosphere";

/** /programs: national programs that run as separate state programs. */
const ProgramsIndex = () => {
  useAtmosphere("default");
  return (
    <div className="min-h-screen text-foreground">
      <SEO {...programsIndexMeta()} />
      <main className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16">
        <nav aria-label="Breadcrumb" className="text-sm text-muted-foreground">
          <ol className="flex flex-wrap items-center gap-1.5">
            <li><Link to="/" className="font-semibold hover:text-coral">Home</Link></li>
            <li aria-hidden="true">/</li>
            <li aria-current="page">State programs</li>
          </ol>
        </nav>
        <h1 className="mt-4 font-display text-4xl font-semibold tracking-tight sm:text-6xl">
          National programs run state by state
        </h1>
        <p className="mt-4 max-w-3xl text-lg leading-relaxed text-muted-foreground">
          Some of the best-known programs for high school students are run separately in each state, each with its own
          dates, host and application. Each page below lists every state program HSO has for one of them.
        </p>
        <section className="hso-glass-panel mt-10 rounded-3xl p-6 sm:p-10">
          <h2 className="font-display text-2xl font-semibold text-ink sm:text-3xl">Programs</h2>
          <ul className="mt-5 grid gap-4 sm:grid-cols-2">
            {PROGRAM_FAMILIES.map((f) => (
              <li key={f.slug} className="rounded-2xl border border-border bg-background p-4">
                <Link to={programFamilyPath(f)} className="font-display text-lg font-semibold text-ink hover:text-coral">
                  {f.h1}
                </Link>
                <p className="mt-1 text-sm text-muted-foreground">
                  Run separately by {f.runBy}. HSO lists {programFamilyMembers(f).length} of them, with dates, costs and
                  official links.
                </p>
              </li>
            ))}
          </ul>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
};

export default ProgramsIndex;
