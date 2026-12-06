import { Link, useNavigate, useParams } from "react-router-dom";
import { ExternalLink, Bookmark, BookmarkCheck, ArrowLeft } from "lucide-react";
import { startTransition, useEffect, useState } from "react";
import { SiteFooter } from "@/components/SiteFooter";
import { getDeadlineStatus, STATUS_STYLES } from "@/lib/deadline";
import { Button } from "@/components/ui/button";
import { categoryCrumbName, slugForCategory } from "@/lib/categories";
import { useAtmosphere, themeForCategory } from "@/lib/atmosphere";
import { store, useStore } from "@/store/collections";
import { toast } from "sonner";
import { authRedirectHref, useAuthSession } from "@/hooks/useAuthSession";
import { readEmbeddedListing, type HeroListing } from "@/lib/embeddedListing";

/*
 * A listing page in two steps, so the catalogue chunk (about 400 KB) does not
 * hold up the first paint on a phone:
 *
 * 1. The top panel (title, organisation, description, key stats, buttons) draws
 *    from the listing's own record, which the prerender embeds in the page's
 *    HTML (src/lib/embeddedListing.ts). It needs only the main bundle.
 * 2. Right after that paints, OpportunityDetailBody.tsx loads with the catalogue
 *    and renders the metadata tags, every section below the panel, similar
 *    programs and the footer. The panel is the same component in both steps and
 *    nothing is drawn above it later, so it does not move.
 *
 * Reached by an in-app link there is no embedded record; the page then waits
 * for the body module, as it used to wait for the whole page chunk.
 */
type BodyModule = typeof import("./OpportunityDetailBody");
let bodyModule: BodyModule | undefined;
let bodyLoading: Promise<BodyModule> | undefined;
const loadBody = () => (bodyLoading ??= import("./OpportunityDetailBody").then((m) => (bodyModule = m)));

/**
 * Run `fn` once the panel just committed has reached the screen: when the
 * browser reports the next largest-contentful-paint entry (the panel's
 * description or title), or after a short timer where LCP is not reported
 * (Safari) or nothing new is larger. requestAnimationFrame alone fires before
 * the frame is shown, which would start the catalogue download ahead of the
 * paint it should follow.
 */
function afterNextLargestPaint(fn: () => void): () => void {
  let done = false;
  let observer: PerformanceObserver | undefined;
  const timers: ReturnType<typeof setTimeout>[] = [];
  const run = () => {
    if (done) return;
    done = true;
    observer?.disconnect();
    timers.forEach(clearTimeout);
    fn();
  };
  if (typeof PerformanceObserver !== "undefined" && PerformanceObserver.supportedEntryTypes?.includes("largest-contentful-paint")) {
    // A short margin: Chrome can deliver the entry a few milliseconds before
    // the paint time it reports.
    observer = new PerformanceObserver(() => timers.push(setTimeout(run, 100)));
    observer.observe({ type: "largest-contentful-paint" });
    timers.push(setTimeout(run, 1500));
  } else {
    timers.push(setTimeout(run, 100));
  }
  return () => {
    done = true;
    observer?.disconnect();
    timers.forEach(clearTimeout);
  };
}

const OpportunityDetail = () => {
  const { id = "" } = useParams();
  const [body, setBody] = useState<BodyModule | undefined>(bodyModule);
  const embedded = body ? undefined : readEmbeddedListing(id);
  const hasEmbedded = !!embedded;
  const opp: HeroListing | undefined = body ? body.findListing(id) : embedded;

  // The backdrop takes the colour of this programme's category.
  useAtmosphere(opp ? themeForCategory(opp.category) : "default");

  useEffect(() => {
    if (body) return;
    let active = true;
    // A transition, so React renders the lower page in short slices instead of
    // one long task that would block input.
    const start = () => void loadBody().then((m) => active && startTransition(() => setBody(m)));
    if (!hasEmbedded) {
      start();
      return () => {
        active = false;
      };
    }
    // Let the top panel paint first, then fetch the rest.
    const cancel = afterNextLargestPaint(start);
    return () => {
      active = false;
      cancel();
    };
  }, [body, hasEmbedded]);

  if (body && !opp) return <body.ListingNotFound id={id} />;
  // Same reserved height as the route fallback in App.tsx.
  if (!opp) return <div aria-hidden="true" className="min-h-[70vh]" />;

  const full = body?.findListing(id);
  return (
    <div className="min-h-screen text-foreground">
      <main className="mx-auto w-full max-w-[1100px] overflow-hidden px-3 py-10 sm:px-6 sm:py-14">
        <ListingHero opp={opp} />
        {body && full ? <body.ListingSections opp={full} /> : <div aria-hidden="true" className="min-h-screen" />}
      </main>
      {body && <SiteFooter />}
    </div>
  );
};

function ListingHero({ opp }: { opp: HeroListing }) {
  const navigate = useNavigate();
  const dl = getDeadlineStatus(opp.deadline, opp.opensAt);
  const s = useStore();
  const fav = s.favorites.includes(opp.id);
  const { user } = useAuthSession();
  const crumbSlug = slugForCategory(opp.category);

  return (
    <section className="hso-detail-shell hso-glass-panel hso-surface-grid relative mx-auto max-w-full overflow-hidden rounded-[1.75rem] p-5 sm:rounded-[2rem] sm:p-8">
      <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(135deg,hsl(var(--coral)/0.08),transparent_34%,hsl(var(--sage)/0.08))]" />
      <div className="pointer-events-none absolute inset-y-0 right-0 w-1/3 bg-[repeating-linear-gradient(90deg,hsl(var(--ink)/0.04)_0_1px,transparent_1px_18px)]" />
      <div className="relative">
        <div className="mb-6 flex flex-wrap items-center gap-x-5 gap-y-2">
          <button onClick={() => navigate(-1)} className="inline-flex items-center gap-1 text-sm font-semibold text-muted-foreground transition-colors hover:text-coral">
            <ArrowLeft className="h-4 w-4" /> Back
          </button>
          <nav aria-label="Breadcrumb" className="min-w-0 text-sm text-muted-foreground">
            <ol className="flex flex-wrap items-center gap-1.5">
              <li><Link to="/" className="font-semibold hover:text-coral">Home</Link></li>
              {crumbSlug && (
                <>
                  <li aria-hidden="true">/</li>
                  <li>
                    <Link to={`/categories/${crumbSlug}`} className="font-semibold hover:text-coral">
                      {categoryCrumbName(crumbSlug)}
                    </Link>
                  </li>
                </>
              )}
              <li aria-hidden="true">/</li>
              <li aria-current="page" className="max-w-[16rem] truncate">{opp.title}</li>
            </ol>
          </nav>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <span className="rounded-full border border-white/65 bg-card/74 px-3 py-1 text-xs font-bold uppercase tracking-wide shadow-[inset_0_1px_0_hsl(0_0%_100%/0.72)]">{opp.category}</span>
          <span className={`rounded-full px-3 py-1 text-xs font-bold uppercase tracking-wider ${STATUS_STYLES[dl.status]}`}>{dl.label}</span>
        </div>
        <p className="mt-5 text-xs font-bold uppercase tracking-[0.2em] text-muted-foreground">{opp.org}</p>
        <h1 className="mt-2 max-w-4xl break-words font-display text-4xl font-semibold tracking-tight text-ink sm:text-6xl">{opp.title}</h1>
        <p className="mt-4 max-w-3xl break-words text-base leading-relaxed text-muted-foreground sm:text-lg">{opp.blurb}</p>

        <div className="mt-8 grid min-w-0 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <Stat label="Location" value={opp.location} />
          <Stat label="Format" value={opp.format} />
          <Stat label="Cost" value={opp.cost} />
          <Stat label="Grades" value={opp.grades.length > 1 ? `${opp.grades[0]}-${opp.grades[opp.grades.length-1]}` : `${opp.grades[0]}`} />
        </div>

        <div className="mt-6 flex flex-wrap gap-2">
          {opp.fields.map((f) => (
            <span key={f} className="rounded-full border border-white/65 bg-cream/64 px-3 py-1 text-xs font-semibold text-ink shadow-[inset_0_1px_0_hsl(0_0%_100%/0.72)]">{f}</span>
          ))}
        </div>

        <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
          <a href={opp.url} target="_blank" rel="noopener noreferrer" className="inline-flex w-full max-w-full items-center justify-center gap-2 rounded-full bg-ink px-5 py-3 text-sm font-bold text-cream shadow-[0_18px_36px_-26px_hsl(var(--ink)/0.7)] transition-transform hover:-translate-y-0.5 hover:bg-coral hover:text-coral-foreground active:scale-[0.98] sm:w-auto sm:justify-start">
            Visit official program <ExternalLink className="h-4 w-4" />
          </a>
          <Button variant="outline" className="w-full rounded-full border-white/65 bg-card/72 font-bold shadow-[inset_0_1px_0_hsl(0_0%_100%/0.72)] transition-transform hover:-translate-y-0.5 active:scale-[0.98] sm:w-auto" onClick={async () => {
            if (!user) {
              toast.message("Sign-in required", {
                description: "Create a free account to save opportunities to your shelf.",
                action: {
                  label: "Sign in to save",
                  onClick: () => navigate(authRedirectHref(`/opportunities/${opp.id}`)),
                },
              });
              return;
            }
            const wasFav = fav;
            try {
              await store.toggleFavorite(opp.id);
              toast.success(wasFav ? "Removed from favorites" : "Saved to My Shelf");
            } catch (error: any) {
              toast.error(error?.message ?? "Could not save opportunity");
            }
          }}>
            {fav ? <BookmarkCheck className="mr-2 h-4 w-4 text-coral" /> : <Bookmark className="mr-2 h-4 w-4" />}
            {fav ? "Saved" : "Save"}
          </Button>
        </div>
      </div>
    </section>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div className="hso-elevated-surface rounded-2xl p-4">
      <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground">{label}</p>
      <p className="mt-1 font-display text-lg font-semibold text-ink">{value}</p>
    </div>
  );
}

export default OpportunityDetail;
