import { curatedCollections } from "@/data/curatedCollections";
import { SITE_URL, STATIC_PAGE_META, type PageMeta } from "@/lib/staticPageMeta";

/**
 * Metadata for the /collections index, shared by the page and the prerender:
 * the fixed title and description plus CollectionPage + ItemList structured
 * data naming every curated collection page, in curatedCollections.ts order.
 * No catalogue import, so the page does not pull pageMeta in for it.
 */
export function collectionsIndexMeta(): PageMeta {
  const meta = STATIC_PAGE_META["/collections"];
  const url = `${SITE_URL}/collections`;
  return {
    ...meta,
    jsonLd: [
      {
        "@context": "https://schema.org",
        "@type": "CollectionPage",
        name: "Curated collections",
        description: meta.description,
        url,
        isPartOf: { "@id": `${SITE_URL}/#website` },
        mainEntity: {
          "@type": "ItemList",
          numberOfItems: curatedCollections.length,
          itemListElement: curatedCollections.map((c, i) => ({
            "@type": "ListItem",
            position: i + 1,
            name: c.title,
            url: `${url}/${c.id}`,
          })),
        },
      },
      {
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
          { "@type": "ListItem", position: 2, name: "Collections", item: url },
        ],
      },
    ],
  };
}
