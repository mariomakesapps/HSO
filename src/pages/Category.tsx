import { Link, useParams } from "react-router-dom";
import NotFound from "@/pages/NotFound";
import { CATEGORY_META, CategorySlug } from "@/lib/categories";
import { useAtmosphere, type AtmosphereTheme } from "@/lib/atmosphere";
import { CATEGORY_GUIDES, subHubPath, subHubsFor } from "@/lib/subHubs";
import { readHubTop } from "@/lib/embeddedPageData";
import { deferredModule } from "@/hooks/useDeferredModule";

/*
 * A category page in two steps, like listing pages (see useDeferredModule): the
 * heading, intro and "About" panel draw first, from CATEGORY_META and the
 * at-a-glance text embedded in the page's HTML; CategoryBody.tsx then loads with
 * the catalogue for the metadata tags, the sortable list, FAQ and footer.
 */
const useBody = deferredModule(() => import("./CategoryBody"));

const Category = () => {
  const { slug } = useParams<{ slug: CategorySlug }>();
  const meta = slug ? CATEGORY_META[slug] : undefined;

  // Every hook runs before the redirect. Bailing out first would change the
  // number of hooks between renders the moment a slug went from valid to
  // invalid, which React treats as an error.
  useAtmosphere((meta ? slug : "default") as AtmosphereTheme);
  const top = readHubTop(`/categories/${slug}`);
  const body = useBody(!!top);

  // An unknown category is not a page: show the noindexed not-found page rather
  // than redirecting to the homepage, which Google reads as a soft 404.
  if (!slug || !meta) return <NotFound />;

  // The embedded text matches the prerendered HTML; without it (an in-app link)
  // the page waits for the body module, as it used to wait for its chunk.
  const glance = top?.glance ?? body?.categoryGlance(slug);
  if (!glance) return <div aria-hidden="true" className="min-h-[70vh]" />;

  const subHubs = subHubsFor(slug);
  const guides = CATEGORY_GUIDES[slug] ?? [];

  return (
    <div className="min-h-screen">
      <main className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16">
        <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground">Category</p>
        <h1 className="mt-2 font-display text-4xl font-semibold tracking-tight sm:text-6xl">{meta.h1}</h1>
        <p className="mt-4 max-w-2xl text-lg text-muted-foreground">{meta.intro}</p>

        <section className="hso-glass-panel mt-10 rounded-3xl p-6 sm:p-8">
          <h2 className="font-display text-2xl font-semibold text-ink sm:text-3xl">About {meta.h1.toLowerCase()}</h2>
          <div className="mt-4 space-y-4 text-base leading-relaxed text-muted-foreground">
            {meta.guide.map((p, i) => <p key={i}>{p}</p>)}
            {glance.map((p, i) => (
              <p key={`g${i}`}>{p}</p>
            ))}
          </div>
          {(subHubs.length > 0 || guides.length > 0) && (
            <div className="mt-6">
              <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground">Browse by subject</p>
              <div className="mt-3 flex flex-wrap gap-2">
                {subHubs.map((h) => (
                  <Link key={h.slug} to={subHubPath(h)} className="rounded-full border border-border bg-background px-4 py-2 text-sm hover:border-coral hover:text-coral">
                    {h.h1.replace(/ for high school students$/i, "").replace(/^./, (c) => c.toUpperCase())}
                  </Link>
                ))}
                {guides.map((g) => (
                  <Link key={g.href} to={g.href} className="rounded-full border border-coral/40 bg-background px-4 py-2 text-sm font-semibold text-ink hover:border-coral hover:text-coral">
                    {g.label}
                  </Link>
                ))}
              </div>
            </div>
          )}
        </section>

        {body ? <body.CategoryList slug={slug} /> : <div aria-hidden="true" className="min-h-screen" />}
      </main>
      {body && <body.SiteFooter />}
    </div>
  );
};
export default Category;
