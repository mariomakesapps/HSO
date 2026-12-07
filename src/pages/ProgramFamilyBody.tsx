import { SEO } from "@/components/SEO";
import { SiteFooter } from "@/components/SiteFooter";
import { programFamilyMeta } from "@/lib/pageMeta";
import type { ProgramFamily } from "@/lib/programFamilies";

/** The catalogue-dependent part of /programs/<slug>: its metadata tags and the footer. */
export function FamilySeo({ family }: { family: ProgramFamily }) {
  return <SEO {...programFamilyMeta(family)} />;
}

export { SiteFooter };
