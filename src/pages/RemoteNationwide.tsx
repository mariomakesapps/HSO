import { useAtmosphere } from "@/lib/atmosphere";
import { REMOTE_META } from "@/lib/hubCopy";
import { deferredModule } from "@/hooks/useDeferredModule";

/*
 * Drawn in two steps like listing and hub pages (see useDeferredModule): the
 * heading and intro first, from fixed copy; RemoteNationwideBody.tsx then loads with the
 * catalogue for the rest of the page, the metadata tags and the footer.
 */
const useBody = deferredModule(() => import("./RemoteNationwideBody"));

const RemoteNationwide = () => {
  useAtmosphere("remote");
  // The top is fixed copy, so the rest can always wait for its paint.
  const body = useBody(true);

  return (
    <div className="min-h-screen">
      <main className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16">
        <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground">Anywhere in the U.S.</p>
        <h1 className="mt-2 font-display text-4xl font-semibold tracking-tight sm:text-6xl">{REMOTE_META.h1}</h1>
        <p className="mt-4 max-w-2xl text-lg text-muted-foreground">{REMOTE_META.intro}</p>

        <section className="hso-glass-panel mt-10 rounded-3xl p-6 sm:p-8">
          <h2 className="font-display text-2xl font-semibold text-ink sm:text-3xl">
            Why remote and nationwide programs matter
          </h2>
          <div className="mt-4 space-y-4 text-base leading-relaxed text-muted-foreground">
            {REMOTE_META.guide.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
          </div>
        </section>

        {body ? <body.RemoteNationwideRest /> : <div aria-hidden="true" className="min-h-screen" />}
      </main>
      {body && <body.SiteFooter />}
    </div>
  );
};

export default RemoteNationwide;
