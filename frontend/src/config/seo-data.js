import { services } from "@/config/services-data";
import { industries } from "@/config/industries-data";
import { ifmPages } from "@/config/ifm-data";
import { blogs, caseStudies } from "@/config/resources-data";
import { locations, locationsIndex } from "@/config/locations-data";
import { faqSection } from "@/config/home-data";
import { siteInfo } from "@/config/site-data";
import frontend_paths, {
  servicePath,
  industryPath,
  ifmPath,
  blogPath,
  caseStudyPath,
  locationPath,
} from "@/config/frontend-route-paths";

// ---------------------------------------------------------------------------
// THE ONE PLACE SEO LIVES
// ---------------------------------------------------------------------------
//
// Every page's title, description, keywords, social card and structured data
// resolves through getSeo() below. Nothing else in the app should hand-write a
// <title> or a <meta>.
//
// The 45 public pages split two ways, and the split is deliberate:
//
//   15 STATIC pages  (home, about, the four index pages, contact, legal…)
//     Hand-written copy, listed in `staticPages` below. There is no other
//     source for it, so it is authored here.
//
//   30 DYNAMIC pages (11 services, 7 industries, 5 IFM, 3 blogs, 4 case studies)
//     These already carry a name, a title and a subcopy in services-data.js,
//     industries-data.js and friends. Their SEO is DERIVED from that content
//     rather than retyped, so a copy change in one place cannot leave the
//     search snippet stale. Where the derived wording is wrong for search, add
//     an entry to `overrides` — that wins over the derived value.
//
// SEO COPY IS DRAFT. It was written from the existing page content and has not
// been approved by DTSS. docs/SEO-CONTENT.md lists all 45 for review.

// ---------------------------------------------------------------------------
// Environment
// ---------------------------------------------------------------------------
//
// One variable, VITE_SITE_URL, drives the deployment path, every absolute URL
// and the sitemap — see .env.staging / .env.production.

const rawSiteUrl = import.meta.env.VITE_SITE_URL || "https://www.dtss.in/";

// Normalised to always end in exactly one slash, so joining a path is simple
// string concatenation and can never produce a double slash.
export const SITE_URL = rawSiteUrl.endsWith("/")
  ? rawSiteUrl
  : `${rawSiteUrl}/`;

// Staging is a byte-for-byte copy of production. Letting Google index it would
// put two identical sites in competition for the same keywords, and the
// staging copy would sometimes win. Defaults to false so a build that forgets
// to set the flag is safely non-indexable rather than accidentally live.
export const IS_INDEXABLE = import.meta.env.VITE_SITE_INDEXABLE === "true";

// Absolute URL for a router path. Canonical tags, og:url and the sitemap all
// need the full thing — a relative canonical is ignored by some crawlers and
// og:url must be absolute to resolve at all.
//
// THE TRAILING SLASH IS DELIBERATE. The prerenderer writes each route as a
// directory with an index.html inside it (dist/about/index.html), and Apache's
// mod_dir — DirectorySlash is on by default — answers a request for /about
// with a 301 to /about/ before serving that file. Declaring the canonical as
// /about would therefore point search engines at a URL that redirects, which
// Search Console reports as a canonical mismatch. Pointing at /about/ names
// the URL that actually returns 200.
//
// Internal links are unaffected: they are handled by the router in the client
// and never reach Apache.
export const absoluteUrl = (routePath = "/") => {
  const clean = String(routePath).replace(/^\/+/, "");
  if (!clean) return SITE_URL;
  return `${SITE_URL}${clean}/`;
};

// Absolute URL for a FILE rather than a page.
//
// Deliberately separate from absoluteUrl(): a page is a directory and needs the
// trailing slash, but an asset is a file and must not have one —
// "…/payroll.jpg/" is a different URL that 404s, which silently empties every
// social preview thumbnail.
export const absoluteAssetUrl = (assetPath = "") => {
  const clean = String(assetPath).replace(/^\/+/, "");
  return `${SITE_URL}${clean}`;
};

// ---------------------------------------------------------------------------
// Site-wide defaults
// ---------------------------------------------------------------------------

export const siteConfig = {
  name: "DTSS",
  legalName: "Dusters Total Solutions Services Pvt. Ltd.",
  // Appended to every page title except the homepage, which carries its own.
  titleSuffix: "DTSS",
  // Used when a page supplies no image of its own.
  defaultImage: "images/industries/industries-index.jpg",
  locale: "en_IN",
  twitterCard: "summary_large_image",
};

// ---------------------------------------------------------------------------
// Static pages
// ---------------------------------------------------------------------------
//
// Keyed by the router path so getSeo(pathname) is a direct lookup.
//
// Titles stay under ~60 characters and descriptions under ~160 so neither is
// truncated in a search result. Every title and description across all 45
// pages is unique — duplicates are what trigger Search Console's "Duplicate
// meta descriptions" warning and make pages compete with each other.

export const staticPages = {
  [frontend_paths.HOME]: {
    title: "DTSS — Integrated Facility Management across India",
    description:
      "Technology-enabled Integrated Facility Management for manufacturing, pharma, healthcare, commercial, data centre, residential and education sites across India.",
    keywords: [
      "integrated facility management",
      "facility management company India",
      "IFM services",
      "housekeeping services",
      "DTSS",
    ],
    // The homepage title is already complete; adding the suffix would make it
    // "DTSS — … | DTSS".
    noSuffix: true,
    // The homepage has rendered six FAQs since launch but never described them
    // to a crawler. Same array the section renders.
    faq: faqSection.items,
  },

  [frontend_paths.ABOUT]: {
    title: "About DTSS — An SIS Group enterprise",
    description:
      "Who we are, the values behind the CARE framework and the journey that built DTSS into the facility management arm of SIS Group.",
    keywords: [
      "about DTSS",
      "SIS Group enterprise",
      "facility management company",
      "CARE framework",
    ],
    schema: "AboutPage",
    breadcrumb: [{ name: "About", path: frontend_paths.ABOUT }],
  },

  [frontend_paths.SIS_GROUP]: {
    title: "SIS Group — security, facility management and cash logistics",
    description:
      "DTSS is part of SIS Group, employing more than 2,40,000 people globally and the only NSE/BSE-listed security services company in India.",
    keywords: [
      "SIS Group",
      "SIS India",
      "NSE BSE listed security company",
      "PSARA licence",
    ],
    schema: "AboutPage",
    breadcrumb: [{ name: "SIS Group", path: frontend_paths.SIS_GROUP }],
  },

  [frontend_paths.INDUSTRIES]: {
    title: "Industries we serve — sector-specific facility management",
    description:
      "Seven sector practices, each with its own specialists, SOPs and training. Explore facility management built for your floor, your audits and your risks.",
    keywords: [
      "facility management by industry",
      "sector specific IFM",
      "industries served",
      "manufacturing pharmaceutical healthcare facility management",
    ],
    schema: "CollectionPage",
    breadcrumb: [{ name: "Industries", path: frontend_paths.INDUSTRIES }],
    collection: "industries",
  },

  [frontend_paths.SERVICES]: {
    title: "Our services — eleven facility management service lines",
    description:
      "Engineering to horticulture, pest control to laundry. Scope the service lines you need today and add more as your site grows, all under one contract.",
    keywords: [
      "facility management services",
      "housekeeping services",
      "engineering services",
      "pest control services",
      "service lines",
    ],
    schema: "CollectionPage",
    breadcrumb: [{ name: "Services", path: frontend_paths.SERVICES }],
    collection: "services",
  },

  [frontend_paths.IFM]: {
    title: "IFM 2.0 — technology, ESG and commercial models",
    description:
      "Mechanisation lowers cost and variance, digitisation makes it visible. ESG, compliance and flexible commercial models come standard with every DTSS contract.",
    keywords: [
      "IFM 2.0",
      "facility management technology",
      "ESG facility management",
      "contract models",
    ],
    schema: "CollectionPage",
    breadcrumb: [{ name: "IFM 2.0", path: frontend_paths.IFM }],
    collection: "ifm",
  },

  [frontend_paths.CASE_STUDIES]: {
    title: "Case studies — facility management transformations",
    description:
      "Before, after and the numbers in between. Every DTSS case study is signed off by the client it describes.",
    keywords: [
      "facility management case studies",
      "IFM case study",
      "client results",
      "DTSS case studies",
    ],
    schema: "CollectionPage",
    breadcrumb: [{ name: "Case studies", path: frontend_paths.CASE_STUDIES }],
    collection: "caseStudies",
  },

  [frontend_paths.BLOGS]: {
    title: "Blogs — facility management insight from our practice leads",
    description:
      "Facility management, technology and the people who run sites — written by the people who run them.",
    keywords: [
      "facility management blog",
      "IFM insights",
      "facility management trends",
      "DTSS blog",
    ],
    schema: "CollectionPage",
    breadcrumb: [{ name: "Blogs", path: frontend_paths.BLOGS }],
    collection: "blogs",
  },

  [frontend_paths.LOCATIONS]: {
    title: "Locations — DTSS offices and service areas across India",
    description:
      "Facility management delivered by local teams from our own offices, with the same SOPs, training and reporting at every site.",
    keywords: [
      "DTSS locations",
      "facility management company India",
      "facility management offices",
      "IFM service areas",
    ],
    schema: "CollectionPage",
    breadcrumb: [{ name: "Locations", path: frontend_paths.LOCATIONS }],
    collection: "locations",
  },

  [frontend_paths.GALLERY]: {
    title: "Gallery — meets, conferences and celebrations at DTSS",
    description:
      "Photographs from DTSS meets, conferences, training sessions and celebrations across our sites and offices.",
    keywords: [
      "DTSS gallery",
      "company events",
      "team photographs",
      "DTSS culture",
    ],
    schema: "CollectionPage",
    breadcrumb: [{ name: "Gallery", path: frontend_paths.GALLERY }],
  },

  [frontend_paths.SAMPARK]: {
    title: "Sampark — the DTSS quarterly newsletter",
    description:
      "Read and download Sampark, the quarterly DTSS newsletter covering people, sites, milestones and service updates.",
    keywords: [
      "Sampark newsletter",
      "DTSS newsletter",
      "quarterly newsletter",
      "company updates",
    ],
    schema: "CollectionPage",
    breadcrumb: [{ name: "Sampark", path: frontend_paths.SAMPARK }],
  },

  [frontend_paths.CAREERS]: {
    title: "Careers at DTSS — current vacancies across India",
    description:
      "Open roles across operations, engineering, housekeeping and support functions at DTSS sites and offices throughout India.",
    keywords: [
      "DTSS careers",
      "facility management jobs",
      "housekeeping jobs India",
      "current vacancies",
    ],
    schema: "CollectionPage",
    breadcrumb: [{ name: "Careers", path: frontend_paths.CAREERS }],
  },

  [frontend_paths.RESUME_UPLOAD]: {
    title: "Upload your resume — join the DTSS team",
    description:
      "Send us your CV and our talent team will match it against current and upcoming roles across DTSS sites in India.",
    keywords: [
      "upload resume",
      "submit CV",
      "DTSS recruitment",
      "apply for a job",
    ],
    schema: "WebPage",
    breadcrumb: [{ name: "Upload resume", path: frontend_paths.RESUME_UPLOAD }],
  },

  [frontend_paths.CONTACT]: {
    title: "Contact DTSS — tell us the site, we bring the practice lead",
    description:
      "Share your site details and a sector specialist, not a salesperson, replies within one working day. Or walk into any of our 20+ offices across India.",
    keywords: [
      "contact DTSS",
      "facility management enquiry",
      "request a call back",
      "DTSS offices India",
    ],
    schema: "ContactPage",
    breadcrumb: [{ name: "Contact", path: frontend_paths.CONTACT }],
  },

  [frontend_paths.PRIVACY_POLICY]: {
    title: "Privacy policy",
    description:
      "How DTSS collects, uses, stores and protects personal information submitted through this website.",
    keywords: ["privacy policy", "data protection", "DTSS privacy"],
    // Legal boilerplate carries no search value and can dilute the pages that
    // do. Reachable and crawlable, just not competing in results.
    robots: "noindex, follow",
    schema: "WebPage",
    breadcrumb: [{ name: "Privacy policy", path: frontend_paths.PRIVACY_POLICY }],
  },

  [frontend_paths.COOKIE_POLICY]: {
    title: "Cookie policy",
    description:
      "The cookies this website sets, what each one does and how to control them.",
    keywords: ["cookie policy", "cookies", "DTSS cookies"],
    robots: "noindex, follow",
    schema: "WebPage",
    breadcrumb: [{ name: "Cookie policy", path: frontend_paths.COOKIE_POLICY }],
  },

  // Admin entry points. Never indexable — they are the door to the admin panel
  // and have no business in a search result.
  [frontend_paths.LOGIN]: {
    title: "Sign in",
    description: "Sign in to the DTSS admin panel.",
    robots: "noindex, nofollow",
    excludeFromSitemap: true,
  },
  [frontend_paths.REGISTER]: {
    title: "Create an account",
    description: "Create a DTSS admin account.",
    robots: "noindex, nofollow",
    excludeFromSitemap: true,
  },
};

// ---------------------------------------------------------------------------
// Overrides for derived pages
// ---------------------------------------------------------------------------
//
// Keyed by route path. Anything set here beats the value derived from the
// page's own content. Use it when the on-page headline is good copy but poor
// search copy — a headline like "Managing payroll. Strengthening trust through
// CARE." says nothing a searcher would type.

export const overrides = {
  [servicePath("payroll-services")]: {
    title: "Payroll management services for facility workforces",
    keywords: [
      "payroll management",
      "salary processing",
      "statutory compliance",
      "workforce administration",
    ],
  },
  // Titles for the three services whose slug was broadened for search.
  // A URL promising "staffing" on a page titled only "Business Support
  // Services" is a mismatch a searcher notices in the result — the slug, the
  // title and the H1 should all describe the same thing.
  [servicePath("office-support-staffing-services")]: {
    title: "Office support & staffing services for workplaces",
    keywords: [
      "office support services",
      "temp staffing",
      "front desk and reception services",
      "concierge services",
      "helpdesk management",
    ],
  },
  [servicePath("manufacturing-production-support")]: {
    title: "Production support services for manufacturing plants",
    keywords: [
      "production support services",
      "manufacturing support staff",
      "packaging manpower",
      "production floor management",
    ],
  },
  [servicePath("pharmaceutical-facility-services")]: {
    title: "Pharmaceutical facility services — GMP-compliant support",
    keywords: [
      "pharmaceutical facility management",
      "cleanroom services",
      "GMP compliance",
      "pharma housekeeping",
    ],
  },
  [servicePath("housekeeping-soft-services")]: {
    title: "Soft services — housekeeping and facility hygiene",
    keywords: [
      "soft services",
      "housekeeping",
      "facility hygiene",
      "cleaning services",
    ],
  },
  [industryPath("data-centres")]: {
    keywords: [
      "data centre facility management",
      "data centre cleaning",
      "critical environment management",
    ],
  },
};

export default staticPages;

// ---------------------------------------------------------------------------
// Derived pages
// ---------------------------------------------------------------------------
//
// Each collection maps its existing content onto SEO fields. `title` here is
// the SEARCH title, which is often not the on-page headline: a headline sells
// once you have arrived, a search title has to win the click first. So the
// pattern is "<Name> services/solutions — <what it is>" rather than the CARE
// headline the page displays.
//
// `description` reuses the copy already written for the page, which keeps the
// snippet honest and means it can never drift from what the visitor lands on.

// Trim to a length a search result will actually show, breaking on a word so
// the snippet never ends mid-word.
const clamp = (text = "", max = 158) => {
  const flat = String(text).replace(/\s+/g, " ").trim();
  if (flat.length <= max) return flat;
  return `${flat.slice(0, flat.lastIndexOf(" ", max - 1))}…`;
};

// Pull the items out of a page's `faq` block, if it has one.
const faqItemsFrom = (blocks = []) =>
  (blocks.find((b) => b.type === "faq")?.items || []).filter((i) => i?.question && i?.answer);

const derivedPages = () => {
  const pages = {};

  services.forEach((service) => {
    pages[servicePath(service.slug)] = {
      title: `${service.name} — facility management by DTSS`,
      description: clamp(service.subcopy || service.short),
      keywords: [
        service.name.toLowerCase(),
        "facility management",
        "DTSS services",
      ],
      image: service.banner,
      type: "website",
      schema: "Service",
      entityName: service.name,
      breadcrumb: [
        { name: "Services", path: frontend_paths.SERVICES },
        { name: service.name, path: servicePath(service.slug) },
      ],
      // Read off the page's own blocks rather than duplicated here, so the
      // FAQPage markup can only ever describe questions that are on screen.
      faq: faqItemsFrom(service.blocks),
    };
  });

  industries.forEach((industry) => {
    pages[industryPath(industry.slug)] = {
      title: `${industry.name} facility management services`,
      description: clamp(industry.subcopy || industry.description),
      keywords: [
        `${industry.name.toLowerCase()} facility management`,
        `IFM for ${industry.name.toLowerCase()}`,
        "integrated facility management",
      ],
      image: industry.banner,
      type: "website",
      schema: "Service",
      entityName: `${industry.name} Facility Management`,
      breadcrumb: [
        { name: "Industries", path: frontend_paths.INDUSTRIES },
        { name: industry.name, path: industryPath(industry.slug) },
      ],
      faq: faqItemsFrom(industry.blocks),
    };
  });

  ifmPages.forEach((page) => {
    pages[ifmPath(page.slug)] = {
      title: `${page.name} — IFM 2.0 at DTSS`,
      description: clamp(page.subcopy || page.description),
      keywords: [page.name.toLowerCase(), "IFM 2.0", "facility management"],
      image: page.banner,
      type: "website",
      breadcrumb: [
        { name: "IFM 2.0", path: frontend_paths.IFM },
        { name: page.name, path: ifmPath(page.slug) },
      ],
    };
  });

  // Blogs and case studies are articles, not pages about a service, so they
  // take og:type=article and Article/BreadcrumbList structured data. That is
  // what puts a date and an author in a rich result.
  blogs.forEach((blog) => {
    pages[blogPath(blog.slug)] = {
      title: clamp(blog.title, 62),
      description: clamp(blog.excerpt),
      keywords: [blog.tag, "facility management", "DTSS blog"].filter(Boolean),
      image: blog.image,
      type: "article",
      schema: "Article",
      entityName: blog.title,
      breadcrumb: [
        { name: "Blogs", path: frontend_paths.BLOGS },
        { name: clamp(blog.title, 48), path: blogPath(blog.slug) },
      ],
    };
  });

  // City landing pages. These carry LocalBusiness structured data built from
  // the real office addresses — see buildJsonLd — which is what separates a
  // local landing page from a doorway page in Google's eyes.
  locations.forEach((city) => {
    pages[locationPath(city.slug)] = {
      // The headline already names the city, and siteConfig.titleSuffix
      // appends "| DTSS" — adding the city again gave
      // "…services in Mumbai | Mumbai | DTSS".
      title: clamp(city.headline, 62),
      description: clamp(city.intro),
      keywords: [
        `facility management ${city.name}`,
        `housekeeping services ${city.name}`,
        `facility management company in ${city.name}`,
        `integrated facility management ${city.state}`,
      ],
      image: locationsIndex.banner,
      schema: "LocalBusiness",
      entityName: `${siteConfig.name} — ${city.name}`,
      city: city.slug,
      breadcrumb: [
        { name: "Locations", path: frontend_paths.LOCATIONS },
        { name: city.name, path: locationPath(city.slug) },
      ],
    };
  });

  caseStudies.forEach((study) => {
    const label = study.client || study.sector || "DTSS";
    pages[caseStudyPath(study.slug)] = {
      title: clamp(`${study.title} — case study`, 62),
      description: clamp(study.summary || study.title),
      keywords: [
        `${label} case study`,
        "facility management case study",
        "IFM results",
      ],
      image: study.image,
      type: "article",
      schema: "Article",
      entityName: study.title,
      breadcrumb: [
        { name: "Case studies", path: frontend_paths.CASE_STUDIES },
        { name: clamp(study.title, 48), path: caseStudyPath(study.slug) },
      ],
    };
  });

  return pages;
};

// Built once at module load. The inputs are static config, so there is nothing
// to invalidate.
export const allPages = { ...derivedPages(), ...staticPages };

// Apply overrides last so they beat both derived and static values.
Object.entries(overrides).forEach(([path, patch]) => {
  allPages[path] = { ...(allPages[path] || {}), ...patch };
});

// ---------------------------------------------------------------------------
// The resolver
// ---------------------------------------------------------------------------
//
// Single entry point. Give it a pathname, get back everything <SEO> needs,
// fully resolved — absolute URLs, the robots value for this environment, the
// title with its suffix applied.

export const getSeo = (pathname = "/") => {
  // Router paths have no trailing slash except the homepage.
  const path = pathname !== "/" ? pathname.replace(/\/+$/, "") : "/";
  const page = allPages[path];

  if (!page) {
    // An unmapped route is almost certainly the 404 page. Never index it, and
    // never let it inherit the homepage's description.
    return {
      title: `Page not found | ${siteConfig.titleSuffix}`,
      description: "The page you are looking for is not available.",
      robots: "noindex, follow",
      canonical: absoluteUrl(path),
      url: absoluteUrl(path),
      image: absoluteUrl(siteConfig.defaultImage),
      type: "website",
      keywords: "",
      jsonLd: null,
    };
  }

  const title = page.noSuffix
    ? page.title
    : `${page.title} | ${siteConfig.titleSuffix}`;

  // A page may ask to be noindex (legal, login). Beyond that, the environment
  // decides: staging is noindex,nofollow everywhere regardless of the page.
  const robots = !IS_INDEXABLE
    ? "noindex, nofollow"
    : page.robots || "index, follow";

  const url = absoluteUrl(path);

  // Page images are stored as build-relative paths ("/dtss/demo/images/x.jpg")
  // or already-absolute dtss.in URLs. og:image must be absolute, so normalise.
  const image = toAbsoluteImage(page.image);

  return {
    title,
    description: page.description || "",
    keywords: Array.isArray(page.keywords)
      ? page.keywords.join(", ")
      : page.keywords || "",
    robots,
    canonical: url,
    url,
    image,
    type: page.type || "website",
    jsonLd: buildJsonLd({ ...page, path, title, url, image }),
  };
};

// Images arrive in three shapes and only one of them is usable in og:image.
const toAbsoluteImage = (value) => {
  if (!value) return absoluteAssetUrl(siteConfig.defaultImage);
  if (/^https?:\/\//i.test(value)) return value;
  // siteImage() output already carries the deployment base ("/dtss/demo/…"),
  // which would double up if concatenated onto SITE_URL — giving
  // https://dtss.in/dtss/demo/images/x.jpg. Strip the base, not the SITE_URL
  // path: the two are the same in a correctly configured build, but during a
  // mode switch they can disagree, and BASE_URL is what siteImage() actually
  // used to build the string.
  const base = import.meta.env.BASE_URL || "/";
  const str = String(value);
  const bare = str.startsWith(base)
    ? str.slice(base.length)
    : str.replace(/^\/+/, "");
  return absoluteAssetUrl(bare);
};

// ---------------------------------------------------------------------------
// Structured data
// ---------------------------------------------------------------------------

// Top-level navigation, as it appears in the schema on the homepage.
//
// Paths, not URLs — absoluteUrl() turns them into absolute links at build
// time, which is what keeps them on the right domain for the environment and
// identical to the canonical of the page they point at. Writing the URLs out
// by hand is how a list like this ends up on the wrong domain, or with a
// stray leading space that makes the link invalid.
export const SITE_NAVIGATION = [
  { name: "Home", path: frontend_paths.HOME },
  { name: "Services", path: frontend_paths.SERVICES },
  { name: "About", path: frontend_paths.ABOUT },
  { name: "Contact", path: frontend_paths.CONTACT },
];

// Cities DTSS operates in, as schema.org areaServed.
//
// Listed once and reused by both the Organization and every Service node, so
// the two can never drift apart. Naming cities rather than just "India" is
// what gives search engines something to match a local query against — someone
// searching "facility management company in Pune" is looking for a different
// answer than someone searching nationally.
//
// Edit this list when the footprint changes; nothing else needs touching.
export const SERVICE_AREAS = [
  "Mumbai",
  "Pune",
  "Navi Mumbai",
  "Bengaluru",
  "Chennai",
  "Hyderabad",
  "Ahmedabad",
  "Delhi",
  "Gurugram",
  "Noida",
  "Kolkata",
  "Chandigarh",
];

const areaServed = () =>
  SERVICE_AREAS.map((name) => ({ "@type": "City", name }));

const organisationSchema = () => ({
  "@type": "Organization",
  "@id": `${SITE_URL}#organization`,
  name: siteConfig.name,
  legalName: siteConfig.legalName,
  url: SITE_URL,
  logo: absoluteAssetUrl(siteConfig.defaultImage),
  parentOrganization: { "@type": "Organization", name: "SIS Group" },
  areaServed: areaServed(),

  // sameAs is how a search engine confirms that these profiles and this
  // website are the same organisation. It is what populates the social links
  // in a Knowledge Panel, and it stops a competitor's or an impostor's page
  // being associated with the brand.
  //
  // Read from siteInfo.social — the same array the footer renders — so adding
  // a network in one place updates the icons and the structured data together.
  sameAs: siteInfo.social.map((item) => item.href),
});

// What each index page lists. Read straight off the same config the pages
// render from, so the ItemList can never disagree with what is on screen.
const collectionItems = (key) => {
  switch (key) {
    case "services":
      return services.map((x) => ({ name: x.name, path: servicePath(x.slug) }));
    case "industries":
      return industries.map((x) => ({ name: x.name, path: industryPath(x.slug) }));
    case "ifm":
      return ifmPages.map((x) => ({ name: x.name, path: ifmPath(x.slug) }));
    case "blogs":
      return blogs.map((x) => ({ name: x.title, path: blogPath(x.slug) }));
    case "caseStudies":
      return caseStudies.map((x) => ({ name: x.title, path: caseStudyPath(x.slug) }));
    case "locations":
      return locations.map((x) => ({ name: x.name, path: locationPath(x.slug) }));
    default:
      return [];
  }
};

const buildJsonLd = (page) => {
  const graph = [];

  // Organization and WebSite belong on the homepage only — repeating them on
  // all 45 pages adds bytes without adding meaning, and Google reads them once.
  if (page.path === frontend_paths.HOME) {
    graph.push(organisationSchema());
    graph.push({
      "@type": "WebSite",
      "@id": `${SITE_URL}#website`,
      url: SITE_URL,
      name: siteConfig.name,
      publisher: { "@id": `${SITE_URL}#organization` },
    });

    // Top-level navigation, declared on the homepage only.
    //
    // NOTE ON THE TYPE. This is modelled as a BreadcrumbList because that is
    // what was asked for, but it is worth knowing it is not what a breadcrumb
    // means: a BreadcrumbList describes the trail to the CURRENT page
    // (Home > Services > Payroll Services), which is exactly what the
    // per-page breadcrumbs further down this function already emit for 30
    // pages. A flat list of menu links is a navigation menu, and the schema
    // type for that is SiteNavigationElement. Google may ignore a breadcrumb
    // that does not describe a hierarchy.
    //
    // It is declared only on the homepage so it can never collide with a page
    // that already has a real breadcrumb trail — two BreadcrumbList nodes on
    // one page leave the crawler to guess which is authoritative.
    //
    // To switch it to the semantically correct form, change "@type" to
    // "SiteNavigationElement" and swap itemListElement for a plain name/url
    // pair per link.
    graph.push({
      "@type": "BreadcrumbList",
      "@id": `${SITE_URL}#navigation`,
      itemListElement: SITE_NAVIGATION.map((entry, index) => ({
        "@type": "ListItem",
        position: index + 1,
        name: entry.name,
        // Built through absoluteUrl() rather than written out, so these follow
        // the environment and stay byte-identical to each page's canonical.
        item: absoluteUrl(entry.path),
      })),
    });
  }

  // Main pages — the ones reached straight from the nav. Without this they
  // carried no structured data at all: a crawler landing on /services saw a
  // page with a title and nothing telling it what the page IS, while the 11
  // service pages below it were fully described. These are the entry points
  // most people and most crawlers hit first.
  if (["AboutPage", "ContactPage", "CollectionPage", "WebPage"].includes(page.schema)) {
    const node = {
      "@type": page.schema,
      "@id": `${page.url}#webpage`,
      url: page.url,
      name: page.title,
      description: page.description,
      isPartOf: { "@id": `${SITE_URL}#website` },
      about: { "@id": `${SITE_URL}#organization` },
    };
    if (page.image) node.primaryImageOfPage = page.image;
    graph.push(node);

    // An index page is a list, and saying so is what lets Google treat it as
    // one — the same markup that drives carousel results. mainEntity points at
    // the ItemList so the two nodes are explicitly related rather than just
    // sitting side by side.
    const items = collectionItems(page.collection);
    if (items.length) {
      node.mainEntity = { "@id": `${page.url}#list` };
      graph.push({
        "@type": "ItemList",
        "@id": `${page.url}#list`,
        numberOfItems: items.length,
        itemListElement: items.map((item, index) => ({
          "@type": "ListItem",
          position: index + 1,
          name: item.name,
          url: absoluteUrl(item.path),
        })),
      });
    }
  }

  if (page.schema === "Service") {
    graph.push({
      "@type": "Service",
      name: page.entityName || page.title,
      description: page.description,
      serviceType: page.entityName,
      provider: {
        "@type": "Organization",
        name: siteConfig.name,
        url: SITE_URL,
      },
      areaServed: areaServed(),
    });
  }

  if (page.schema === "Article") {
    graph.push({
      "@type": "Article",
      headline: page.entityName || page.title,
      description: page.description,
      image: page.image,
      mainEntityOfPage: { "@type": "WebPage", "@id": page.url },
      publisher: {
        "@type": "Organization",
        name: siteConfig.name,
        url: SITE_URL,
      },
    });
  }

  // LocalBusiness — one node per real office in the city.
  //
  // THIS IS WHAT MAKES A CITY PAGE LEGITIMATE. A set of pages that differ only
  // by a swapped city name is a doorway page, and Google filters those out.
  // A verifiable postal address that is genuinely in that city is the opposite
  // signal, and it is the thing worth marking up.
  //
  // Addresses come from the same `offices` array the page renders, which comes
  // from contact-data.js — so schema and visible content cannot disagree, and
  // adding a branch to the branch list updates both.
  //
  // Each office gets its own node rather than one node per city: they are
  // separate premises with separate addresses, and collapsing five Bengaluru
  // offices into one would mean marking up an address that is not where the
  // other four are. `parentOrganization` ties them back to the company.
  if (page.schema === "LocalBusiness") {
    const city = locations.find((entry) => entry.slug === page.city);

    (city?.offices || []).forEach((office, index) => {
      graph.push({
        "@type": "LocalBusiness",
        "@id": `${page.url}#office-${index + 1}`,
        name: `${siteConfig.name} — ${office.name}`,
        description: page.description,
        url: page.url,
        image: page.image,
        address: {
          "@type": "PostalAddress",
          // The street line is kept whole rather than split into
          // streetAddress/locality/postalCode: the source is one free-text
          // field from the branch locator, and splitting it with a regex would
          // produce confidently wrong structured data. A single correct
          // streetAddress beats four guessed fields.
          streetAddress: office.address,
          addressLocality: office.city,
          addressRegion: office.state,
          addressCountry: "IN",
        },
        parentOrganization: { "@id": `${SITE_URL}#organization` },
        areaServed: { "@type": "City", name: city.name },
      });
    });
  }

  // FAQPage. Google requires every Q&A here to be visible on the page, which
  // is why `faq` is always lifted off the rendered content rather than written
  // separately.
  //
  // WORTH KNOWING: since August 2023 Google shows FAQ rich results only for
  // government and health sites, so this will not produce the expandable
  // questions under a result for DTSS. It still earns its place — it tells
  // crawlers and assistants what the page answers, and feeds AI summaries —
  // but nobody should expect a visible change in the SERP from it.
  if (page.faq?.length) {
    graph.push({
      "@type": "FAQPage",
      "@id": `${page.url}#faq`,
      mainEntity: page.faq.map((item) => ({
        "@type": "Question",
        name: item.question,
        acceptedAnswer: { "@type": "Answer", text: item.answer },
      })),
    });
  }

  // A breadcrumb trail is what turns the grey URL line in a search result into
  // "dtss.in › Services › Payroll Services".
  if (page.breadcrumb?.length) {
    graph.push({
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
        ...page.breadcrumb.map((crumb, index) => ({
          "@type": "ListItem",
          position: index + 2,
          name: crumb.name,
          item: absoluteUrl(crumb.path),
        })),
      ],
    });
  }

  if (!graph.length) return null;
  return { "@context": "https://schema.org", "@graph": graph };
};

// ---------------------------------------------------------------------------
// Route enumeration — used by the sitemap generator and the prerenderer
// ---------------------------------------------------------------------------
//
// Derived from the same map the pages themselves read, so a new service cannot
// appear on the site while going missing from the sitemap.

export const getIndexableRoutes = () =>
  Object.entries(allPages)
    .filter(
      ([, page]) =>
        !page.excludeFromSitemap && !(page.robots || "").includes("noindex"),
    )
    .map(([path]) => path)
    .sort();

// Everything the prerenderer should emit an HTML file for. Wider than the
// sitemap: a noindex page still needs its robots tag in the static HTML, or a
// crawler that never runs JavaScript would never see the instruction.
export const getPrerenderRoutes = () => Object.keys(allPages).sort();
