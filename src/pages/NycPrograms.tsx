import { useAtmosphere } from "@/lib/atmosphere";
import { NYC_META } from "@/lib/hubCopy";
import { deferredModule } from "@/hooks/useDeferredModule";

/*
 * Drawn in two steps like listing and hub pages (see useDeferredModule): the
 * heading and intro first, from fixed copy; NycProgramsBody.tsx then loads with the
 * catalogue for the rest of the page, the metadata tags and the footer.
 */
const useBody = deferredModule(() => import("./NycProgramsBody"));

const NycPrograms = () => {
  useAtmosphere("default");
  // The top is fixed copy, so the rest can always wait for its paint.
  const body = useBody(true);

  return (
    <div className="min-h-screen text-foreground">
      <main className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16">
        <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground">New York City</p>
        <h1 className="mt-2 font-display text-4xl font-semibold tracking-tight sm:text-6xl">
          {NYC_META.h1}
        </h1>
        <p className="mt-4 max-w-3xl text-lg leading-relaxed text-muted-foreground">
          {NYC_META.intro}
        </p>

        {body ? <body.NycProgramsRest /> : <div aria-hidden="true" className="min-h-screen" />}
      </main>
      {body && <body.SiteFooter />}
    </div>
  );
};

export default NycPrograms;
