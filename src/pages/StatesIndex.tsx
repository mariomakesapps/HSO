import { Link } from "react-router-dom";
import { SEO } from "@/components/SEO";
import { SiteFooter } from "@/components/SiteFooter";
import { stateMembers, statesIndexMeta } from "@/lib/pageMeta";
import { stateHubs } from "@/lib/states";
import { useAtmosphere } from "@/lib/atmosphere";

/** /states: every state page, with how many programs each lists. */
const StatesIndex = () => {
  useAtmosphere("default");
  const hubs = stateHubs();

  return (
    <div className="min-h-screen text-foreground">
      <SEO {...statesIndexMeta()} />
      <main className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16">
        <nav aria-label="Breadcrumb" className="text-sm text-muted-foreground">
          <ol className="flex flex-wrap items-center gap-1.5">
            <li><Link to="/" className="font-semibold hover:text-coral">Home</Link></li>
            <li aria-hidden="true">/</li>
            <li aria-current="page">Programs by state</li>
          </ol>
        </nav>
        <h1 className="mt-4 font-display text-4xl font-semibold tracking-tight sm:text-6xl">
          Programs for high school students by state
        </h1>
        <p className="mt-4 max-w-3xl text-lg leading-relaxed text-muted-foreground">
          Internships, summer programs, research, competitions and scholarships that take place in each state. Online
          and nationwide programs open to students anywhere are on the{" "}
          <Link to="/remote" className="text-coral hover:underline">remote and nationwide page</Link>, and New York City
          has <Link to="/nyc-programs-for-high-school-students" className="text-coral hover:underline">a page of its own</Link>.
          Programs such as Boys State, Science Bowl and Poetry Out Loud that run in every state are compared on the{" "}
          <Link to="/programs" className="text-coral hover:underline">national programs by state</Link> pages.
        </p>

        <section className="hso-glass-panel mt-10 rounded-3xl p-6 sm:p-10">
          <h2 className="font-display text-2xl font-semibold text-ink sm:text-3xl">States</h2>
          <ul className="mt-5 grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
            {hubs.map((h) => (
              <li key={h.slug}>
                <Link
                  to={h.path}
                  className="flex items-center justify-between rounded-full border border-border bg-background px-4 py-2 text-sm hover:border-coral hover:text-coral"
                >
                  <span>{h.name}</span>
                  <span className="text-muted-foreground">{stateMembers(h).length} programs</span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
};

export default StatesIndex;
