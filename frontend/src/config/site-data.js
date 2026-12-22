import frontend_paths, { ifmPath, industryPath, locationPath, servicePath } from "./frontend-route-paths";
import { locations } from "./locations-data";
import { industries } from "./industries-data";
import { services } from "./services-data";
import { ifmPages } from "./ifm-data";
import dtssImage from "@/utils/dtss-image";

export const siteInfo = {
  name: "DTSS",
  legalName: "Dusters Total Solutions Services Pvt. Ltd.",
  tagline: "An SIS Group enterprise",
  phone: "+91 90049 96868",
  phoneAlt: "080 7646 4444",
  email: "contactus@dtss.in",
  address: "#332/1, Corporate Miller, 3rd Floor, Thimmaiah Road, Vasanth Nagar, Bengaluru 560 052",
  logo: dtssImage("img/logo.png"),
  brandDescription:
    "DTSS, an SIS Group enterprise, delivers technology-enabled Integrated Facility Management solutions across diverse industries, driven by its CARE philosophy.",
  brandClosingLine: "Every Facility. Every Operation. Driven by CARE.",
  social: [
    { label: "LinkedIn", href: "https://www.linkedin.com/company/dusters-total-solution-services-private-limited" },
    { label: "Facebook", href: "https://www.facebook.com/DustersTotalSolutionsServices" },
    { label: "Instagram", href: "https://www.instagram.com/dusterstotalsolutionsservices/" },
    { label: "X", href: "https://twitter.com/dtss_india" },
  ],
};

// top navigation: items with `children` open a dropdown / accordion
export const navLinks = [
  {
    label: "Industries",
    href: frontend_paths.INDUSTRIES,
    description: "Sector practices with their own SOPs and training.",
    children: industries.map((industry) => ({
      label: industry.name,
      href: industryPath(industry.slug),
      description: industry.description,
    })),
  },
  {
    label: "Services",
    href: frontend_paths.SERVICES,
    description: "Eleven service lines under one contract.",
    children: services.map((service) => ({
      label: service.name,
      href: servicePath(service.slug),
    })),
  },
  {
    label: "IFM 2.0",
    href: frontend_paths.IFM,
    description: "Technology, ESG and commercial models.",
    children: ifmPages.map((page) => ({
      label: page.name,
      href: ifmPath(page.slug),
      description: page.description,
    })),
  },
  {
    label: "About",
    href: frontend_paths.ABOUT,
    children: [
      { label: "DTSS overview", href: frontend_paths.ABOUT, description: "Who we are, our values and our journey." },
      { label: "SIS Group overview", href: frontend_paths.SIS_GROUP, description: "The billion-dollar group behind DTSS." },
      { label: "Compliance", href: ifmPath("compliance"), description: "CSR, annual reports and statutory filings." },
      { label: "POSH policy", href: dtssImage("Posh-Policy.pdf"), description: "Prevention of sexual harassment policy (PDF)." },
    ],
  },
  {
    label: "Resources",
    href: frontend_paths.CASE_STUDIES,
    children: [
      { label: "Case studies", href: frontend_paths.CASE_STUDIES, description: "Transformations, documented." },
      { label: "Blogs", href: frontend_paths.BLOGS, description: "Thinking from our practice leads." },
      { label: "Gallery", href: frontend_paths.GALLERY, description: "Meets, conferences and celebrations." },
      { label: "Sampark", href: frontend_paths.SAMPARK, description: "Our quarterly newsletter." },
    ],
  },
  {
    label: "Locations",
    href: frontend_paths.LOCATIONS,
    description: "Local teams, run from our own offices.",
    // Generated from locations-data.js rather than listed by hand, so adding a
    // city adds it to the menu — there is no second place to remember.
    children: locations.map((city) => ({
      label: city.name,
      href: locationPath(city.slug),
      description: `${city.offices.length} ${city.offices.length === 1 ? "office" : "offices"} in ${city.state}.`,
    })),
  },
  {
    label: "Careers",
    href: frontend_paths.CAREERS,
    children: [
      { label: "Current vacancies", href: frontend_paths.CAREERS, description: "Open roles across India." },
      { label: "Upload resume", href: frontend_paths.RESUME_UPLOAD, description: "Send us your CV." },
    ],
  },
];

export const navCta = {
  primary: { label: "Book a free consultation", href: `${frontend_paths.CONTACT}#form` },
  secondary: { label: "Contact", href: frontend_paths.CONTACT },
};

export const footerColumns = [
  {
    title: "Industries",
    links: industries.map((industry) => ({ label: industry.name, href: industryPath(industry.slug) })),
  },
  {
    title: "Services",
    links: services.slice(0, 8).map((service) => ({ label: service.name, href: servicePath(service.slug) })),
  },
  {
    title: "Company",
    links: [
      { label: "About DTSS", href: frontend_paths.ABOUT },
      { label: "SIS Group", href: frontend_paths.SIS_GROUP },
      { label: "ESG", href: ifmPath("esg") },
      { label: "Compliance", href: ifmPath("compliance") },
      { label: "Careers", href: frontend_paths.CAREERS },
      { label: "Contact & branches", href: frontend_paths.CONTACT },
      { label: "Client login", href: frontend_paths.LOGIN },
    ],
  },
  {
    title: "Resources",
    links: [
      { label: "Case studies", href: frontend_paths.CASE_STUDIES },
      { label: "Blogs", href: frontend_paths.BLOGS },
      { label: "Gallery", href: frontend_paths.GALLERY },
      { label: "Sampark newsletter", href: frontend_paths.SAMPARK },
      { label: "Digitisation", href: ifmPath("digitisation") },
      { label: "Automation", href: ifmPath("automation") },
    ],
  },
];

export const footerLegalLinks = [
  { label: "Privacy policy", href: frontend_paths.PRIVACY_POLICY },
  { label: "Cookie policy", href: frontend_paths.COOKIE_POLICY },
  { label: "POSH policy", href: dtssImage("Posh-Policy.pdf") },
];
