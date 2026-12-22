import siteImage from "@/utils/site-image";
import { branches } from "@/config/contact-data";

// City landing pages — /locations/<slug>
//
// ⚠️ PLACEHOLDER CONTENT — NOT CLIENT-APPROVED ⚠️
//
// Everything marked `// TODO(client)` below was written to fill the layout so
// the pages can be reviewed. It is plausible but UNVERIFIED, and must be
// replaced with real figures before this goes anywhere near production. The
// fields that are NOT marked are derived from data already in the repo and are
// safe: office addresses come from contact-data.js (the dtss.in branch
// locator), and the service and industry lists are the real ones.
//
// WHY CITY PAGES NEED REAL CONTENT
//
// A set of pages that differ only by a swapped city name is what Google calls
// a doorway page, and they get filtered out of results — occasionally with a
// manual action attached. What makes a local landing page legitimate is
// something true that is specific to that city. DTSS has exactly that: real
// offices with real street addresses, five in Bengaluru and three around
// Mumbai. Those are the anchor of each page; the editorial copy is secondary.
//
// So when this content is replaced, keep the per-city parts genuinely
// different — the areas list, the FAQs, the intro. Do not let them collapse
// into one paragraph with the name changed.
//
// MOVING THIS TO THE DATABASE LATER
//
// This file is shaped like a content record on purpose: flat fields, arrays of
// plain objects, no JSX. A `locations` table takes these column for column —
// slug, name, state, headline, intro, areas (JSON), highlights (JSON), faqs
// (JSON) — so the admin screen can replace this file without the page
// template changing.

// Offices are not duplicated here. contact-data.js is the single source for
// addresses, and a page asks it for the offices in its own city — so adding a
// branch there makes it appear on the city page automatically, and the two can
// never disagree.
//
// `cities` lets one page claim more than one branch city: the Mumbai page
// should show the Navi Mumbai office, because someone searching for staff in
// Mumbai considers Vashi part of the same market.
const officesIn = (cities) => branches.filter((branch) => cities.includes(branch.city));

export const locationsIndex = {
  eyebrow: "Locations",
  title: "On the ground where your sites are.",
  description:
    "Facility management delivered by local teams out of our own offices, with the same SOPs, training and reporting at every site.",
  banner: siteImage("resources/contact_us.jpg"),
};

export const locations = [
  {
    slug: "mumbai",
    name: "Mumbai",
    state: "Maharashtra",
    // Used in <title> and the H1. Kept per city rather than generated, so a
    // city can be given its own angle instead of a template.
    headline: "Integrated facility management services in Mumbai",
    // TODO(client): verify before production
    intro:
      "Our Mumbai teams run housekeeping, engineering and support services across commercial towers, pharmaceutical plants and healthcare campuses in the MMR — operated from our Andheri East regional office with branches in Goregaon and Navi Mumbai.",
    offices: officesIn(["Mumbai", "Navi Mumbai"]),
    // TODO(client): confirm the areas actually serviced
    areas: [
      "Andheri East & West",
      "Bandra Kurla Complex",
      "Lower Parel",
      "Goregaon & Malad",
      "Powai",
      "Thane",
      "Navi Mumbai — Vashi, Sanpada, Turbhe",
      "Taloja & Rabale industrial belts",
    ],
    // TODO(client): every number here is a placeholder
    highlights: [
      { label: "Offices in the region", value: "3" },
      { label: "Serving since", value: "2012" },
      { label: "Response time", value: "24 hrs" },
    ],
    // TODO(client): rewrite with real answers
    faqs: [
      {
        question: "Which parts of Mumbai does DTSS cover?",
        answer:
          "We service sites across the Mumbai Metropolitan Region, from the island city through the western and central suburbs to Navi Mumbai and the Taloja and Rabale industrial belts. Our Andheri East office coordinates deployment across all three.",
      },
      {
        question: "How quickly can staff be deployed at a Mumbai site?",
        answer:
          "For most requirements we complete a site survey within one working day and present a manning plan with costs shortly after. Deployment timelines depend on headcount, shift pattern and any client-specific background checks.",
      },
      {
        question: "Does DTSS handle statutory compliance for Mumbai sites?",
        answer:
          "Yes. PF, ESIC, professional tax, minimum wages and contract labour licensing are managed centrally and the compliance documents are submitted with each monthly invoice.",
      },
      {
        question: "Can one contract cover several Mumbai locations?",
        answer:
          "Yes. Multi-site clients in the region run under a single contract with one point of contact, consolidated billing and a single reporting dashboard across all their sites.",
      },
    ],
  },
  {
    slug: "bengaluru",
    name: "Bengaluru",
    state: "Karnataka",
    headline: "Integrated facility management services in Bengaluru",
    // TODO(client): verify before production
    intro:
      "Bengaluru is where DTSS is headquartered. Five offices across the city — Vasanth Nagar, HSR Layout, Electronic City, Mahadevapura and Bidadi — put a supervisor within reach of every major tech park and industrial corridor in the region.",
    offices: officesIn(["Bengaluru"]),
    // TODO(client): confirm the areas actually serviced
    areas: [
      "Vasanth Nagar & CBD",
      "HSR Layout & Koramangala",
      "Electronic City",
      "Whitefield & Mahadevapura",
      "Outer Ring Road — Marathahalli to Hebbal",
      "Bidadi & Ramanagara industrial belt",
      "Peenya & Yeshwanthpur",
      "Devanahalli & airport corridor",
    ],
    // TODO(client): every number here is a placeholder
    highlights: [
      { label: "Offices in the city", value: "5" },
      { label: "Head office since", value: "2009" },
      { label: "Response time", value: "24 hrs" },
    ],
    // TODO(client): rewrite with real answers
    faqs: [
      {
        question: "Where is the DTSS head office in Bengaluru?",
        answer:
          "Our head office is at Corporate Miller, Thimmaiah Road, Vasanth Nagar, in front of the BBMP office. We also run branches in HSR Layout, Electronic City, Mahadevapura and Bidadi.",
      },
      {
        question: "Does DTSS service tech parks and SEZ campuses?",
        answer:
          "Yes. Commercial and IT/ITES campuses are one of our core sectors, covering housekeeping, technical services, front-of-house and support staff under a single integrated contract.",
      },
      {
        question: "Can DTSS support manufacturing units around Bidadi?",
        answer:
          "Yes. Our Bidadi office was opened to serve the industrial belt towards Ramanagara, covering production support, soft services and engineering for manufacturing clients.",
      },
      {
        question: "Is the same team available across all Bengaluru sites?",
        answer:
          "Each site has its own deployed team, but they work to the same SOPs, training programme and audit standard, under one account manager who covers all of a client's locations in the city.",
      },
    ],
  },
];

export const getLocation = (slug) => locations.find((location) => location.slug === slug);

// Every other city, for the "also serving" links at the foot of each page.
// Internal links between the city pages are what stop them being orphans.
export const otherLocations = (slug) => locations.filter((location) => location.slug !== slug);
