import dtssImage from "@/utils/dtss-image";
import siteImage from "@/utils/site-image";
import frontend_paths, { blogPath, caseStudyPath, ifmPath, industryPath, servicePath } from "./frontend-route-paths";
import { industries } from "./industries-data";
import { services } from "./services-data";
import { blogs, caseStudies } from "./resources-data";
import {
  BedDouble,
  Building2,
  ConciergeBell,
  Factory,
  FlaskConical,
  GraduationCap,
  HeartPulse,
  Server,
  ShoppingBag,
  Sparkles,
  TrendingDown,
} from "lucide-react";

// SECTION 1 — hero banner
export const heroData = {
  eyebrow: "Integrated facility management",
  title: { before: "Integrated Facility Management. Driven by ", highlight: "CARE", after: "." },
  subheadline: "Compliance. Assurance. Reliability. Efficiency.",
  description:
    "Delivering smarter, safer and more efficient facility operations through skilled people, advanced technology and industry-specific expertise.",
  primaryCta: { label: "Explore our solutions", href: frontend_paths.SERVICES },
  secondaryCta: { label: "Book a free facility audit", href: `${frontend_paths.CONTACT}#form` },
  image: siteImage("home-page/home-page-ifm.jpg"),
  imageAlt: "DTSS operator running a scrubber drier on a production floor",
};

// SECTION 2 — about us / overview
export const aboutSection = {
  eyebrow: "01 — About us",
  title: "What Makes DTSS a Trusted Facility Management Partner?",
  paragraphs: [
    "Dusters Total Solutions Services (DTSS), an SIS Group enterprise, is one of India's leading Integrated Facility Management service providers.",
    "Combining skilled professionals, technology and structured operational processes, we deliver customised solutions across diverse industries.",
    "Driven by our CARE philosophy, we help businesses strengthen compliance, ensure service quality, enhance operational reliability and improve overall efficiency.",
  ],
  image: siteImage("home-page/home-page-about-us.jpg"),
  imageAlt: "DTSS integrated facility management on site",
  cta: { label: "Know more about us", href: frontend_paths.ABOUT },
};

// SECTION 3 — our CARE philosophy
export const outcomesSection = {
  eyebrow: "02 — Our CARE philosophy",
  title: "What Makes CARE the Foundation of DTSS?",
  description:
    "CARE is at the core of everything we do. It defines our approach to delivering accountable, consistent and performance-driven facility management solutions.",
  items: [
    {
      letter: "C",
      title: "Compliance",
      description:
        "Supporting regulatory adherence, workplace safety and industry standards through structured processes.",
    },
    {
      letter: "A",
      title: "Assurance",
      description:
        "Ensuring service quality through skilled professionals, transparent reporting and performance monitoring.",
    },
    {
      letter: "R",
      title: "Reliability",
      description:
        "Supporting uninterrupted operations through proactive maintenance, dependable teams and timely response.",
    },
    {
      letter: "E",
      title: "Efficiency",
      description:
        "Optimising resources, assets and processes through technology, mechanisation and continuous improvement.",
    },
  ],
};

// SECTION 4 — DTSS in numbers
// TODO: confirm these counters with DTSS before publication.
//  - "Clients served", "Employees" come from the about page figures
//  - "Strategic business units" (41) and "Offices" (23) differ across the site — 23 is the
//    number of offices currently listed on the contact page
//  - "Client satisfaction index" reuses the existing average client audit score as a
//    placeholder; the real CSI figure is still required
export const numbersSection = {
  eyebrow: "03 — DTSS in numbers",
  title: "Our scale. Your confidence.",
  description:
    "A strong nationwide presence, diverse industry expertise and a dedicated workforce enable us to deliver consistent facility management solutions across India.",
  items: [
    { value: "800+", label: "Clients served" },
    { value: "350+ mn", label: "Sq. ft. under management" },
    { value: "38,000+", label: "Employees" },
    { value: "41", label: "Strategic business units" },
    { value: "22", label: "States" },
    { value: "7", label: "Industry segments" },
    { value: "3.6/4", label: "Client satisfaction index" },
    { value: "23", label: "Offices" },
  ],
};

// SECTION 5 — industries we serve
const industryBlurbs = {
  manufacturing:
    "Supporting safer, compliant and productive manufacturing environments through integrated operational and technical solutions.",
  pharmaceutical:
    "Maintaining hygienic, controlled and audit-ready facilities through specialised services and compliance-focused processes.",
  healthcare:
    "Supporting patient safety, infection prevention and dependable healthcare operations through specialised facility management solutions.",
  "commercial-facility-management":
    "Creating efficient, comfortable and professionally managed workplaces that support business productivity.",
  "data-centre-facility-management":
    "Supporting critical infrastructure, operational reliability and business continuity through proactive facility management.",
  residential: "Creating cleaner, safer and efficiently managed residential communities through integrated services.",
  education: "Enabling safe, hygienic and well-maintained learning environments that support academic excellence.",
};

export const industriesSection = {
  eyebrow: "04 — Industries we serve",
  title: "What Makes Our Facility Management Solutions Industry-Specific ?",
  description:
    "Every industry has unique operational challenges. DTSS delivers customised facility management solutions that align with industry requirements, regulatory standards and business objectives.",
  cta: { label: "Read more", href: frontend_paths.INDUSTRIES },
  items: industries.map((industry) => ({
    title: industry.name,
    description: industryBlurbs[industry.slug] || industry.description,
    image: industry.cardImage,
    href: industryPath(industry.slug),
  })),
};

// SECTION 6 — our services
const serviceBlurbs = {
  "engineering-services":
    "Enhancing asset performance and operational reliability through proactive maintenance and technical expertise.",
  "housekeeping-soft-services":
    "Maintaining hygienic and well-managed environments through structured cleaning practices and mechanisation.",
  "office-support-staffing": "Streamlining everyday business activities through dependable professional support.",
  "manufacturing-production-support":
    "Supporting manufacturing productivity through skilled manpower and process-driven solutions.",
  "horticulture": "Creating and maintaining healthier green spaces through professional landscaping solutions.",
  "pest-control": "Maintaining hygienic environments through systematic and preventive pest management.",
  "hospitality": "Enhancing customer and occupant experiences through professional service delivery.",
  "pharmaceutical-facility": "Supporting controlled, hygienic and compliant pharmaceutical environments.",
  "floor-care": "Preserving floor quality and longevity through specialised maintenance solutions.",
  "laundry-management": "Maintaining hygiene and service consistency through organised laundry operations.",
  "payroll": "Supporting accurate, timely and compliant workforce administration.",
};

export const servicesSection = {
  eyebrow: "05 — Our services",
  title: "What Makes Our Services the Right Fit for Your Business?",
  description:
    "From everyday facility operations to specialised technical requirements, our comprehensive service portfolio delivers greater operational control, accountability and efficiency.",
  items: services.map((service) => ({
    title: service.name,
    description: serviceBlurbs[service.slug] || service.short,
    icon: service.icon,
    href: servicePath(service.slug),
  })),
  cta: {
    title: "One partner. Eleven service lines.",
    description: "Scope one line today and add more as your site grows — one contract, one site lead, one dashboard.",
    label: "Explore our services",
    href: frontend_paths.SERVICES,
  },
};

// SECTION 7 — specialised solutions
export const programmesSection = {
  eyebrow: "06 — Specialised solutions",
  title: "What Specialised Solutions Does DTSS Offer?",
  description:
    "Critical environments demand specialised knowledge, skilled professionals and precise execution. DTSS delivers targeted solutions designed around the specific operational requirements of each facility.",
  cta: { label: "Explore specialised solutions", href: frontend_paths.SERVICES },
  items: [
    {
      icon: FlaskConical,
      title: "GMP Cleanroom Solutions",
      description:
        "Dedicated equipment, trained professionals and standardised protocols that maintain cleanroom hygiene and audit readiness.",
      tag: "Pharmaceutical",
      href: servicePath("pharmaceutical-facility"),
    },
    {
      icon: Factory,
      title: "Industrial Cleaning",
      description:
        "Truck-mounted road sweeping, mechanised floor cleaning and structured washroom management across plants and warehouses.",
      tag: "Manufacturing",
      href: industryPath("manufacturing-facility-management"),
    },
    {
      icon: Building2,
      title: "High-Rise Cleaning",
      description:
        "Façade and high-rise cleaning delivered with trained professionals, suitable equipment and defined safety protocols.",
      tag: "Commercial",
      href: servicePath("housekeeping-soft-services"),
    },
    {
      icon: Sparkles,
      title: "Specialised Floor Care",
      description:
        "Surface-specific treatment, stone care, crystallisation and carpet shampooing that preserve floor quality and longevity.",
      tag: "All sectors",
      href: servicePath("floor-care"),
    },
    {
      icon: TrendingDown,
      title: "OPEX Solutions",
      description:
        "Flexible commercial models and consolidated service delivery that align operating costs with measured performance.",
      tag: "Multi-site portfolios",
      href: ifmPath("cost-optimisation"),
    },
    {
      icon: ConciergeBell,
      title: "Premium Facility Support",
      description:
        "Front desk, concierge, guest services and hospitality-grade support for premium and high-footfall environments.",
      tag: "Hospitality · Commercial",
      href: servicePath("hospitality"),
    },
  ],
};

// SECTION 8 — technology & innovation / IFM 2.0
export const technologySection = {
  eyebrow: "07 — Technology & innovation",
  title: "How Does Innovation Support Our CARE Philosophy?",
  description:
    "We integrate digital tools, automation and advanced mechanisation into facility operations to improve visibility, strengthen accountability and optimise service performance.",
  image: siteImage("home-page/home-page-ifm.jpg"),
  imageAlt: "DTSS technology-enabled facility management",
  cta: { label: "Discover our technology", href: frontend_paths.IFM },
  items: [
    {
      title: "Digitisation Solutions",
      href: ifmPath("digitisation"),
      description:
        "E-checklist, e-invoice, e-material, e-onboarding and e-attendance replace paper with QR and app-based workflows.",
    },
    {
      title: "Automation Solutions",
      href: ifmPath("automation"),
      description:
        "Robotic cleaning and advanced mechanised equipment bring consistency and productivity to large floor plates.",
    },
    {
      title: "Asset Tracking",
      href: ifmPath("digitisation"),
      description:
        "Visibility into facility assets that supports monitoring, maintenance planning and operational decision-making.",
    },
    {
      title: "Digital Audits and Reporting",
      href: ifmPath("digitisation"),
      description:
        "Structured documentation, performance reports and real-time dashboards that strengthen service accountability.",
    },
    {
      title: "Robotic and Mechanised Cleaning",
      href: ifmPath("automation"),
      description:
        "Walk-behind and ride-on scrubbers running defined cleaning parameters, with reportable output for every cycle.",
    },
    {
      title: "Workflow Management",
      href: ifmPath("digitisation"),
      description:
        "Technology-enabled workflows that reduce manual intervention and improve coordination across sites.",
    },
  ],
};

// SECTION 9 — why DTSS?
export const whyDtssSection = {
  eyebrow: "08 — Why DTSS",
  title: "Your partner in operational excellence.",
  description:
    "We go beyond routine facility management by taking ownership of service delivery and aligning our solutions with your business priorities.",
  items: [
    "CARE-driven service delivery",
    "Industry-specific expertise",
    "Compliance-focused operations",
    "Skilled and trained professionals",
    "Technology-enabled solutions",
    "Nationwide operational capabilities",
    "Continuous performance improvement",
  ],
  image: siteImage("home-page/home-page-about-us.jpg"),
  imageAlt: "DTSS team on site",
};

// SECTION 10 — client testimonials
export const testimonialsSection = {
  eyebrow: "09 — Testimonials",
  title: "Why Do Our Clients Trust DTSS?  ",
  description:
    "Our clients' experiences reflect our commitment to service excellence, operational accountability and dependable partnerships.",
  items: [
    {
      quote:
        "We moved four plants to DTSS in a single quarter. Audit scores went up in every one of them and we finally had one number to call.",
      name: "Head of Administration",
      company: "Automotive OEM, Pune",
    },
    {
      quote:
        "The documentation is what sold us. Our USFDA inspection closed with zero observations on housekeeping for the first time.",
      name: "Site Quality Head",
      company: "Pharmaceutical major, Hyderabad",
    },
    {
      quote:
        "Hospital-acquired infection rates dropped measurably within six months. The colour-coded system is now part of our nursing induction.",
      name: "Chief Operating Officer",
      company: "800-bed multi-speciality hospital, Bengaluru",
    },
  ],
};

// SECTION 11 — case studies
export const caseStudiesSection = {
  eyebrow: "10 — Case studies",
  title: "How Does DTSS Turn Operational Challenges into Business Outcomes?",
  description:
    "Explore how DTSS transforms operational challenges into business outcomes through customised solutions, technology and industry expertise.",
  cta: { label: "Read case studies", href: frontend_paths.CASE_STUDIES },
  items: caseStudies.map((caseStudy) => ({
    title: caseStudy.title,
    sector: caseStudy.sector,
    image: caseStudy.image,
    href: caseStudyPath(caseStudy.slug),
  })),
};

// SECTION 12 — our clients
export const clientsSection = {
  eyebrow: "11 — Our clients",
  title: "Why Do Leading Businesses Choose DTSS?",
  description:
    "Building long-term partnerships through consistent service delivery, operational excellence and a shared commitment to continuous improvement.",
  items: industries
    .filter((industry) => industry.clientsLogo)
    .map((industry) => ({
      name: industry.name,
      logo: industry.clientsLogo,
      href: industryPath(industry.slug),
    })),
};

export const commercialModelsSection = {
  eyebrow: "12 — Commercial models",
  title: "Which DTSS Commercial Model Is Right for You?",
  description:
    "Every model comes with the same team, the same platform and the same CARE scorecard. Only the way we bill changes.",
  items: [
    {
      title: "Cost plus",
      description:
        "Transparent manpower, material and machine costs with a fixed management fee. Best for sites with variable scope.",
      points: ["Full cost visibility", "Flexible headcount", "Monthly reconciliation"],
    },
    {
      title: "Outcome based",
      description:
        "A fixed price against agreed service levels and audit scores. Best for mature sites with a stable scope.",
      points: ["Fixed monthly price", "SLA-linked payouts", "Penalty and bonus clauses"],
    },
    {
      title: "Glide path savings",
      description:
        "Year-on-year cost reduction targets funded by mechanisation and productivity. Best for multi-site portfolios.",
      points: ["Committed savings curve", "Shared upside", "Technology investment by DTSS"],
    },
  ],
  note: "Not sure which fits? Most first-year clients start on cost plus and move to outcome based once baselines are established.",
  cta: { label: "Cost optimisation & contract models", href: ifmPath("cost-optimisation") },
};

export const faqSection = {
  eyebrow: "13 — FAQ",
  title: "Straight answers.",
  description: "The questions we get asked in every first meeting.",
  image: dtssImage("img/gallery/2025/01.jpg"),
  imageAlt: "DTSS team",
  items: [
    {
      question: "What does integrated facility management include at DTSS?",
      answer:
        "Any combination of our eleven service lines under a single contract, a single site lead and a single dashboard. Most clients start with soft services and add engineering, pest control or production support over time.",
    },
    {
      question: "How quickly can you mobilise a new site?",
      answer:
        "Standard mobilisation is 30 days for a single site and 60 to 90 days for a multi-site portfolio. This covers recruitment, training, uniforms, machines and platform onboarding.",
    },
    {
      question: "Do you take over our existing staff?",
      answer:
        "Yes. We routinely absorb incumbent teams, re-verify documents, re-train against DTSS SOPs and provide full statutory cover from day one.",
    },
    {
      question: "How is quality measured and reported?",
      answer:
        "Every site runs on the CARE scorecard: compliance, assurance, reliability and efficiency. Scores come from digital checklists, third-party audits and client ratings, and are visible on your dashboard.",
    },
    {
      question: "Which commercial model should we choose?",
      answer:
        "Cost plus for variable scope, outcome based for stable sites and glide path savings for portfolios that want committed year-on-year reductions. We help you pick during the free facility audit.",
    },
    {
      question: "Are you compliant with labour and statutory regulations?",
      answer:
        "Fully. PF, ESIC, minimum wages, contract labour licences and state-specific registers are maintained digitally and available to your audit team on request.",
    },
  ],
};

export const groupSection = {
  eyebrow: "14 — SIS Group",
  title: "What Advantages Does SIS Group Bring to DTSS?",
  description:
    "DTSS is the facility management arm of SIS Group, one of India's largest security, facility management and cash logistics companies. That means institutional balance-sheet strength, group-level compliance and a bench of trained people that no standalone operator can match.",
  image: siteImage("about/sis-market-leader.jpg"),
  imageAlt: "SIS Group at a glance",
  stats: [
    { value: "280K+", label: "People across SIS Group" },
    { value: "4", label: "Countries of operation" },
    { value: "40+", label: "Years since SIS was founded" },
    { value: "NSE · BSE", label: "Publicly listed group" },
  ],
  cta: { label: "More about DTSS", href: frontend_paths.ABOUT },
  secondaryCta: { label: "SIS Group overview", href: frontend_paths.SIS_GROUP },
};

export const resourcesSection = {
  eyebrow: "15 — Resources",
  title: "Read, watch, download.",
  description: "Practical material from our practice leads. No sign-up walls.",
  cta: { label: "All blogs", href: frontend_paths.BLOGS },
  items: blogs.map((blog) => ({
    type: blog.tag,
    title: blog.title,
    description: blog.excerpt,
    action: "Read more",
    image: blog.image,
    href: blogPath(blog.slug),
  })),
};

export const careersSection = {
  eyebrow: "16 — Careers",
  title: "38,000 people. Room for more.",
  description:
    "Supervisors, engineers, site leads and practice heads. Structured training, clear growth paths and the backing of an SIS Group career.",
  primaryCta: { label: "See open roles", href: frontend_paths.CAREERS },
  secondaryCta: { label: "Life at DTSS", href: frontend_paths.GALLERY },
};

// SECTION 13 — contact us
export const contactSection = {
  eyebrow: "17 — Contact",
  title: "Experience facility management driven by CARE.",
  description:
    "Partner with DTSS to strengthen compliance, ensure service assurance, enhance operational reliability and unlock greater efficiency across your facilities.",
  highlights: [
    "Free on-site facility audit",
    "Written gap report within 7 days",
    "No obligation, no sign-up walls",
  ],
  form: {
    fields: [
      { name: "name", label: "Full name", placeholder: "Your name", type: "text", componentType: "input" },
      { name: "email", label: "Work email", placeholder: "name@company.com", type: "email", componentType: "input" },
      { name: "phone", label: "Phone", placeholder: "+91", type: "tel", componentType: "input" },
      { name: "company", label: "Company", placeholder: "Company name", type: "text", componentType: "input" },
      {
        name: "sector",
        label: "Sector",
        placeholder: "Select your sector",
        componentType: "select",
        options: [
          "Manufacturing",
          "Pharmaceutical",
          "Healthcare",
          "IT / ITES & Commercial",
          "Data Centres",
          "Hospitality & Education",
          "Other",
        ],
      },
      { name: "city", label: "Site city", placeholder: "City", type: "text", componentType: "input" },
      {
        name: "message",
        label: "Tell us about the site",
        placeholder: "Area, number of sites, current setup, what is not working…",
        componentType: "textarea",
      },
    ],
    submitLabel: "Connect with our experts",
  },
};

// retained for reference — no longer rendered on the homepage
export const heroStats = [
  { value: "1,500+", label: "Sites under management" },
  { value: "350+ mn", label: "Sq. ft. serviced every day" },
  { value: "50K+", label: "Trained people on the ground" },
  { value: "22", label: "States with active operations" },
  { value: "27+", label: "Years of operations" },
  { value: "26+", label: "Industry certifications held" },
  { value: "3.6/4", label: "Average client audit score" },
  { value: "25+", label: "Industry awards and recognitions" },
];

export const dashboardSection = {
  eyebrow: "Digital stack",
  title: "Every checklist, invoice and attendance record, on your dashboard.",
  description:
    "The DTSS platform connects the site to your office. Nothing lives on paper, nothing waits for a monthly report.",
  cta: { label: "See the digital stack", href: ifmPath("digitisation") },
  items: [
    { title: "Biometric attendance", description: "Geo-fenced, face-verified check-ins for every shift." },
    { title: "Digital checklists", description: "Task-level completion with photo proof and timestamps." },
    { title: "QR inspections", description: "Scan any zone to see its last clean and next due." },
    { title: "Helpdesk & ticketing", description: "Raise, track and close requests with SLA timers." },
    { title: "Consumables tracking", description: "Stock, usage and reorder points per site and zone." },
    { title: "e-Invoicing", description: "Attendance-linked, GST-compliant invoices with backup." },
    { title: "Compliance vault", description: "Licences, registers and training certificates in one place." },
    { title: "Client dashboards", description: "Multi-site KPIs, audit scores and spend in real time." },
  ],
};

export const sectorsSection = {
  eyebrow: "Sectors",
  title: "Trusted across every sector we serve.",
  items: [
    { name: "Manufacturing", icon: Factory, href: industryPath("manufacturing-facility-management") },
    { name: "Pharmaceutical", icon: FlaskConical, href: industryPath("pharmaceutical-facility-management") },
    { name: "Healthcare", icon: HeartPulse, href: industryPath("healthcare-facility-management") },
    { name: "Commercial Spaces", icon: Building2, href: industryPath("commercial-facility-management") },
    { name: "Data Centres", icon: Server, href: industryPath("data-centre-facility-management") },
    { name: "Residential", icon: BedDouble, href: industryPath("residential-facility-management") },
    { name: "Education", icon: GraduationCap, href: industryPath("education-facility-management") },
    { name: "Hospitality", icon: ShoppingBag, href: servicePath("hospitality") },
  ],
};
