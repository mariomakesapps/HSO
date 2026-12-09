/**
 * Whether the visitor has closed the Congressional App Challenge badge
 * (src/components/AwardBadge.tsx). App.tsx checks this before downloading the
 * badge at all, so a closed badge costs nothing on later visits.
 */
const DISMISSED_KEY = "hso-cac-badge-dismissed";

export function awardBadgeDismissed(): boolean {
  try {
    return localStorage.getItem(DISMISSED_KEY) === "1";
  } catch {
    return false;
  }
}

export function dismissAwardBadge(): void {
  try {
    localStorage.setItem(DISMISSED_KEY, "1");
  } catch {
    /* private mode: it only stays closed for this page */
  }
}
