import { Link, Navigate, useNavigate } from "react-router-dom";
import { ExternalLink, Bell } from "lucide-react";
import { useEffect, useState } from "react";
import { SiteFooter } from "@/components/SiteFooter";
import { SEO } from "@/components/SEO";
import { allOpportunities, type Opportunity } from "@/data/opportunities";
import { OpportunityCard } from "@/components/OpportunityCard";
import { slugForCategory, CATEGORY_META, CATEGORY_SLUGS } from "@/lib/categories";
import { removedRedirectFor } from "@/data/removedOpportunities";
import { detailFor } from "@/data/opportunityDetails";
import { listingHubLinks, similarListings } from "@/lib/related";
import { opportunityFaqs, opportunityMeta } from "@/lib/pageMeta";
import { howToApply, keyDates, listingGlance, whoCanApply } from "@/lib/listingContent";
import { todayIso } from "@/lib/listingSeo";
import { longDate } from "@/lib/listingFacts";
import { listingLastModified } from "@/data/listingDates";
import { toast } from "sonner";
import { authRedirectHref, useAuthSession } from "@/hooks/useAuthSession";
// Loaded on first use, not with the page: only signed-in visitors need it.
import { getSupabase } from "@/integrations/supabase/lazy";

/**
 * Everything on a listing page that needs the catalogue: the metadata tags,
 * every section below the top panel, similar programs and the not-found page.
 * OpportunityDetail.tsx draws the top panel first (from the record embedded in
 * the page's HTML) and loads this module right after, so the catalogue chunk
 * does not hold up the first paint.
 */

// The footer comes with this module: it only appears once the lower page has loaded.
export { SiteFooter };

const getDb = async () => (await getSupabase()) as any;

export function findListing(id: string): Opportunity | undefined {
  return allOpportunities.find((o) => o.id === id);
}

export function ListingNotFound({ id }: { id: string }) {
  const moved = id ? removedRedirectFor(id) : undefined;
  if (moved) return <Navigate to={moved} replace />;

  return (
    <div className="min-h-screen text-foreground">
      <SEO title="Opportunity not found | HSO" path={`/opportunities/${id ?? ""}`} noindex />
      <main className="mx-auto max-w-2xl px-6 py-20 text-center">
        <div className="hso-glass-panel rounded-[2rem] p-8">
          <h1 className="font-display text-4xl font-semibold text-ink">Opportunity not found</h1>
          <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-muted-foreground">
            This link points to a program that is no longer in the active catalog. These
            categories are the closest place to pick the search back up.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-2">
            {CATEGORY_SLUGS.map((slug) => (
              <Link
                key={slug}
                to={`/categories/${slug}`}
                className="rounded-full border border-ink/15 px-4 py-2 text-sm font-semibold text-ink transition-colors hover:bg-ink hover:text-cream"
              >
                {CATEGORY_META[slug].h1}
              </Link>
            ))}
          </div>
          <Link to="/" className="mt-6 inline-flex rounded-full bg-ink px-5 py-3 text-sm font-bold text-cream transition-transform hover:-translate-y-0.5 hover:bg-coral active:scale-[0.98]">
            Back to discover
          </Link>
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}

export function ListingSections({ opp }: { opp: Opportunity }) {
  const navigate = useNavigate();
  const { user } = useAuthSession();
  const [intervals, setIntervals] = useState<number[]>([]);

  useEffect(() => {
    if (!user || !opp) return;
    let active = true;
    void getDb()
      .then((db) =>
        db
          .from("reminder_preferences")
          .select("intervals")
          .eq("user_id", user.id)
          .eq("opportunity_id", opp.id)
          .maybeSingle(),
      )
      .then(({ data, error }: any) => {
        if (!active) return;
        if (error) {
          toast.error(error.message ?? "Could not load reminder preference");
          return;
        }
        setIntervals(data?.intervals ?? []);
      });
    return () => {
      active = false;
    };
  }, [opp, user]);

  const detail = detailFor(opp.id);
  const today = todayIso();
  const checked = listingLastModified(opp.id);
  // Every section below is built from this listing's own fields (listingContent.ts);
  // the prerendered HTML renders the same functions.
  const glance = listingGlance(opp, today, checked);
  const who = whoCanApply(opp);
  const dates = keyDates(opp, today);
  const steps = howToApply(opp, today);
  const faqs = opportunityFaqs(opp);

  const toggleInterval = async (n: number) => {
    if (!user) { toast.info("Sign in to save reminders"); navigate(authRedirectHref(`/opportunities/${opp.id}`)); return; }
    const next = intervals.includes(n) ? intervals.filter((x) => x !== n) : [...intervals, n].sort((a,b) => b-a);
    setIntervals(next);
    const db = await getDb();
    const { error } = await db
      .from("reminder_preferences")
      .upsert(
        { user_id: user.id, opportunity_id: opp.id, intervals: next },
        { onConflict: "user_id,opportunity_id" },
      );
    if (error) {
      toast.error(error.message ?? "Could not save reminder preference");
      return;
    }
    toast.success("Reminder preference saved");
  };

  return (
    <>
      <ListingSeo opp={opp} />
        {/* At a glance: every fact the catalogue holds for this listing. */}
        <section className="hso-glass-panel mt-6 rounded-2xl p-5 sm:p-6">
          <h2 className="font-display text-2xl font-semibold text-ink">At a glance</h2>
          <dl className="mt-4 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {glance.map((f) => (
              <div key={f.label} className="min-w-0">
                <dt className="text-xs font-bold uppercase tracking-[0.18em] text-muted-foreground">{f.label}</dt>
                <dd className="mt-1.5 break-words text-sm leading-relaxed text-ink">
                  {f.href ? (
                    <a href={f.href} target="_blank" rel="noopener noreferrer" className="underline underline-offset-4 hover:text-coral">
                      {f.value}
                    </a>
                  ) : (
                    f.value
                  )}
                </dd>
              </div>
            ))}
          </dl>
          <p className="mt-5 text-xs text-muted-foreground">
            Always confirm details on{" "}
            <a href={opp.url} target="_blank" rel="noopener noreferrer" className="underline underline-offset-4 hover:text-ink">
              the official page
            </a>
            .
          </p>
        </section>

        {/* Reminders */}
        <section className="hso-elevated-surface hso-surface-grid mt-6 overflow-hidden rounded-2xl p-5">
          <div className="flex items-center gap-2">
            <Bell className="h-4 w-4 text-coral" />
            <p className="font-display text-xl">Deadline reminders</p>
          </div>
          <p className="mt-1 text-sm text-muted-foreground">Choose when you want to be reminded before this deadline. {user ? "" : "Sign in to enable."}</p>
          <div className="mt-3 flex flex-wrap gap-2">
            {[7, 3, 1].map((n) => (
              <button key={n} onClick={() => toggleInterval(n)}
                className={`rounded-full border px-4 py-1.5 text-sm font-semibold transition-[transform,border-color,background-color,color] hover:-translate-y-0.5 active:scale-[0.98] ${intervals.includes(n) ? "border-coral bg-coral/10 text-coral" : "border-white/65 bg-card/72 hover:border-foreground"}`}>
                {n} day{n>1?"s":""} before
              </button>
            ))}
          </div>
        </section>

        <section className="mt-12 max-w-3xl">
          {detail && (
            <>
              <h2 className="font-display text-2xl font-semibold text-ink">About this program</h2>
              {detail.body.map((p, i) => (
                <p key={i} className="mt-3 text-sm leading-relaxed text-muted-foreground">{p}</p>
              ))}
            </>
          )}

          <h2 className={`${detail ? "mt-8" : ""} font-display text-2xl font-semibold text-ink`}>Who can apply</h2>
          {who.map((p, i) => (
            <p key={i} className="mt-3 text-sm leading-relaxed text-muted-foreground">{p}</p>
          ))}

          {dates.length > 0 && (
            <>
              <h2 className="mt-8 font-display text-2xl font-semibold text-ink">Key dates</h2>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{dates.join(" ")}</p>
            </>
          )}

          <h2 className="mt-8 font-display text-2xl font-semibold text-ink">How to apply</h2>
          <ol className="mt-3 list-decimal space-y-2 pl-5 text-sm leading-relaxed text-muted-foreground">
            {steps.map((x, i) => <li key={i}>{x}</li>)}
          </ol>
          <a
            href={opp.url}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-ink underline underline-offset-4 hover:text-coral"
          >
            Go to the official {opp.title} page <ExternalLink className="h-4 w-4" />
          </a>

          {faqs.length > 0 && (
            <>
              <h2 className="mt-8 font-display text-2xl font-semibold text-ink">Frequently asked questions</h2>
              {faqs.map((f, i) => (
                <div key={i} className="mt-5">
                  <h3 className="font-semibold text-ink">{f.q}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{f.a}</p>
                </div>
              ))}
            </>
          )}

          <p className="mt-8 text-xs text-muted-foreground">
            {checked ? `Last checked ${longDate(checked)}. ` : ""}
            {detail ? (
              <>
                Program details checked on {detail.source.checked} against{" "}
                <a href={detail.source.url} className="underline underline-offset-4 hover:text-ink" rel="noopener noreferrer" target="_blank">
                  the program&rsquo;s own page
                </a>
                .
              </>
            ) : null}
          </p>
        </section>

        <RelatedSections opp={opp} />
    </>
  );
}

/*
 * The two heaviest parts of the lower page, as components of their own so React
 * can render them as separate slices of work (the page switches to this module
 * inside a transition): page metadata (its description is checked against every
 * other listing's) and the related-programs sections (they scan the catalogue).
 */
function ListingSeo({ opp }: { opp: Opportunity }) {
  return <SEO {...opportunityMeta(opp)} />;
}

function RelatedSections({ opp }: { opp: Opportunity }) {
  const similar = similarListings(opp, 8);
  const hubLinks = listingHubLinks(opp);
  return (
    <>
      {similar.length > 0 && (
        <section className="mt-12">
          <h2 className="font-display text-2xl font-semibold text-ink">Similar programs</h2>
          <div className="mt-4 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            {similar.map((o, i) => <OpportunityCard key={o.id} opp={o} index={i} />)}
          </div>
        </section>
      )}

      {hubLinks.length > 0 && (
        <section className="mt-12 max-w-3xl">
          <h2 className="font-display text-2xl font-semibold text-ink">More like this</h2>
          <div className="mt-4 flex flex-wrap gap-2">
            {hubLinks.map((l) => (
              <Link key={l.href} to={l.href} className="rounded-full border border-border bg-background px-4 py-2 text-sm hover:border-coral hover:text-coral">
                {l.label}
              </Link>
            ))}
          </div>
        </section>
      )}

      {(() => {
        const catSlug = slugForCategory(opp.category);
        if (!catSlug) return null;
        const catMeta = CATEGORY_META[catSlug];
        return (
          <section className="mt-12">
            <div className="hso-glass-panel rounded-3xl p-6 sm:p-8">
              <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground">Keep exploring</p>
              <h2 className="mt-2 font-display text-2xl font-semibold text-ink">
                Browse more {catMeta.h1.toLowerCase()}
              </h2>
              <p className="mt-2 text-base leading-relaxed text-muted-foreground">
                {catMeta.intro}
              </p>
              <Link
                to={`/categories/${catSlug}`}
                className="mt-5 inline-flex items-center gap-2 rounded-full bg-ink px-5 py-2.5 text-sm font-bold text-cream transition-transform hover:-translate-y-0.5 hover:bg-coral"
              >
                See all {catMeta.h1.toLowerCase()}
              </Link>
            </div>
          </section>
        );
      })()}
    </>
  );
}
