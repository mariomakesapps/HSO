import { useAtmosphere } from "@/lib/atmosphere";
import { deferredModule } from "@/hooks/useDeferredModule";

/*
 * The collections index in two steps, like listing and hub pages (see
 * useDeferredModule): the header draws first (fixed copy); CollectionsBody.tsx
 * then loads with the catalogue for the filters, cards, metadata tags and footer.
 */
const useBody = deferredModule(() => import("./CollectionsBody"));

export default function Collections() {
  useAtmosphere("collections");
  // The header is fixed copy, so the rest can always wait for its paint.
  const body = useBody(true);

  return (
    <div className="min-h-screen text-foreground">
      <main className="mx-auto w-full max-w-[1240px] px-4 pb-24 pt-8 md:px-6 md:pt-12">
        <section className="hso-glass-panel hso-surface-grid relative overflow-hidden rounded-[2rem] p-6 sm:p-10">
          <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(118deg,hsl(var(--coral)/0.10),transparent_38%),linear-gradient(248deg,hsl(var(--sage)/0.10),transparent_42%)]" />
          <div className="relative">
            <p className="text-xs font-bold uppercase tracking-[0.24em] text-sage">HSO Editors</p>
            <h1 className="mt-2 max-w-3xl font-display text-4xl font-semibold tracking-tight text-ink sm:text-6xl">
              Curated Collections
            </h1>
            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted-foreground sm:text-base">
              Focused opportunity lists for different majors, careers, and goals.
            </p>
          </div>
        </section>

        {body ? <body.CollectionsRest /> : <div aria-hidden="true" className="min-h-screen" />}
      </main>
      {body && <body.SiteFooter />}
    </div>
  );
}
