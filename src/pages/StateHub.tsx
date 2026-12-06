import { Link, useParams } from "react-router-dom";
import { useAtmosphere } from "@/lib/atmosphere";
import { readHubTop } from "@/lib/embeddedPageData";
import { deferredModule } from "@/hooks/useDeferredModule";
import NotFound from "@/pages/NotFound";

/*
 * A state page such as /states/california (see lib/states.ts), in two steps
 * like listing pages (see useDeferredModule): breadcrumb, heading, intro and the
 * at-a-glance panel draw first from the state's name and text embedded in the
 * page's HTML; StateHubBody.tsx then loads with the catalogue for the metadata
 * tags, the list of programs, FAQ, other states and the footer. The list of
 * states itself comes from the catalogue, so an in-app link waits for the body.
 */
const useBody = deferredModule(() => import("./StateHubBody"));

const StateHub = () => {
  const { state } = useParams<{ state: string }>();
  useAtmosphere("default");
  const top = readHubTop(`/states/${state}`);
  const body = useBody(!!top);

  const hub = body?.findStateHub(state);
  if (body && !hub) return <NotFound />;
  const name = top?.name ?? hub?.name;
  const glance = top?.glance ?? (hub && body?.stateGlance(hub));
  if (!name || !glance) return <div aria-hidden="true" className="min-h-[70vh]" />;

  return (
    <div className="min-h-screen text-foreground">
      <main className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16">
        <nav aria-label="Breadcrumb" className="text-sm text-muted-foreground">
          <ol className="flex flex-wrap items-center gap-1.5">
            <li><Link to="/" className="font-semibold hover:text-coral">Home</Link></li>
            <li aria-hidden="true">/</li>
            <li aria-current="page">{name}</li>
          </ol>
        </nav>
        <h1 className="mt-4 font-display text-4xl font-semibold tracking-tight sm:text-6xl">
          Programs for high school students in {name}
        </h1>
        <p className="mt-4 max-w-3xl text-lg leading-relaxed text-muted-foreground">
          Internships, summer programs, research, competitions and scholarships that take place in {name}, from
          universities, hospitals, museums, state agencies and other organizations. Online and nationwide programs open to{" "}
          {name} students are on the <Link to="/remote" className="text-coral hover:underline">remote and nationwide page</Link>.
        </p>

        <section className="hso-glass-panel mt-10 rounded-3xl p-6 sm:p-8">
          <h2 className="font-display text-2xl font-semibold text-ink sm:text-3xl">At a glance</h2>
          <div className="mt-4 space-y-4 text-base leading-relaxed text-muted-foreground">
            {glance.map((p, i) => <p key={i}>{p}</p>)}
          </div>
        </section>

        {body && hub ? <body.StateList hub={hub} /> : <div aria-hidden="true" className="min-h-screen" />}
      </main>
      {body && <body.SiteFooter />}
    </div>
  );
};

export default StateHub;
