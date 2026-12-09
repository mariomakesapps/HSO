import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { X } from "lucide-react";
import { AWARD_LINK, CELEBRATE_STATE, warmConfetti } from "@/lib/awardCelebration";
import { dismissAwardBadge } from "@/lib/awardBadgeDismissal";
import "./AwardBadge.css";

/**
 * A small badge in the bottom-right corner celebrating HSO's first place in the
 * 2026 Congressional App Challenge (New York's 9th District). It says "HSO just
 * won the Congressional App Challenge" on hover or keyboard focus, and a click
 * opens the About page at the award story, which glides into view with red,
 * white and blue confetti (src/lib/awardCelebration.ts).
 *
 * App.tsx loads this chunk only once the page has settled (whenPageSettled) and
 * never for a visitor who closed the badge, so neither its code nor its styles
 * (AwardBadge.css, plain CSS so nothing joins the site-wide stylesheet) touch a
 * page's first paint. Closing it plays it out and keeps it closed for good. It is
 * not part of the prerendered HTML: search engines see no change.
 */
const HIDDEN_ON = ["/about", "/auth"];

export function AwardBadge() {
  const { pathname } = useLocation();
  const [leaving, setLeaving] = useState(false);
  const [dismissed, setDismissed] = useState(false);
  const hidden = HIDDEN_ON.some((p) => pathname === p || pathname.startsWith(`${p}/`));

  if (dismissed || hidden) return null;

  const close = () => {
    dismissAwardBadge();
    setLeaving(true);
    window.setTimeout(() => setDismissed(true), 280);
  };

  return (
    <aside
      aria-label="Congressional App Challenge award"
      className={`hso-award ${leaving ? "hso-award-out" : "hso-award-in"}`}
    >
      <div
        role="tooltip"
        id="hso-award-tip"
        className="hso-award-tip"
      >
        HSO just won the Congressional App Challenge
        <span aria-hidden="true" className="hso-award-tip-arrow" />
      </div>

      <Link
        to={AWARD_LINK}
        state={CELEBRATE_STATE}
        onPointerEnter={warmConfetti}
        onTouchStart={warmConfetti}
        onFocus={warmConfetti}
        aria-describedby="hso-award-tip"
        className="hso-award-link"
      >
        <span aria-hidden="true" className="hso-award-shine" />
        <span className="hso-award-emblem">
          <span aria-hidden="true" className="hso-award-ring" />
          <span className="hso-award-disc">
            <img
              src="/images/congressional-app-challenge-emblem.webp"
              alt=""
              width={32}
              height={32}
            />
          </span>
        </span>
        {/* The visible words are the link's name too (read aloud on phones, where they are hidden). */}
        <span className="hso-award-label">
          <span className="hso-award-kicker">1st place · 2026</span>{" "}
          <span className="hso-award-name">Congressional App Challenge</span>
        </span>
        <span className="hso-award-sr">— read the story on the About page</span>
      </Link>

      <button
        type="button"
        onClick={close}
        aria-label="Close the Congressional App Challenge badge"
        className="hso-award-close"
      >
        <X size={12} strokeWidth={3} />
      </button>
    </aside>
  );
}

export default AwardBadge;
