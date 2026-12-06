import { Link, useParams } from "react-router-dom";
import { useAtmosphere } from "@/lib/atmosphere";
import { findGuide, guideYear, type GuideTop } from "@/lib/guides";
import { longDate } from "@/lib/listingFacts";
import { todayIso } from "@/lib/listingSeo";
import { readPageData } from "@/lib/embeddedPageData";
import { deferredModule } from "@/hooks/useDeferredModule";
import NotFound from "@/pages/NotFound";

/*
 * A data-driven guide such as /guides/top-medical-internships (see lib/guides.ts),
 * in two steps like listing and hub pages (see useDeferredModule):
 * breadcrumb, heading and intro draw first from the guide's copy (guides.ts) and
 * the "Updated" date embedded in the page's HTML; GuideBody.tsx then loads with
 * the catalogue for the table, write-ups, metadata tags and footer.
 */
const useBody = deferredModule(() => import("./GuideBody"));

const Guide = () => {
  const { slug } = useParams<{ slug: string }>();
  const guide = findGuide(slug);
  useAtmosphere("default");
  const top = guide ? readPageData<GuideTop>(guide.path) : undefined;
  const body = useBody(!!top);
  if (!guide) return <NotFound />;
  // Reached by an in-app link there is no embedded date: wait for the body.
  if (!top && !body) return <div aria-hidden="true" className="min-h-[70vh]" />;

  const today = todayIso();
  const updated = top ? top.updated : body?.guideUpdated(guide);

  return (
    <div className="min-h-screen">
      <main className="mx-auto max-w-5xl px-4 py-12 sm:px-6 sm:py-16">
        <nav aria-label="Breadcrumb" className="text-sm text-muted-foreground">
          <ol className="flex flex-wrap items-center gap-1.5">
            <li><Link to="/" className="font-semibold hover:text-coral">Home</Link></li>
            <li aria-hidden="true">/</li>
            <li aria-current="page">{guide.label}</li>
          </ol>
        </nav>
        <h1 className="mt-4 font-display text-4xl font-semibold tracking-tight sm:text-5xl">
          {guide.h1} ({guideYear(today)})
        </h1>
        {updated && <p className="mt-3 text-sm text-muted-foreground">Updated {longDate(updated)}</p>}
        <div className="mt-6 max-w-3xl space-y-3 text-lg leading-relaxed text-muted-foreground">
          {guide.intro.map((p, i) => <p key={i}>{p}</p>)}
        </div>

        {body ? <body.GuideRest guide={guide} /> : <div aria-hidden="true" className="min-h-screen" />}
      </main>
      {body && <body.SiteFooter />}
    </div>
  );
};

export default Guide;
