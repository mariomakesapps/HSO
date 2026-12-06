# Project architecture rules

- Keep form recipient routing in a shared server-only module used by send functions and fixed-recipient templates so delivery and logs cannot diverge.

- Apply shared catalogue hygiene and location normalization before exposing `allOpportunities`, so cards, filters, metadata, structured data, and generated SEO files always use identical corrected records.
- Apply dated partial catalogue updates chronologically before shared hygiene, and use the newest supplied listing SEO override in shared page metadata; this preserves earlier corrections and keeps runtime and generated pages consistent.
- Determine geographic eligibility from listing content, not country words in official URLs; worldwide online opportunities may use foreign domains while remaining available to U.S. students.
- Production client builds replace `@/data/opportunities`, `@/data/listingDates` and `@/data/listingSeoOverrides` with precompiled JSON from the same pipeline (`hso-precompiled-catalogue` in `vite.config.ts`). Page metadata reads the reviewed SEO files only through `@/data/listingSeoOverrides`, never directly. Keep the client-side helpers in `src/data/opportunityModel.ts` and `src/data/listingDatesModel.ts` free of catalogue data imports, and have client code import only `allOpportunities`, the types and those helpers from `@/data/opportunities`.

- Listing pages paint their top panel from the listing record embedded in the prerendered HTML (`src/lib/embeddedListing.ts`), before the catalogue loads. Keep `src/pages/OpportunityDetail.tsx` free of static catalogue imports; anything that needs the catalogue (sections, metadata, similar programs, not-found) belongs in `OpportunityDetailBody.tsx`, which loads after the panel paints.
- Start prefetches and non-urgent startup work (route warming, menu chunks, the signed-out session check) with `whenPageSettled` (`src/lib/whenPageSettled.ts`), not a bare idle callback: on prerendered pages an idle callback fires before the first paint and its downloads compete with it on phones.
