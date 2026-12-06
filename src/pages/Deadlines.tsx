import { useAtmosphere } from "@/lib/atmosphere";
import { DEADLINES_META } from "@/lib/hubCopy";
import { deferredModule } from "@/hooks/useDeferredModule";

/*
 * Drawn in two steps like listing and hub pages (see useDeferredModule): the
 * heading and intro first, from fixed copy; DeadlinesBody.tsx then loads with the
 * catalogue for the rest of the page, the metadata tags and the footer.
 */
const useBody = deferredModule(() => import("./DeadlinesBody"));

const Deadlines = () => {
  useAtmosphere("remote");
  // The top is fixed copy, so the rest can always wait for its paint.
  const body = useBody(true);

  return (
    <div className="min-h-screen">
      <main className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16">
        <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground">Deadline tracker</p>
        <h1 className="mt-2 font-display text-4xl font-semibold tracking-tight sm:text-6xl">
          {DEADLINES_META.h1}
        </h1>
        <p className="mt-4 max-w-2xl text-lg text-muted-foreground">{DEADLINES_META.intro}</p>

        {body ? <body.DeadlinesRest /> : <div aria-hidden="true" className="min-h-screen" />}
      </main>
      {body && <body.SiteFooter />}
    </div>
  );
};

export default Deadlines;
