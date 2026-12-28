// JSON-LD Structured Data for SEO
//
// Where each entity renders:
// - Organization: site-wide, once, from the root layout.
// - SiteNavigationElement list: site-wide, from the root layout.
// - WebSite: the homepage only (it is what Google reads for the site name).
// - MobileApplication: only on the pages about the app itself — /,
//   /how-it-works, /pricing and /early-access. On a blood-test explainer or a
//   calculator it described a different thing than the page.

const ORGANIZATION_ID = "https://merios.life/#organization";
const WEBSITE_ID = "https://merios.life/#website";

export function OrganizationSchema() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": ORGANIZATION_ID,
    name: "Merios",
    url: "https://merios.life",
    logo: "https://merios.life/logo.png",
    description:
      "Merios is a preventive health platform for iPhone that turns blood tests, Apple Health data, and daily check-ins into one clear health score and plain-language reports.",
    foundingDate: "2026",
    sameAs: [
      "https://twitter.com/merios_health",
      "https://www.linkedin.com/company/merios",
      "https://apps.apple.com/app/merios/id6760352598",
    ],
    contactPoint: {
      "@type": "ContactPoint",
      contactType: "customer support",
      url: "https://merios.life/contact",
    },
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}

// Homepage only. Google picks the site name shown in results from a WebSite
// entity on the home page; alternateName gives it the domain as a fallback.
// The @id is the one other pages already point at (isPartOf).
export function WebSiteSchema() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": WEBSITE_ID,
    name: "Merios",
    alternateName: "merios.life",
    url: "https://merios.life/",
    inLanguage: "en",
    publisher: { "@id": ORGANIZATION_ID },
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}

// MobileApplication — render only on /, /how-it-works, /pricing and
// /early-access (see the note at the top of this file).
export function WebApplicationSchema() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "MobileApplication",
    name: "Merios",
    url: "https://merios.life",
    description:
      "A preventive health platform for iPhone: one health score from 160+ blood biomarkers, Apple Health data, and daily check-ins. Calculate your biological age and optimize your health.",
    applicationCategory: "HealthApplication",
    operatingSystem: "iOS 15.1 or later",
    installUrl: "https://apps.apple.com/app/merios/id6760352598",
    downloadUrl: "https://apps.apple.com/app/merios/id6760352598",
    // Two offers, not one. A lone `price: "0"` with the real price in a
    // description string reads as "this app is free" to anything parsing the
    // markup — which is how Merios ended up described as a pre-launch freebie.
    offers: [
      {
        "@type": "Offer",
        name: "Merios (free)",
        price: "0",
        priceCurrency: "USD",
        availability: "https://schema.org/InStock",
        url: "https://apps.apple.com/app/merios/id6760352598",
        description:
          "Free to download. The daily Sleep, Activity and Zen scores and manual marker entry are free for good. iPhone, iOS 15.1 or later, on the App Store in 174 countries and regions.",
      },
      {
        "@type": "Offer",
        name: "Merios Plus",
        price: "79.00",
        priceCurrency: "USD",
        availability: "https://schema.org/InStock",
        url: "https://apps.apple.com/app/merios/id6760352598",
        description:
          "Lab report scans, Readiness each morning, the detail behind every score, blood in depth with biological age, and Insights. Billed yearly, with a 3-day free trial.",
      },
    ],
    featureList: [
      "Blood test scan from a photo or PDF (160+ biomarkers)",
      "Apple Health integration",
      "Biological age calculation (PhenoAge)",
      "Merios Health Score (4 pillars)",
      "11 health system tracking",
      "Daily wellness check-ins",
      "Plain-language monthly reports",
    ],
    screenshot: "https://merios.life/app-preview.png",
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}

// Site-wide navigation as an ItemList of SiteNavigationElement entries. Mirrors
// the real primary nav so search engines can model the site structure (and
// gives every page — including the home — a third structured-data block).
export function SiteNavigationSchema() {
  const items = [
    { name: "How it works", url: "https://merios.life/how-it-works" },
    { name: "The Science", url: "https://merios.life/science" },
    { name: "Health Calculators", url: "https://merios.life/tools" },
    { name: "Blog", url: "https://merios.life/blog" },
    { name: "Compare", url: "https://merios.life/compare" },
    { name: "Pricing", url: "https://merios.life/pricing" },
    { name: "Get the app", url: "https://merios.life/early-access" },
  ];

  const schema = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "Merios site navigation",
    itemListElement: items.map((item, i) => ({
      "@type": "SiteNavigationElement",
      position: i + 1,
      name: item.name,
      url: item.url,
    })),
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}

export function FAQPageSchema({
  questions,
}: {
  questions: { q: string; a: string }[];
}) {
  const schema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: questions.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.a,
      },
    })),
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}

export function ArticleSchema({
  title,
  description,
  datePublished,
  dateModified,
  slug,
  urlPath,
  image,
  citations,
}: {
  title: string;
  description: string;
  datePublished: string;
  dateModified?: string;
  slug: string;
  /** Resolved article sources → schema.org `citation`. */
  citations?: {
    title: string;
    url: string;
    authors: string;
    container: string;
    year: string;
    pmid?: string;
    doi?: string;
    kind: "paper" | "web";
  }[];
  /**
   * Optional URL path override. Defaults to `/blog/{slug}`.
   * Use e.g. `/compare/merios-vs-function-health` for comparison pages.
   */
  urlPath?: string;
  image?: string;
}) {
  const imageUrl = image
    ? (image.startsWith("http") ? image : `https://merios.life${image}`)
    : "https://merios.life/og-image.png";

  const pagePath = urlPath || `/blog/${slug}`;
  const pageUrl = `https://merios.life${pagePath}`;

  const schema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: title,
    description,
    datePublished,
    dateModified: dateModified || datePublished,
    image: [imageUrl],
    url: pageUrl,
    author: {
      "@type": "Organization",
      name: "Merios",
      url: "https://merios.life",
    },
    publisher: {
      "@type": "Organization",
      name: "Merios",
      url: "https://merios.life",
      logo: {
        "@type": "ImageObject",
        url: "https://merios.life/logo.png",
      },
    },
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": pageUrl,
    },
    ...(citations?.length
      ? {
          citation: citations.map((c) => ({
            "@type": c.kind === "paper" ? "ScholarlyArticle" : "CreativeWork",
            name: c.title,
            url: c.url,
            ...(c.authors ? { author: c.authors.replace(/\.$/, "") } : {}),
            ...(c.year ? { datePublished: c.year } : {}),
            ...(c.kind === "paper" && c.container
              ? { isPartOf: { "@type": "Periodical", name: c.container } }
              : c.container
                ? { publisher: { "@type": "Organization", name: c.container } }
                : {}),
            ...(c.doi ? { sameAs: `https://doi.org/${c.doi}` } : {}),
            ...(c.pmid ? { identifier: `PMID:${c.pmid}` } : {}),
          })),
        }
      : {}),
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}

/**
 * PersonSchema — for Author / Medical Reviewer / Advisor pages.
 * Use on /about and any author pages so Google can attach E-E-A-T to the entity.
 *
 * Use `MedicallyReviewedSchema` for blog posts that have a medical reviewer.
 */
export function PersonSchema({
  name,
  jobTitle,
  description,
  url,
  image,
  sameAs,
  affiliation,
  alumniOf,
  knowsAbout,
}: {
  name: string;
  jobTitle: string;
  description?: string;
  url?: string;
  image?: string;
  sameAs?: string[];
  affiliation?: string;
  alumniOf?: string;
  knowsAbout?: string[];
}) {
  const personUrl =
    url ||
    `https://merios.life/about#${name.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`;

  const schema: Record<string, unknown> = {
    "@context": "https://schema.org",
    "@type": "Person",
    "@id": personUrl,
    name,
    jobTitle,
    url: personUrl,
    worksFor: {
      "@type": "Organization",
      name: "Merios",
      url: "https://merios.life",
    },
  };

  if (description) schema.description = description;
  if (image) schema.image = image.startsWith("http") ? image : `https://merios.life${image}`;
  if (sameAs?.length) schema.sameAs = sameAs;
  if (affiliation) {
    schema.affiliation = { "@type": "Organization", name: affiliation };
  }
  if (alumniOf) {
    schema.alumniOf = { "@type": "EducationalOrganization", name: alumniOf };
  }
  if (knowsAbout?.length) schema.knowsAbout = knowsAbout;

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}

/**
 * MedicallyReviewedSchema — to embed inside ArticleSchema when an article
 * has been reviewed by a clinician. Adds reviewedBy + lastReviewed signals
 * critical for E-E-A-T on YMYL health content.
 *
 * Render alongside ArticleSchema (after) on YMYL blog posts.
 */
export function MedicallyReviewedSchema({
  reviewerName,
  reviewerJobTitle,
  reviewerCredentials,
  lastReviewed,
  articleSlug,
}: {
  reviewerName: string;
  reviewerJobTitle: string; // e.g. "Internal Medicine Physician, MD"
  reviewerCredentials?: string; // e.g. "Board-certified by ABIM"
  lastReviewed: string; // ISO date
  articleSlug: string;
}) {
  const schema = {
    "@context": "https://schema.org",
    "@type": "MedicalWebPage",
    "@id": `https://merios.life/blog/${articleSlug}#medicalwebpage`,
    lastReviewed,
    reviewedBy: {
      "@type": "Person",
      name: reviewerName,
      jobTitle: reviewerJobTitle,
      ...(reviewerCredentials ? { honorificSuffix: reviewerCredentials } : {}),
    },
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}

/**
 * ProductComparisonSchema — for /compare/[slug] pages to surface
 * comparison-specific rich results.
 */
export function ProductComparisonSchema({
  products,
  url,
}: {
  products: {
    name: string;
    brand: string;
    description: string;
    price: number;
    priceCurrency?: string;
  }[];
  url: string;
}) {
  const schema = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    url,
    itemListElement: products.map((p, i) => ({
      "@type": "ListItem",
      position: i + 1,
      item: {
        "@type": "Product",
        name: p.name,
        brand: { "@type": "Brand", name: p.brand },
        description: p.description,
        offers: {
          "@type": "Offer",
          price: p.price,
          priceCurrency: p.priceCurrency || "USD",
        },
      },
    })),
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}

export function BreadcrumbSchema({
  items,
}: {
  items: { name: string; url: string }[];
}) {
  const schema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: item.url,
    })),
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}
