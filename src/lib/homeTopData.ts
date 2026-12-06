import { allOpportunities } from "@/data/opportunities";
import { HOME_CANDIDATES, type HomeTop } from "@/lib/homeTop";
import { todayIso } from "@/lib/listingSeo";

/** Real catalogue numbers for the hero, rounded down so they never overstate. */
function roundDown(n: number): string {
  return `${(Math.floor(n / 100) * 100).toLocaleString("en-US")}+`;
}

/**
 * The home page hero's data from the catalogue: embedded in the prerendered
 * page (capped to HOME_CANDIDATES upcoming deadlines) and used by the page when
 * reached by an in-app link (every upcoming deadline).
 */
export function homeTop(limit: number = HOME_CANDIDATES, today: string = todayIso()): HomeTop {
  const candidates = allOpportunities
    .filter((o) => !!o.deadline && o.deadline >= today)
    .sort((a, b) => a.deadline!.localeCompare(b.deadline!))
    .slice(0, limit)
    .map(({ id, title, org, category, deadline, opensAt }) => ({ id, title, org, category, deadline, opensAt }));
  return {
    path: "/",
    counts: {
      total: roundDown(allOpportunities.length),
      free: roundDown(allOpportunities.filter((o) => o.cost === "Free").length),
    },
    candidates,
  };
}
