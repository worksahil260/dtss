import siteImage from "@/utils/site-image";
import { branches } from "@/config/contact-data";
import frontend_paths, { industryPath, servicePath } from "@/config/frontend-route-paths";

// City landing pages — /locations/<slug>
//
// COPY SOURCE: "DTSS Website Revised Content" (Google Doc), Location section,
// Page 1 – Mumbai and Page 2 – Bengaluru. Written by the client's content
// writer, so the headlines, overviews, CARE pillars and CTAs below are their
// words, not placeholders. The earlier invented copy — areas-covered lists,
// FAQs and "serving since" years — has been removed rather than kept
// alongside, so there is nothing unapproved left on these pages.
//
// ⚠️ ONE THING STILL NEEDS A DECISION BEFORE PUBLICATION
//
// The writer flagged it themselves, twice, in the source document:
//
//   "Industry and service counts represent the overall DTSS portfolio.
//    Regional availability needs confirmation before publication."
//
// So "7 Industry Verticals" and "11 Service Categories" are company-wide
// figures shown on a page about one city. That footnote is rendered on the
// page (see `statsFootnote`) rather than dropped, because quietly presenting a
// national figure as a city figure is the kind of claim a client gets asked
// about. Delete the footnote once the regional numbers are confirmed.
//
// MOVING THIS TO THE DATABASE LATER
//
// Shaped like a content record on purpose: flat fields and arrays of plain
// objects, no JSX. A `locations` table takes it column for column, so the
// admin screen can replace this file without the page template changing.

// Offices are not duplicated here. contact-data.js is the single source for
// addresses, so adding a branch there makes it appear on the city page, the
// contact page and the LocalBusiness schema at once, and the three can never
// disagree.
//
// `cities` lets one page claim more than one branch city: the Mumbai page
// shows the Navi Mumbai office because the writer grouped it under "the Mumbai
// Metropolitan Region", and someone searching for Mumbai considers Vashi part
// of that market.
const officesIn = (cities) => branches.filter((branch) => cities.includes(branch.city));

// Section 5 on both pages. Identical for the two cities in the source document
// — the writer's note on the Bengaluru page reads "The service cards can
// follow the same structure as the Mumbai page" — so it is declared once.
//
// The descriptions are the writer's, which are shorter than the `short` field
// in services-data.js and sized for a card grid.
export const locationSolutions = [
  { slug: "engineering-services", name: "Engineering Services", description: "Technical operations and infrastructure maintenance." },
  { slug: "housekeeping-soft-services", name: "Soft Services", description: "Professional cleaning, hygiene and housekeeping solutions." },
  { slug: "office-support-staffing", name: "Business Support Services", description: "Support for everyday business operations." },
  { slug: "manufacturing-production-support", name: "Production Support Services", description: "Operational support for manufacturing environments." },
  { slug: "horticulture", name: "Horticulture Services", description: "Landscape and green space maintenance." },
  { slug: "pest-control", name: "Pest Control Services", description: "Pest management solutions for facility environments." },
  { slug: "hospitality", name: "Hospitality Services", description: "Professional hospitality and workplace support." },
  { slug: "pharmaceutical-facility", name: "Pharma Solutions", description: "Specialised facility support for pharmaceutical environments." },
  { slug: "floor-care", name: "Floor Care Services", description: "Professional floor maintenance solutions." },
  { slug: "laundry-management", name: "Laundry Management", description: "Organised laundry and linen management services." },
  { slug: "payroll", name: "Payroll Services", description: "Payroll administration and workforce support." },
].map((solution) => ({ ...solution, href: servicePath(solution.slug) }));

// The writer's footnote on the Our Presence stats, shown on both pages.
export const statsFootnote =
  "Industry and service counts represent the overall DTSS portfolio. Regional availability is being confirmed.";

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

    // --- Section 1: hero ---
    headline: "Integrated Facility Management Services in Mumbai",
    intro:
      "Delivering reliable, compliant and technology-enabled facility management solutions to support businesses across the Mumbai Metropolitan Region.",
    heroCta: { label: "Connect With Our Mumbai Team", href: `${frontend_paths.CONTACT}#form` },

    // --- Section 2: overview ---
    overview: {
      title: "Local Presence. Integrated Expertise.",
      paragraphs: [
        "As one of India's leading Integrated Facility Management service providers, DTSS brings its operational expertise to businesses across the Mumbai Metropolitan Region.",
        "With offices in Andheri, Goregaon and Navi Mumbai, DTSS offers integrated solutions that address the diverse facility management requirements of commercial establishments, manufacturing facilities, healthcare institutions and other business environments.",
        "Through its CARE philosophy, skilled workforce and technology-enabled solutions, DTSS helps organisations maintain safe, compliant and efficient facilities.",
      ],
    },

    // --- Section 3: our presence ---
    presence: {
      title: "Closer to Your Business",
      description:
        "Our regional office and branch network support local coordination, service delivery and operational requirements across the Mumbai Metropolitan Region.",
    },
    highlights: [
      { value: "3", label: "Offices" },
      { value: "7", label: "Industry Verticals" },
      { value: "11", label: "Service Categories" },
    ],

    // --- Section 4: industries ---
    // Order is the writer's, and differs between the two cities on purpose —
    // Mumbai leads with Commercial Spaces, Bengaluru with Data Centres.
    industriesSection: {
      title: "Specialised Expertise Across Diverse Industries",
      description:
        "DTSS understands the distinct operational requirements of different industries and offers facility management solutions aligned with their business environments.",
      cta: { label: "Explore Our Industries", href: frontend_paths.INDUSTRIES },
      order: [
        "commercial-facility-management",
        "manufacturing-facility-management",
        "pharmaceutical-facility-management",
        "healthcare-facility-management",
        "data-centre-facility-management",
        "residential-facility-management",
        "education-facility-management",
      ],
    },

    // --- Section 5: solutions ---
    solutionsSection: {
      title: "Comprehensive Solutions. One Integrated Approach.",
      description:
        "From engineering and technical operations to workplace hygiene and business support, DTSS offers a comprehensive portfolio of facility management solutions.",
      cta: { label: "Explore Our Solutions", href: frontend_paths.SERVICES },
    },

    // --- Section 6: CARE advantage ---
    care: {
      title: "Every Facility. Every Service. Built Around CARE.",
      pillars: [
        { letter: "C", name: "Compliance", description: "Facility operations aligned with applicable statutory and safety requirements." },
        { letter: "A", name: "Assurance", description: "Defined service processes and quality-focused delivery." },
        { letter: "R", name: "Reliability", description: "Dependable operational support to maintain business continuity." },
        { letter: "E", name: "Efficiency", description: "Effective utilisation of people, processes and technology." },
      ],
    },

    // --- Section 7: offices ---
    officesSection: {
      title: "Find a DTSS Office Near You",
      description:
        "Connect with our regional and branch offices across the Mumbai Metropolitan Region for your facility management requirements.",
    },
    offices: officesIn(["Mumbai", "Navi Mumbai"]),

    // --- Section 8: closing CTA ---
    closing: {
      title: "Your Facility Management Partner in Mumbai",
      description:
        "Connect with our Mumbai team to explore integrated facility management solutions tailored to your operational requirements.",
      cta: { label: "Get in Touch", href: `${frontend_paths.CONTACT}#form` },
    },
  },

  {
    slug: "bengaluru",
    name: "Bengaluru",
    state: "Karnataka",

    headline: "Integrated Facility Management Services in Bengaluru",
    intro:
      "Supporting dynamic business environments with specialised expertise, dependable facility operations and technology-enabled solutions.",
    heroCta: { label: "Connect With Our Bengaluru Team", href: `${frontend_paths.CONTACT}#form` },

    overview: {
      title: "Strong Foundations. Integrated Facility Management.",
      paragraphs: [
        "Bengaluru is home to DTSS's corporate office and forms an important part of its operational network in India.",
        "With offices across Vasanth Nagar, HSR Layout, Electronic City, Mahadevapura and Bidadi, DTSS brings integrated facility management expertise closer to businesses across the region.",
        "From technology-driven workplaces and data centres to manufacturing facilities and commercial establishments, DTSS offers solutions that address diverse operational requirements through skilled professionals, structured processes and its CARE philosophy.",
      ],
    },

    presence: {
      title: "A Strong Regional Network",
      description:
        "Our corporate office and regional branch network support service coordination and facility management requirements across Bengaluru and surrounding areas.",
    },
    highlights: [
      { value: "5", label: "Offices" },
      { value: "7", label: "Industry Verticals" },
      { value: "11", label: "Service Categories" },
    ],

    industriesSection: {
      title: "Facility Expertise for Evolving Business Environments",
      description:
        "DTSS offers industry-specific facility management solutions that address the operational, technical and compliance requirements of diverse business sectors.",
      cta: { label: "Explore Our Industries", href: frontend_paths.INDUSTRIES },
      order: [
        "data-centre-facility-management",
        "commercial-facility-management",
        "manufacturing-facility-management",
        "pharmaceutical-facility-management",
        "healthcare-facility-management",
        "residential-facility-management",
        "education-facility-management",
      ],
    },

    solutionsSection: {
      title: "Integrated Solutions for Operational Excellence",
      description:
        "DTSS combines technical expertise, professional facility services and business support solutions to help organisations maintain efficient and dependable operations.",
      cta: { label: "Explore Our Solutions", href: frontend_paths.SERVICES },
    },

    care: {
      title: "A Consistent Framework for Facility Excellence",
      pillars: [
        { letter: "C", name: "Compliance", description: "Structured processes that support regulatory and operational requirements." },
        { letter: "A", name: "Assurance", description: "Quality-focused service delivery and operational accountability." },
        { letter: "R", name: "Reliability", description: "Consistent facility support across diverse business environments." },
        { letter: "E", name: "Efficiency", description: "Technology, workforce and process integration for effective operations." },
      ],
    },

    officesSection: {
      title: "Connect With Our Bengaluru Offices",
      description:
        "Find your nearest DTSS office to discuss your facility management and operational support requirements.",
    },
    offices: officesIn(["Bengaluru"]),

    closing: {
      title: "Your Facility Management Partner in Bengaluru",
      description:
        "Discover how DTSS can support your business with integrated facility management solutions aligned with your operational needs.",
      cta: { label: "Get in Touch", href: `${frontend_paths.CONTACT}#form` },
    },
  },
];

export const getLocation = (slug) => locations.find((location) => location.slug === slug);

// Every other city, for the "also serving" links at the foot of each page.
// Internal links between the city pages are what stop them being orphans.
export const otherLocations = (slug) => locations.filter((location) => location.slug !== slug);

// Re-exported so the page can order its industry cards the writer's way
// without importing the path helper itself.
export const industryHref = industryPath;
