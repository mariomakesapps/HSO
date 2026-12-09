import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { X } from "lucide-react";
import { whenPageSettled } from "@/lib/whenPageSettled";
import { AWARD_LINK, CELEBRATE_STATE, warmConfetti } from "@/lib/awardCelebration";

/**
 * A small badge in the bottom-right corner celebrating HSO's first place in the
 * 2026 Congressional App Challenge (New York's 9th District). It says "HSO just
 * won the Congressional App Challenge" on hover or keyboard focus, and a click
 * opens the About page at the award story, which glides into view with red,
 * white and blue confetti (src/lib/awardCelebration.ts).
 *
 * It appears only after the page has settled (whenPageSettled), so it never
 * competes with the first paint, and springs in. Closing it plays it out and
 * keeps it closed for good (localStorage). Animations live in index.css
 * (hso-badge-*). It is not part of the prerendered HTML: a client-only extra,
 * so search engines see no change.
 */
const DISMISSED_KEY = "hso-cac-badge-dismissed";
const HIDDEN_ON = ["/about", "/auth"];

function wasDismissed(): boolean {
  try {
    return localStorage.getItem(DISMISSED_KEY) === "1";
  } catch {
    return false;
  }
}

function rememberDismissed(): void {
  try {
    localStorage.setItem(DISMISSED_KEY, "1");
  } catch {
    /* private mode: it only stays closed for this page */
  }
}

export function AwardBadge() {
  const { pathname } = useLocation();
  const [ready, setReady] = useState(false);
  const [leaving, setLeaving] = useState(false);
  const [dismissed, setDismissed] = useState(false);
  const hidden = HIDDEN_ON.some((p) => pathname === p || pathname.startsWith(`${p}/`));

  useEffect(() => {
    if (wasDismissed()) {
      setDismissed(true);
      return;
    }
    return whenPageSettled(() => setReady(true), 1200);
  }, []);

  if (dismissed || !ready || hidden) return null;

  const close = () => {
    rememberDismissed();
    setLeaving(true);
    window.setTimeout(() => setDismissed(true), 280);
  };

  return (
    <div
      className={`group fixed bottom-4 right-4 z-40 sm:bottom-6 sm:right-6 ${leaving ? "hso-badge-out" : "hso-badge-in"}`}
      style={{ transformOrigin: "bottom right" }}
    >
      <div
        role="tooltip"
        id="hso-award-tip"
        className="pointer-events-none absolute bottom-full right-1 mb-3 origin-bottom-right translate-y-1 scale-95 whitespace-nowrap rounded-lg bg-[#14213d] px-3 py-1.5 text-[13px] font-medium text-white opacity-0 shadow-lg shadow-[#14213d]/25 transition duration-200 ease-out group-focus-within:translate-y-0 group-focus-within:scale-100 group-focus-within:opacity-100 group-hover:translate-y-0 group-hover:scale-100 group-hover:opacity-100"
      >
        HSO just won the Congressional App Challenge
        <span aria-hidden="true" className="absolute -bottom-1 right-5 h-2 w-2 rotate-45 bg-[#14213d]" />
      </div>

      <Link
        to={AWARD_LINK}
        state={CELEBRATE_STATE}
        onPointerEnter={warmConfetti}
        onTouchStart={warmConfetti}
        onFocus={warmConfetti}
        aria-label="HSO won 1st place in the 2026 Congressional App Challenge. Read the story on the About page."
        aria-describedby="hso-award-tip"
        className="relative flex items-center gap-3 overflow-hidden rounded-full border border-slate-200/80 bg-white/95 p-1 shadow-[0_10px_30px_-10px_rgba(20,33,61,0.45)] backdrop-blur transition duration-300 ease-out hover:-translate-y-0.5 hover:shadow-[0_18px_40px_-14px_rgba(20,33,61,0.55)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1f3a93] focus-visible:ring-offset-2 sm:pr-4"
      >
        <span aria-hidden="true" className="hso-badge-shine pointer-events-none absolute inset-y-0 left-0 w-1/3" />
        <span className="relative grid h-11 w-11 shrink-0 place-items-center overflow-hidden rounded-full">
          <span aria-hidden="true" className="hso-badge-ring absolute inset-[-40%]" />
          <span className="relative grid h-[calc(100%-4px)] w-[calc(100%-4px)] place-items-center rounded-full bg-white">
            <img
              src="/images/congressional-app-challenge-emblem.webp"
              alt=""
              width={32}
              height={32}
              className="h-8 w-8 transition-transform duration-300 ease-out group-hover:scale-110"
            />
          </span>
        </span>
        <span className="hso-badge-label hidden flex-col leading-tight sm:flex">
          <span className="text-[10px] font-semibold uppercase tracking-[0.16em] text-[#b22234]">1st place · 2026</span>
          <span className="text-[13px] font-semibold text-[#14213d]">Congressional App Challenge</span>
        </span>
      </Link>

      <button
        type="button"
        onClick={close}
        aria-label="Close the Congressional App Challenge badge"
        className="absolute -left-1.5 -top-1.5 grid h-5 w-5 place-items-center rounded-full bg-[#14213d] text-white shadow ring-2 ring-white transition duration-200 ease-out hover:bg-[#b22234] [@media(hover:hover)]:scale-75 [@media(hover:hover)]:opacity-0 [@media(hover:hover)]:group-focus-within:scale-100 [@media(hover:hover)]:group-focus-within:opacity-100 [@media(hover:hover)]:group-hover:scale-100 [@media(hover:hover)]:group-hover:opacity-100"
      >
        <X className="h-3 w-3" strokeWidth={3} />
      </button>
    </div>
  );
}

export default AwardBadge;
