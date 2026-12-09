/**
 * The Congressional App Challenge badge (src/components/AwardBadge.tsx) links to
 * the award story on the About page. Its click carries CELEBRATE_STATE, and the
 * About page then glides down to the section whose id is AWARD_ANCHOR and fires
 * red, white and blue confetti from the bottom corners (src/lib/confetti.ts,
 * loaded on demand). A shared /about#award link, a reload or going back to that
 * page scrolls to the section without confetti.
 */
export const AWARD_ANCHOR = "award";
export const AWARD_LINK = { pathname: "/about", hash: `#${AWARD_ANCHOR}` };
export const CELEBRATE_STATE = { hsoCelebrateAward: true } as const;

/** The history entry (location.key) that has already had its confetti. */
const CELEBRATED_KEY = "hso-award-celebrated";

export function prefersReducedMotion(): boolean {
  return Boolean(window.matchMedia?.("(prefers-reduced-motion: reduce)").matches);
}

/** True when this visit came from a badge click and has not celebrated yet. */
export function wantsCelebration(state: unknown, key: string): boolean {
  if (!state || typeof state !== "object" || !("hsoCelebrateAward" in state)) return false;
  try {
    return sessionStorage.getItem(CELEBRATED_KEY) !== key;
  } catch {
    return true;
  }
}

/** Start downloading the confetti code, so it is ready by the time it fires. */
export function warmConfetti(): void {
  void import("./confetti");
}

export function celebrateAward(key: string): void {
  try {
    sessionStorage.setItem(CELEBRATED_KEY, key);
  } catch {
    /* private mode: a reload may celebrate again */
  }
  void import("./confetti").then((m) => m.confettiCannons());
}
