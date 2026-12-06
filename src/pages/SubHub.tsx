import { Link, Navigate, useParams } from "react-router-dom";
import { CATEGORY_META } from "@/lib/categories";
import { RETIRED_SUB_HUBS, findSubHub, subHubPath } from "@/lib/subHubs";
import { useAtmosphere, type AtmosphereTheme } from "@/lib/atmosphere";
import { readHubTop } from "@/lib/embeddedPageData";
import { deferredModule } from "@/hooks/useDeferredModule";
import NotFound from "@/pages/NotFound";

/*
 * A subject page (/categories/:slug/:sub) in two steps, like listing pages (see
 * useDeferredModule): breadcrumb, heading, intro and the at-a-glance panel draw
 * first, from subHubs.ts and the text embedded in the page's HTML; SubHubBody.tsx
 * then loads with the catalogue for the metadata tags, the list, FAQ and footer.
 */
const useBody = deferredModule(() => import("./SubHubBody"));

const SubHub = () => {
  const { slug, sub } = useParams<{ slug: string; sub: string }>();
  const hub = findSubHub(slug, sub);

  useAtmosphere((hub ? hub.parent : "default") as AtmosphereTheme);
  const top = hub ? readHubTop(subHubPath(hub)) : undefined;
  const body = useBody(!!top);

  if (!hub) {
    const moved = RETIRED_SUB_HUBS[`/categories/${slug}/${sub}`];
    return moved ? <Navigate to={moved} replace /> : <NotFound />;
  }

  const parent = CATEGORY_META[hub.parent];
  const glance = top?.glance ?? body?.subHubGlance(hub);
  if (!glance) return <div aria-hidden="true" className="min-h-[70vh]" />;

  return (
    <div className="min-h-screen">
      <main className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16">
        <nav aria-label="Breadcrumb" className="text-sm text-muted-foreground">
          <ol className="flex flex-wrap items-center gap-1.5">
            <li><Link to="/" className="font-semibold hover:text-coral">Home</Link></li>
            <li aria-hidden="true">/</li>
            <li><Link to={`/categories/${hub.parent}`} className="font-semibold hover:text-coral">{parent.h1.replace(/ for high school students$/i, "").replace(/^./, (c) => c.toUpperCase())}</Link></li>
            <li aria-hidden="true">/</li>
            <li aria-current="page">{hub.h1.replace(/ for high school students$/i, "")}</li>
          </ol>
        </nav>
        <h1 className="mt-4 font-display text-4xl font-semibold tracking-tight sm:text-6xl">
          {hub.h1.replace(/^./, (c) => c.toUpperCase())}
        </h1>
        <div className="mt-4 max-w-3xl space-y-3 text-lg text-muted-foreground">
          {hub.intro.map((p, i) => <p key={i}>{p}</p>)}
        </div>

        <section className="hso-glass-panel mt-10 rounded-3xl p-6 sm:p-8">
          <h2 className="font-display text-2xl font-semibold text-ink sm:text-3xl">At a glance</h2>
          <div className="mt-4 space-y-4 text-base leading-relaxed text-muted-foreground">
            {glance.map((p, i) => <p key={i}>{p}</p>)}
          </div>
          {hub.guide && (
            <Link to={hub.guide.href} className="mt-5 inline-flex rounded-full bg-ink px-5 py-2.5 text-sm font-bold text-cream transition-transform hover:-translate-y-0.5 hover:bg-coral">
              {hub.guide.label}
            </Link>
          )}
        </section>

        {body ? <body.SubHubList hub={hub} /> : <div aria-hidden="true" className="min-h-screen" />}
      </main>
      {body && <body.SiteFooter />}
    </div>
  );
};

export default SubHub;
