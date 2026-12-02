import dtssImage from "@/utils/dtss-image";
import siteImage from "@/utils/site-image";

export const aboutHero = {
  eyebrow: "About us",
  title: "One of India's leading integrated facility management providers.",
  description: `Dusters Total Solutions Services Pvt. Ltd. (DTSS), an SIS Group Enterprise, is a leading Indian Integrated Facility Management (IFM) provider founded in Bengaluru in 1994.

Combining industry expertise, skilled professionals, and technology-enabled operations, DTSS delivers comprehensive facility solutions across sectors including healthcare, pharmaceuticals, manufacturing, commercial spaces, data centres, education, and residential communities. Beyond basic maintenance, DTSS focuses on creating safe, productive, and sustainable environments that drive long-term business growth.`,
  image: siteImage("about/about-dtss.jpg"),
  imageAlt: "About DTSS",
  stats: [
    { value: "50", label: "Cities and towns" },
    { value: "800+", label: "Customers" },
    { value: "1,200+", label: "Customer locations" },
    { value: "38,000+", label: "Employees" },
  ],
};

export const aboutIntro = {
  eyebrow: "DTSS overview",
  title: "Transforming services to solutions since 2006.",
  paragraphs: [
    "Dusters Total Solutions Services Pvt Ltd is one of India's leading Integrated Facility Management service providers and is recognised as the best company in smart cleaning solutions among the top five facility management companies in the country.",
    "In 2016, DTSS became part of the SIS Group — India's leading security and business services organisation, serving 9,000+ customers with 300+ SBU offices and employing 2,40,000+ staff over 43 years.",
    "The DTSS ethos is centred on constant enhancement of the service offering, people-centricity by encouraging internal growth and strong adherence to compliance, all while focusing on increased reach and scale.",
  ],
  image: siteImage("about/about-dtss.jpg"),
  imageAlt: "DTSS integrated facility management on site",
  // VIDEO PAUSED — the play overlay is hidden while final footage is pending.
  // Restore by putting the URL back:
  //   video: "https://www.youtube.com/watch?v=VufDd-QL1c0",
  video: null,
  videoLabel: "Watch us on site",
};

export const values = {
  eyebrow: "Our values",
  title: "The Values That Define Us",
  image: dtssImage("img/our-values-tree.png"),
  items: [
    {
      title: "Professionalism",
      icon: dtssImage("img/our-values-profesionl-icon.png"),
      description:
        "We uphold high standards of service, competence and discipline, demonstrating dedication and mutual respect in every aspect of our work.",
    },
    {
      title: "Team Spirit",
      icon: dtssImage("img/our-values-team-sprit-icon.png"),
      description:
        "We believe in collaboration, shared responsibility and collective growth, working together towards common goals and exceptional service outcomes.",
    },
    {
      title: "Accountability",
      icon: dtssImage("img/our-values-accountability-icon.png"),
      description:
        "We take ownership of our actions, responsibilities and commitments, ensuring transparency, continuous improvement and dependable service delivery.",
    },
    {
      title: "Integrity",
      icon: dtssImage("img/our-values-inte-icon.png"),
      description:
        "We conduct our business with honesty, fairness and ethical responsibility, building lasting trust with our customers, employees and stakeholders.",
    },
    {
      title: "Customer Focus",
      icon: dtssImage("img/our-values-customer-focus-icon.png"),
      description:
        "We understand our customers' evolving needs and deliver customised, value-driven solutions that enhance their experience and build long-term partnerships",
    },
  ],
};

export const certifications = {
  eyebrow: "Our certifications",
  title: "Certified. Audited. Recognised.",
  items: [
    { title: "OHSAS 18001", image: dtssImage("img/certifications-img1.jpg") },
    { title: "ISO 14001", image: dtssImage("img/certifications-img2.jpg") },
    { title: "ISO 9001:2015", image: dtssImage("img/certifications-img3.jpg") },
    {
      title: "Best Workplace in IFM Industry",
      image: dtssImage("img/certifications-img4.jpg"),
    },
  ],
  badge: dtssImage("img/great-place-to-work.png"),
};

export const journey = {
  eyebrow: "Our journey",
  title: "From 3,000 people to a national IFM platform.",
  description:
    "Milestones, headcount, revenue and service lines, year by year.",
  items: [
    {
      year: "2006",
      employees: "3,000",
      revenue: "₹12 Cr",
      sbus: "2",
      services: "Housekeeping, Janitorial",
    },
    {
      year: "2007",
      employees: "5,000",
      revenue: "₹25 Cr",
      sbus: "2",
      services: "Housekeeping, Janitorial",
    },
    {
      year: "2008",
      employees: "6,800",
      revenue: "₹27 Cr",
      sbus: "2",
      services: "Housekeeping, Janitorial",
    },
    {
      year: "2009",
      employees: "12,000",
      revenue: "₹59 Cr",
      sbus: "4",
      services: "Housekeeping, Janitorial",
    },
    {
      year: "2010",
      milestone:
        "Merger between DHS & TSFM. Equity investment by TVS Capital (PE fund).",
      employees: "14,500",
      revenue: "₹105 Cr",
      sbus: "9",
      services: "Housekeeping, Janitorial",
    },
    {
      year: "2011",
      milestone: "Acquisition of Facilitec.",
      employees: "16,600",
      revenue: "₹144 Cr",
      sbus: "11",
      services: "Housekeeping, Janitorial, Pest Control, Hard Services",
    },
    {
      year: "2012",
      milestone: "Acquisition of Sinar Jernih.",
      employees: "18,000",
      revenue: "₹207 Cr",
      sbus: "13",
      services:
        "Housekeeping, Janitorial, Pest Control, Hard Services, Integrated IFM",
    },
    {
      year: "2013",
      employees: "19,000",
      revenue: "₹239 Cr",
      sbus: "18",
      services:
        "Housekeeping, Janitorial, Pest Control, Hard Services, Integrated IFM, Specialised Soft",
    },
    {
      year: "2014",
      milestone: "Launch of Shared Services Centre.",
      employees: "20,000",
      revenue: "₹260 Cr",
      sbus: "18",
      services:
        "Housekeeping, Janitorial, Pest Control, Hard Services, Integrated IFM, Specialised Soft",
    },
    {
      year: "2015",
      milestone: "Launch of Specialised Pharmaceutical Services.",
      employees: "21,000",
      revenue: "₹282 Cr",
      sbus: "18",
      services:
        "Housekeeping, Janitorial, Pest Control, Hard Services, Integrated IFM, Specialised Soft",
    },
    {
      year: "2016",
      milestone: "DTSS becomes part of SIS Group.",
      employees: "23,000",
      revenue: "₹336 Cr",
      sbus: "18",
      services:
        "Housekeeping, Pest Control, Hard Services, Integrated IFM, Specialised Soft, Specialised Pharma",
    },
    {
      year: "2017",
      employees: "25,000",
      revenue: "₹386 Cr",
      sbus: "27",
      services:
        "Housekeeping, Janitorial, Pest Control, Hard Services, Integrated IFM, Specialised Soft",
    },
    {
      year: "2018",
      employees: "32,800",
      revenue: "₹485 Cr",
      sbus: "32",
      services:
        "Housekeeping, Pest Control, Hard Services, Integrated IFM, Specialised Soft, Specialised Pharma",
    },
    {
      year: "2019",
      employees: "37,750",
      revenue: "₹630 Cr",
      sbus: "38",
      services:
        "Housekeeping, Janitorial, Pest Control, Hard Services, Integrated IFM, Specialised Soft, ONESIS",
    },
    {
      year: "2020",
      milestone:
        "Acquisition of Adis. ONESIS — facility management solutions under one umbrella.",
      employees: "38,000+",
      revenue: "₹791 Cr",
      sbus: "38",
      services:
        "Integrated Facility Management, Smart Cleaning Solutions, Housekeeping, Janitorial & Pest Control, Technical Services",
    },
  ],
};

export const sisGroup = {
  hero: {
    eyebrow: "About us",
    title: "About SIS Group.",
    description:
      "SIS is a billion-dollar Indian multinational — a conglomerate of 15 market-leading companies, and the only NSE/BSE-listed security services company in India.",
    image: siteImage("about/about-sis.jpg"),
    imageAlt: "SIS Group",
  },
  intro: {
    eyebrow: "SIS Group overview",
    title:
      "The backbone of giants and unicorns when it comes to security, surveillance and logistics.",
    paragraphs: [
      "We employ more than 2,40,000 people globally and are one of the top 10 employers in India. We cater to 200 of the top Fortune 500 companies of India.",
      "We are the only NSE/BSE-listed security service company in India, and one of the few companies to hold a PSARA (Private Security Agencies Regulation Act, 2005) licence. We are the backbone of various giants and unicorns around the world for their security, surveillance and logistics.",
    ],
    logo: dtssImage("img/SiS_Group-LOgo.jpg"),
    image: dtssImage("img/group-numbers-stock-img-new-updated-v1.jpg"),
  },
  achievements: {
    eyebrow: "Our achievements",
    title: "Group numbers.",
    items: [
      { value: "40+", label: "Years of experience" },
      { value: "12,261 Cr+", label: "Revenue" },
      { value: "3,00,475+", label: "Employees" },
      { value: "55,467+", label: "Sites" },
      { value: "650+", label: "Districts" },
      { value: "20", label: "Regional offices" },
      { value: "276+", label: "Branches" },
      { value: "20", label: "Training centres in India" },
    ],
  },
  cta: { label: "Visit sisindia.com", href: "https://www.sisindia.com" },
};
