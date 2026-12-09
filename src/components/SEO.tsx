import { Helmet } from "react-helmet-async";

const SITE_URL = "https://highschoolopportunity.org";
const DEFAULT_IMAGE = `${SITE_URL}/og-image.jpg`;

export interface SEOProps {
  title: string;
  description?: string;
  path?: string;
  /** The link-preview image: a URL, or a page's own image from its PageMeta. */
  image?: string | { url: string };
  type?: "website" | "article";
  jsonLd?: Record<string, unknown> | Record<string, unknown>[];
  noindex?: boolean;
}

/**
 * Per-page SEO component. Sets <title>, description, canonical, Open Graph,
 * Twitter Card tags, and optional JSON-LD via react-helmet-async.
 */
export function SEO({
  title,
  description,
  path = "/",
  image = DEFAULT_IMAGE,
  type = "website",
  jsonLd,
  noindex = false,
}: SEOProps) {
  const url = `${SITE_URL}${path.startsWith("/") ? path : `/${path}`}`;
  const imageUrl = typeof image === "string" ? image : image.url;
  const ldArray = jsonLd ? (Array.isArray(jsonLd) ? jsonLd : [jsonLd]) : [];

  return (
    <Helmet>
      <title>{title}</title>
      {description && <meta name="description" content={description} />}
      <link rel="canonical" href={url} />
      {/* noindex,follow (not nofollow): a page kept out of the index still passes
          its links on to related listings and category hubs. Indexable pages get
          the same robots value the prerendered HTML ships, so the two match. */}
      <meta
        name="robots"
        content={noindex ? "noindex,follow" : "index,follow,max-image-preview:large,max-snippet:-1"}
      />

      <meta property="og:type" content={type} />
      <meta property="og:url" content={url} />
      <meta property="og:title" content={title} />
      {description && <meta property="og:description" content={description} />}
      <meta property="og:image" content={imageUrl} />

      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={title} />
      {description && <meta name="twitter:description" content={description} />}
      <meta name="twitter:image" content={imageUrl} />

      {ldArray.map((schema, i) => (
        <script key={i} type="application/ld+json">{JSON.stringify(schema)}</script>
      ))}
    </Helmet>
  );
}

export default SEO;