import { Link } from "react-router-dom";
import { SiteFooter } from "@/components/SiteFooter";
import { SEO } from "@/components/SEO";
import { GUIDES, type Guide } from "@/lib/guides";
import { guideMembers, guideMeta, guidePool } from "@/lib/pageMeta";
import { guideRow } from "@/lib/listingFacts";
import { todayIso } from "@/lib/listingSeo";
import { guideTop } from "@/lib/hubTops";

/**
 * Everything on a guide page that needs the catalogue: the comparison table,
 * program write-ups, links to the full list and other guides, metadata tags
 * and footer. Guide.tsx draws the breadcrumb, heading and intro first.
 */

export { SiteFooter };

export const guideUpdated = (guide: Guide) => guideTop(guide).updated;

export function GuideRest({ guide }: { guide: Guide }) {
  const today = todayIso();
  const members = guideMembers(guide);
  const pool = guidePool(guide);
  const others = GUIDES.filter((g) => g.slug !== guide.slug);

  return (
    <>
      <SEO {...guideMeta(guide)} />
      <section className="mt-10">
        <h2 className="font-display text-2xl font-semibold text-ink sm:text-3xl">Compare at a glance</h2>
        <div className="mt-4 overflow-x-auto rounded-2xl border border-border">
          <table className="w-full min-w-[640px] text-left text-sm">
            <thead className="bg-muted/60 text-xs uppercase tracking-wide text-muted-foreground">
              <tr>
                <th scope="col" className="px-3 py-2">#</th>
                <th scope="col" className="px-3 py-2">Program</th>
                <th scope="col" className="px-3 py-2">Grades</th>
                <th scope="col" className="px-3 py-2">Cost</th>
                <th scope="col" className="px-3 py-2">Where</th>
                <th scope="col" className="px-3 py-2">Next date</th>
              </tr>
            </thead>
            <tbody>
              {members.map((o, i) => {
                const r = guideRow(o, today);
                return (
                  <tr key={o.id} className="border-t border-border align-top">
                    <td className="px-3 py-2 text-muted-foreground">{i + 1}</td>
                    <td className="px-3 py-2">
                      <Link to={`/opportunities/${o.id}`} className="font-semibold text-ink hover:text-coral">{o.title}</Link>
                      <div className="text-xs text-muted-foreground">{o.org}</div>
                    </td>
                    <td className="px-3 py-2">{r.grades}</td>
                    <td className="px-3 py-2">{r.cost}</td>
                    <td className="px-3 py-2">{r.where}</td>
                    <td className="px-3 py-2">{r.next}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </section>

      <section className="mt-12">
        <h2 className="font-display text-2xl font-semibold text-ink sm:text-3xl">The programs</h2>
        <ol className="mt-6 space-y-6">
          {members.map((o, i) => {
            const r = guideRow(o, today);
            return (
              <li key={o.id} className="hso-glass-panel rounded-2xl p-5 sm:p-6">
                <h3 className="font-display text-xl font-semibold text-ink">
                  {i + 1}. <Link to={`/opportunities/${o.id}`} className="hover:text-coral">{o.title}</Link>
                </h3>
                <p className="mt-1 text-sm text-muted-foreground">{o.org}</p>
                <p className="mt-3 leading-relaxed text-muted-foreground">{o.blurb}</p>
                <p className="mt-3 text-sm text-ink">
                  Grades {r.grades} · {r.cost} · {r.where} · {r.next}
                </p>
                <p className="mt-3 flex flex-wrap gap-4 text-sm">
                  <Link to={`/opportunities/${o.id}`} className="font-semibold text-coral hover:underline">Full listing</Link>
                  <a href={o.url} target="_blank" rel="noopener noreferrer" className="font-semibold text-ink hover:text-coral">Official page</a>
                </p>
              </li>
            );
          })}
        </ol>
      </section>

      <section className="hso-glass-panel mt-12 rounded-3xl p-6 sm:p-8">
        <h2 className="font-display text-2xl font-semibold text-ink">How to choose</h2>
        <ul className="mt-4 list-disc space-y-2 pl-5 text-base leading-relaxed text-muted-foreground">
          {guide.howToChoose.map((p, i) => <li key={i}>{p}</li>)}
        </ul>
        <h2 className="mt-8 font-display text-2xl font-semibold text-ink">How this list is made</h2>
        <p className="mt-3 text-base leading-relaxed text-muted-foreground">
          The {members.length} programs above are picked from the {pool.length} {guide.noun} HSO lists. They are ranked by how established the program is (HSO's editorial rating), then by whether it is free or pays students, then by whether its next date is posted. Every fact comes from the program's official page; check that page before you apply.
        </p>
        <Link to={guide.more.href} className="mt-5 inline-flex rounded-full bg-ink px-5 py-2.5 text-sm font-bold text-cream hover:bg-coral">
          {guide.more.label} ({pool.length})
        </Link>
      </section>

      <section className="mt-12">
        <h2 className="font-display text-2xl font-semibold text-ink">More guides</h2>
        <div className="mt-4 flex flex-wrap gap-2">
          {others.map((g) => (
            <Link key={g.slug} to={g.path} className="rounded-full border border-border bg-background px-4 py-2 text-sm hover:border-coral hover:text-coral">
              {g.label}
            </Link>
          ))}
        </div>
      </section>
    </>
  );
}
