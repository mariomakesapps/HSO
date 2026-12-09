import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { X } from "lucide-react";
import { whenPageSettled } from "@/lib/whenPageSettled";

/**
 * A small red, white and blue badge in the bottom-right corner celebrating HSO's
 * first place in the 2026 Congressional App Challenge (New York's 9th District).
 * It links to the About page, which tells the story, and says "HSO just won the
 * Congressional App Challenge!" on hover or keyboard focus.
 *
 * It appears only after the page has settled (whenPageSettled), so it never
 * competes with the first paint, pops in once per page load, and stays closed
 * for good once a visitor closes it (localStorage). It is not part of the
 * prerendered HTML: it is a client-only extra, so search engines see no change.
 */
const DISMISSED_KEY = "hso-cac-badge-dismissed";
const HIDDEN_ON = ["/about", "/auth"];

const NAVY = "#1b2a6b";
const RED = "#b22234";

function wasDismissed(): boolean {
  try {
    return window.localStorage.getItem(DISMISSED_KEY) === "1";
  } catch {
    return false;
  }
}

export function AwardBadge() {
  const { pathname } = useLocation();
  const [ready, setReady] = useState(false);
  const [shown, setShown] = useState(false);
  const [dismissed, setDismissed] = useState(false);

  useEffect(() => {
    if (wasDismissed()) {
      setDismissed(true);
      return;
    }
    return whenPageSettled(() => {
      setReady(true);
      // Next frame, so the pop-in transition runs from its starting state.
      requestAnimationFrame(() => requestAnimationFrame(() => setShown(true)));
    }, 1200);
  }, []);

  if (dismissed || !ready || HIDDEN_ON.some((p) => pathname === p || pathname.startsWith(`${p}/`))) return null;

  const close = () => {
    try {
      window.localStorage.setItem(DISMISSED_KEY, "1");
    } catch {
      /* private mode: it just closes for this visit */
    }
    setDismissed(true);
  };

  return (
    <div
      className={`group fixed bottom-4 right-4 z-40 transition-all duration-500 ease-out motion-reduce:transition-none sm:bottom-6 sm:right-6 ${
        shown ? "translate-y-0 scale-100 opacity-100" : "translate-y-6 scale-75 opacity-0"
      }`}
    >
      {/* Hover / focus message */}
      <div
        role="tooltip"
        id="hso-award-tip"
        className="pointer-events-none absolute bottom-full right-0 mb-3 w-max max-w-[15rem] translate-y-1 rounded-xl px-3 py-2 text-sm font-semibold text-white opacity-0 shadow-lg transition-all duration-200 group-hover:translate-y-0 group-hover:opacity-100 group-focus-within:translate-y-0 group-focus-within:opacity-100"
        style={{ backgroundColor: NAVY, borderBottom: `3px solid ${RED}` }}
      >
        HSO just won the Congressional App Challenge! 🇺🇸
      </div>

      <Link
        to="/about"
        aria-label="HSO won 1st place in the 2026 Congressional App Challenge. Read the story on the About page."
        aria-describedby="hso-award-tip"
        className="flex items-center gap-2.5 rounded-2xl border-2 bg-white p-1.5 shadow-xl transition-transform duration-200 hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-4 sm:pr-4"
        style={{ borderColor: NAVY, boxShadow: `0 0 0 3px #fff, 0 0 0 5px ${RED}, 0 12px 28px -8px rgba(27,42,107,.45)` }}
      >
        <img
          src="/images/congressional-app-challenge-emblem.webp"
          alt=""
          width={48}
          height={48}
          className="h-12 w-12 rounded-xl"
        />
        <span className="hidden flex-col leading-tight sm:flex">
          <span className="text-[11px] font-bold uppercase tracking-[0.14em]" style={{ color: RED }}>
            1st Place · 2026
          </span>
          <span className="text-sm font-semibold" style={{ color: NAVY }}>
            Congressional App Challenge
          </span>
        </span>
      </Link>

      <button
        type="button"
        onClick={close}
        aria-label="Close the Congressional App Challenge badge"
        className="absolute -left-2 -top-2 flex h-6 w-6 items-center justify-center rounded-full border-2 border-white text-white shadow-md transition-transform hover:scale-110 focus-visible:outline-none focus-visible:ring-2"
        style={{ backgroundColor: RED }}
      >
        <X className="h-3.5 w-3.5" strokeWidth={3} />
      </button>
    </div>
  );
}

export default AwardBadge;
