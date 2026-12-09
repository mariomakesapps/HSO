import { SiteFooter } from "@/components/SiteFooter";
import { SEO } from "@/components/SEO";
import { STATIC_PAGE_META } from "@/lib/staticPageMeta";
import { useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { CATEGORY_META, CATEGORY_SLUGS } from "@/lib/categories";
import { ABOUT_LEAD, ABOUT_PHOTOS, ABOUT_PHOTOS_AFTER, ABOUT_SECTIONS, aboutPhotoSrc } from "@/lib/aboutContent";
import { AWARD_ANCHOR, celebrateAward, prefersReducedMotion, wantsCelebration } from "@/lib/awardCelebration";

/**
 * /about#award opens at the award story ("Who runs HSO" and the photos). Coming
 * from the Congressional App Challenge badge, the page glides down to it and
 * fires confetti (src/lib/awardCelebration.ts); otherwise it jumps straight there.
 */
function useAwardArrival() {
  const { hash, key, state } = useLocation();
  useEffect(() => {
    if (hash !== `#${AWARD_ANCHOR}`) return;
    const target = document.getElementById(AWARD_ANCHOR);
    if (!target) return;
    const celebrate = wantsCelebration(state, key);
    const glide = celebrate && !prefersReducedMotion();
    const timers = [
      window.setTimeout(() => target.scrollIntoView({ behavior: glide ? "smooth" : "auto", block: "start" }), glide ? 150 : 0),
    ];
    if (celebrate) timers.push(window.setTimeout(() => celebrateAward(key), glide ? 450 : 0));
    return () => timers.forEach((t) => window.clearTimeout(t));
  }, [hash, key, state]);
}

const About = () => {
  useAwardArrival();
  return (
    <div className="min-h-screen">
      {/* Same metadata and JSON-LD (AboutPage + Organization) as the prerendered page. */}
      <SEO {...STATIC_PAGE_META["/about"]} />
      <main className="mx-auto max-w-3xl px-4 py-14 sm:px-6 sm:py-20">
        <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground">About</p>
        <h1 className="mt-3 font-display text-4xl font-semibold tracking-tight sm:text-6xl">
          A discovery layer for <em className="text-coral not-italic">ambitious</em> high schoolers.
        </h1>
        <p className="mt-6 text-lg leading-relaxed text-muted-foreground">{ABOUT_LEAD}</p>
        {ABOUT_SECTIONS.map((section) => (
          <section key={section.heading} id={section.heading === ABOUT_PHOTOS_AFTER ? AWARD_ANCHOR : undefined}>
            <h2 className="mt-12 font-display text-2xl">{section.heading}</h2>
            {section.paragraphs.map((paragraph, i) => (
              <p key={i} className="mt-3 leading-relaxed text-muted-foreground">
                {paragraph.map((piece, j) =>
                  typeof piece === "string" ? (
                    piece
                  ) : (
                    <Link key={j} className="text-coral underline-offset-4 hover:underline" to={piece.href}>
                      {piece.label}
                    </Link>
                  ),
                )}
              </p>
            ))}
            {section.heading === ABOUT_PHOTOS_AFTER && (
              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                {ABOUT_PHOTOS.map((photo, i) => (
                  <figure key={photo.stem} className={i === 0 ? "sm:col-span-2" : undefined}>
                    <img
                      src={aboutPhotoSrc(photo, 1280)}
                      srcSet={`${aboutPhotoSrc(photo, 640)} 640w, ${aboutPhotoSrc(photo, 1280)} 1280w`}
                      sizes={i === 0 ? "(min-width: 768px) 720px, 100vw" : "(min-width: 640px) 352px, 100vw"}
                      width={photo.width}
                      height={photo.height}
                      alt={photo.alt}
                      loading="lazy"
                      decoding="async"
                      className={`w-full rounded-2xl border border-border object-cover ${i === 0 ? "h-auto" : "aspect-[4/3] h-auto"}`}
                    />
                    <figcaption className="mt-2 text-sm text-muted-foreground">{photo.caption}</figcaption>
                  </figure>
                ))}
              </div>
            )}
          </section>
        ))}
        <h2 className="mt-12 font-display text-2xl">What you'll find</h2>
        <ul className="mt-4 grid gap-2 text-foreground sm:grid-cols-2">
          {CATEGORY_SLUGS.map((slug) => (
            <li key={slug}>
              <Link className="text-coral underline-offset-4 hover:underline" to={`/categories/${slug}`}>
                {CATEGORY_META[slug].h1.replace(/^./, (c) => c.toUpperCase())}
              </Link>
            </li>
          ))}
        </ul>
        <div className="hso-glass-panel mt-12 rounded-2xl p-6">
          <p className="font-display text-xl">Have an opportunity to add?</p>
          <p className="mt-1 text-muted-foreground">Help other students by submitting one.</p>
          <Link to="/submit" className="mt-4 inline-flex rounded-full bg-ink px-5 py-2.5 text-sm font-semibold text-cream hover:bg-coral hover:text-coral-foreground">Submit an opportunity</Link>
        </div>
        <div className="hso-glass-panel mt-4 rounded-2xl p-6">
          <p className="font-display text-xl">Want to help keep HSO free?</p>
          <p className="mt-1 text-muted-foreground">Donate through HCB by Hack Club, or sponsor HSO and be thanked on our sponsors page.</p>
          <Link to="/donate" className="mt-4 inline-flex rounded-full bg-ink px-5 py-2.5 text-sm font-semibold text-cream hover:bg-coral hover:text-coral-foreground">Donate or sponsor</Link>
        </div>
      </main>
      <SiteFooter />
    </div>
  );
};
export default About;

