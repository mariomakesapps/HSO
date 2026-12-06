import { allOpportunities, locationState, type Opportunity } from "@/data/opportunities";

/**
 * The remote / nationwide view.
 *
 * This deliberately is NOT a seventh Category. A remote internship is still an
 * internship — reclassifying it would break the taxonomy and strip listings out
 * of the category pages that already rank. Instead this is a cross-cutting view
 * over every category, answering the question students actually search
 * ("online competitions for high school students", "remote internships for high
 * school students") and serving the students in the ~45 states the catalogue
 * covers only thinly.
 */
export function isRemoteOrNationwide(o: Opportunity): boolean {
  return o.format === "Online" || locationState(o.location) === "Nationwide";
}

export function remoteOpportunities(): Opportunity[] {
  return allOpportunities.filter(isRemoteOrNationwide);
}

export { REMOTE_PATH, REMOTE_META } from "@/lib/hubCopy";
