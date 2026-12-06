import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { useMemo } from "react";
import { useAuthSession } from "@/hooks/useAuthSession";
import { getDeadlineStatus, STATUS_STYLES } from "@/lib/deadline";
import { cn } from "@/lib/utils";
import { CATEGORY_ACCENT } from "@/lib/categoryAccent";
import { closingSoon, type HeroPickListing, type HomeTop } from "@/lib/homeTop";
import { readPageData } from "@/lib/embeddedPageData";
import { deferredModule } from "@/hooks/useDeferredModule";

/*
 * The home page in two steps, like listing and hub pages (see useDeferredModule):
 * the hero (heading, counts, closing-soon list) draws first from data embedded
 * in the prerendered page (src/lib/homeTop.ts); IndexBody.tsx then loads with the
 * catalogue for the shelves, the filterable list, the footer and the metadata
 * tags. Reached by an in-app link, the page waits for the body module.
 */
const useBody = deferredModule(() => import("./IndexBody"));

const Index = () => {
  const { isAuthed, loading: authLoading } = useAuthSession();
  const top = readPageData<HomeTop>("/");
  const body = useBody(!!top);
  const data = useMemo(() => top ?? body?.homeTop(Infinity), [top, body]);
  const deadlineSoon = useMemo(() => (data ? closingSoon(data.candidates) : []), [data]);
  if (!data) return <div aria-hidden="true" className="min-h-[70vh]" />;

  return (
    <div className="relative min-h-screen overflow-x-hidden text-foreground">
      <main className="relative z-10">
        <Hero isAuthed={isAuthed} authLoading={authLoading} deadlineSoon={deadlineSoon} counts={data.counts} />
        {body ? <body.HomeRest /> : <div aria-hidden="true" className="min-h-screen" />}
      </main>
    </div>
  );
};

function Hero({
  isAuthed,
  authLoading,
  deadlineSoon,
  counts,
}: {
  isAuthed: boolean;
  authLoading: boolean;
  deadlineSoon: HeroPickListing[];
  counts: HomeTop["counts"];
}) {
  const topPicks = deadlineSoon.slice(0, 3);

  return (
    <section className="hso-surface-grid relative overflow-hidden border-b border-white/55">
      <div className="hso-intro-rule pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-coral/45 to-transparent" />
      <div className="mx-auto grid w-full max-w-[1400px] min-w-0 gap-10 overflow-hidden px-4 py-14 sm:px-6 md:grid-cols-[0.96fr_1.04fr] md:items-center md:overflow-visible lg:min-h-[calc(100dvh-76px)] lg:py-20">
        <div className="hso-mobile-fit min-w-0 md:w-full md:max-w-3xl">
          <div style={{ "--intro-delay": "80ms" } as React.CSSProperties} className="hso-intro-fade inline-flex items-center gap-2 rounded-full border border-white/65 bg-card/66 px-3 py-1.5 text-xs font-bold uppercase tracking-[0.18em] text-ink shadow-[inset_0_1px_0_hsl(0_0%_100%/0.72)] backdrop-blur-xl">
            <span className="h-1.5 w-6 rounded-full bg-gradient-to-r from-coral to-sage" />
            For U.S. high school students
          </div>
          <h1 style={{ "--intro-delay": "160ms" } as React.CSSProperties} className="hso-intro-rise mt-6 max-w-full break-words font-display text-[2.25rem] font-semibold leading-[0.98] tracking-tight text-ink sm:text-5xl lg:text-6xl">
            Find internships, summer programs and scholarships.
          </h1>
          <p style={{ "--intro-delay": "260ms" } as React.CSSProperties} className="hso-intro-fade mt-5 max-w-[32ch] text-base leading-relaxed text-muted-foreground sm:max-w-2xl sm:text-lg">
            {counts.total} programs from universities, research labs, companies and nonprofits across the U.S. Every listing links to the official site, with deadlines checked.
          </p>

          <div style={{ "--intro-delay": "360ms" } as React.CSSProperties} className="hso-intro-fade mt-7 flex flex-col gap-3 sm:flex-row">
            {!authLoading && !isAuthed && (
              <Link
                to="/auth"
                className="inline-flex h-12 w-full max-w-[22rem] items-center justify-center rounded-full border border-white/65 bg-card/72 px-6 text-sm font-bold text-ink shadow-[inset_0_1px_0_hsl(0_0%_100%/0.7),0_18px_36px_-24px_hsl(var(--ink)/0.45)] backdrop-blur-xl transition-all hover:-translate-y-0.5 hover:border-coral/35 hover:bg-card active:scale-[0.98] active:translate-y-0 sm:w-auto"
              >
                Create a free account
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            )}
            <button
              onClick={() => document.getElementById("explore-heading")?.scrollIntoView({ behavior: "smooth", block: "start" })}
              className="inline-flex h-14 w-full max-w-[24rem] items-center justify-center rounded-full bg-coral px-8 text-base font-bold text-cream shadow-[0_20px_40px_-24px_hsl(var(--coral)/0.55)] transition-all hover:-translate-y-0.5 hover:shadow-[0_26px_52px_-24px_hsl(var(--coral)/0.65)] active:scale-[0.98] active:translate-y-0 sm:w-auto"
            >
              Browse opportunities
              <ArrowRight className="ml-2.5 h-5 w-5" />
            </button>
          </div>

          <div className="hso-glass-panel mt-9 grid max-w-full grid-cols-3 items-stretch overflow-hidden rounded-[1.35rem] px-2 py-4 sm:max-w-2xl sm:px-3">
            <Metric value={counts.total} label="Programs" />
            <Metric value={counts.free} label="Free" />
            <Metric value="50" label="States" />
          </div>
        </div>

        <div className="hso-mobile-fit relative min-w-0 md:w-full md:max-w-none md:pl-4">
          <div className="absolute -left-7 top-12 hidden h-44 w-24 -rotate-12 border-y border-coral/30 md:block" />
          <div className="hso-glass-panel hso-surface-grid relative max-w-full overflow-hidden rounded-[2rem] p-4">
            <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(135deg,hsl(var(--coral)/0.08),transparent_36%,hsl(var(--sage)/0.08))]" />
            <div className="pointer-events-none absolute inset-y-0 right-0 w-1/3 bg-[repeating-linear-gradient(90deg,hsl(var(--ink)/0.045)_0_1px,transparent_1px_18px)]" />
            <div className="relative">
              <div className="flex items-start justify-between gap-4 border-b border-border/70 pb-4">
                <div>
                  <p className="text-xs font-bold uppercase tracking-[0.22em] text-coral">Deadlines</p>
                  <h2 className="mt-1 font-display text-2xl font-semibold tracking-tight text-ink">Closing soon</h2>
                </div>
                <Link to="/deadlines" className="hidden rounded-full border border-sage/20 bg-sage/10 px-3 py-1 text-xs font-bold text-sage transition-colors hover:bg-sage/15 sm:inline-flex">
                  See all
                </Link>
              </div>

              <div className="mt-4 space-y-3">
                {topPicks.map((opp, index) => (
                  <HeroPick key={opp.id} opp={opp} index={index} />
                ))}
              </div>

              <div className="mt-5 rounded-2xl border border-white/70 bg-card/70 p-4 shadow-[inset_0_1px_0_hsl(0_0%_100%/0.75),0_18px_44px_-36px_hsl(var(--ink)/0.46)] backdrop-blur-md">
                <div className="flex items-center justify-between gap-3">
                  <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-muted-foreground">How it works</p>
                  <span className="rounded-full border border-coral/20 bg-coral/10 px-2.5 py-1 text-[10px] font-black uppercase tracking-[0.14em] text-coral">
                    3 steps
                  </span>
                </div>
                <div className="mt-3 space-y-2">
                  <WorkflowStep index="01" label="Filter by state, subject, grade and deadline" />
                  <WorkflowStep index="02" label="Apply on the program's official site" />
                  <WorkflowStep index="03" label="Save programs and get deadline reminders" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function HeroPick({ opp, index }: { opp: HeroPickListing; index: number }) {
  const dl = getDeadlineStatus(opp.deadline, opp.opensAt);
  const accent = CATEGORY_ACCENT[opp.category] ?? CATEGORY_ACCENT.Research;

  return (
    <Link
      to={`/opportunities/${opp.id}`}
      className="group grid grid-cols-[auto_1fr_auto] items-center gap-3 rounded-2xl border border-border/70 bg-card/85 p-3 transition-transform hover:-translate-y-0.5 hover:border-ink/20"
    >
      <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-ink text-xs font-black text-cream">
        {String(index + 1).padStart(2, "0")}
      </span>
      <span className="min-w-0">
        <span className={cn("inline-flex rounded-full border px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide", accent.chip)}>
          {opp.category}
        </span>
        <span className="mt-1 block truncate font-display text-sm font-semibold text-ink group-hover:text-coral">
          {opp.title}
        </span>
        <span className="block truncate text-xs text-muted-foreground">{opp.org}</span>
      </span>
      <span className={cn("hidden rounded-full px-2 py-1 text-[10px] font-bold sm:inline-flex", STATUS_STYLES[dl.status])}>{dl.status === "open" ? "Open" : dl.status === "closing-soon" ? "Soon" : dl.status === "opens-later" ? "Later" : dl.status === "rolling" ? "TBA" : "Closed"}</span>
    </Link>
  );
}

function WorkflowStep({ index, label }: { index: string; label: string }) {
  return (
    <div className="flex items-center gap-3 rounded-xl border border-white/60 bg-cream/50 px-3 py-2 shadow-[inset_0_1px_0_hsl(0_0%_100%/0.7)]">
      <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-ink text-[10px] font-black text-cream">
        {index}
      </span>
      <span className="min-w-0 text-sm font-semibold leading-snug text-ink">{label}</span>
    </div>
  );
}

function Metric({ value, label, sub }: { value: string; label: string; sub?: string }) {
  return (
    <div className="relative flex min-w-0 flex-col items-center justify-center px-2 text-center after:absolute after:right-0 after:top-1/2 after:hidden after:h-12 after:w-px after:-translate-y-1/2 after:bg-border/70 last:after:hidden min-[420px]:after:block sm:px-4">
      <p className="max-w-full truncate font-display text-[1.35rem] font-semibold leading-none text-ink sm:text-2xl">{value}</p>
      {sub && <p className="mt-0.5 max-w-full truncate text-[9px] font-bold text-coral sm:text-[11px]">{sub}</p>}
      <p className="mt-2 max-w-full truncate text-[9px] font-bold uppercase tracking-[0.16em] text-muted-foreground sm:text-xs sm:tracking-[0.18em]">{label}</p>
    </div>
  );
}

export default Index;
