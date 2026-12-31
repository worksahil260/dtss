// Every image on the site that is NOT managed by a content table.
//
// Each entry is a slot the admin panel can override. defaultUrl is what ships
// with the build and what renders when no override exists, so the site works
// with an empty database and nothing breaks if a row is deleted.
//
// "images/..." values are real DTSS photography bundled in public/images.
// "https://www.dtss.in/..." values are slots still awaiting final artwork.
// (www, not the bare domain — the bare domain 302s for every path.)
//
// Generated from the config files — regenerate when a new hardcoded image is
// introduced, then run the sync from the admin panel.
export const siteImageSlots = [
  {
    "imageKey": "industry.manufacturing-facility-management.banner",
    "label": "Manufacturing — banner",
    "groupName": "Industries",
    "defaultUrl": "images/industries/manufacturing.jpg"
  },
  {
    "imageKey": "industry.manufacturing-facility-management.cardImage",
    "label": "Manufacturing — card image",
    "groupName": "Industries",
    "defaultUrl": "images/industries/manufacturing.jpg"
  },
  {
    "imageKey": "industry.manufacturing-facility-management.clientsLogo",
    "label": "Manufacturing — client logos",
    "groupName": "Industries",
    "defaultUrl": "https://www.dtss.in/img/our-clients/manufacture_logo_slide.png"
  },
  {
    "imageKey": "industry.manufacturing-facility-management.solution.production-support",
    "label": "Manufacturing — Production Support",
    "groupName": "Industries · solutions",
    "defaultUrl": "images/solutions/manufacturing/production-support.jpg"
  },
  {
    "imageKey": "industry.manufacturing-facility-management.solution.engineering-energy-audit",
    "label": "Manufacturing — Engineering & Energy Audit",
    "groupName": "Industries · solutions",
    "defaultUrl": "images/solutions/manufacturing/energy-audit.jpg"
  },
  {
    "imageKey": "industry.manufacturing-facility-management.solution.mechanised-cleaning-hygiene",
    "label": "Manufacturing — Mechanised Cleaning & Hygiene",
    "groupName": "Industries · solutions",
    "defaultUrl": "images/solutions/manufacturing/mechanized-cleaning.jpg"
  },
  {
    "imageKey": "industry.manufacturing-facility-management.solution.utility-operations-maintenance",
    "label": "Manufacturing — Utility Operations & Maintenance",
    "groupName": "Industries · solutions",
    "defaultUrl": "images/solutions/manufacturing/utility-operations.jpg"
  },
  {
    "imageKey": "industry.manufacturing-facility-management.solution.garden-horticulture",
    "label": "Manufacturing — Garden & Horticulture",
    "groupName": "Industries · solutions",
    "defaultUrl": "images/solutions/manufacturing/horticulture.jpg"
  },
  {
    "imageKey": "industry.manufacturing-facility-management.solution.payroll-management",
    "label": "Manufacturing — Payroll Management",
    "groupName": "Industries · solutions",
    "defaultUrl": "images/solutions/manufacturing/payroll.jpg"
  },
  {
    "imageKey": "industry.manufacturing-facility-management.solution.pest-control-management",
    "label": "Manufacturing — Pest Control Management",
    "groupName": "Industries · solutions",
    "defaultUrl": "images/solutions/manufacturing/pest-control.jpg"
  },
  {
    "imageKey": "industry.pharmaceutical-facility-management.banner",
    "label": "Pharmaceutical — banner",
    "groupName": "Industries",
    "defaultUrl": "images/industries/pharmaceuticals.jpg"
  },
  {
    "imageKey": "industry.pharmaceutical-facility-management.cardImage",
    "label": "Pharmaceutical — card image",
    "groupName": "Industries",
    "defaultUrl": "images/industries/pharmaceuticals.jpg"
  },
  {
    "imageKey": "industry.pharmaceutical-facility-management.clientsLogo",
    "label": "Pharmaceutical — client logos",
    "groupName": "Industries",
    "defaultUrl": "https://www.dtss.in/img/our-clients/pharma_logo_slide.jpg"
  },
  {
    "imageKey": "industry.pharmaceutical-facility-management.solution.mechanised-cleaning-hygiene",
    "label": "Pharmaceutical — Mechanised Cleaning & Hygiene",
    "groupName": "Industries · solutions",
    "defaultUrl": "images/solutions/pharmaceutical/mechanised-cleaning.jpg"
  },
  {
    "imageKey": "industry.pharmaceutical-facility-management.solution.cleanroom-solutions",
    "label": "Pharmaceutical — Cleanroom Solutions",
    "groupName": "Industries · solutions",
    "defaultUrl": "images/solutions/pharmaceutical/cleanroom-solutions.jpg"
  },
  {
    "imageKey": "industry.pharmaceutical-facility-management.solution.robotic-cleaning",
    "label": "Pharmaceutical — Robotic Cleaning",
    "groupName": "Industries · solutions",
    "defaultUrl": "images/solutions/pharmaceutical/robotic-cleaning.jpg"
  },
  {
    "imageKey": "industry.pharmaceutical-facility-management.solution.production-support-services",
    "label": "Pharmaceutical — Production Support Services",
    "groupName": "Industries · solutions",
    "defaultUrl": "images/solutions/pharmaceutical/production-support.jpg"
  },
  {
    "imageKey": "industry.pharmaceutical-facility-management.solution.m-e-solutions",
    "label": "Pharmaceutical — M&E Solutions",
    "groupName": "Industries · solutions",
    "defaultUrl": "https://www.dtss.in/img/our-solutions/engineering-services.jpg"
  },
  {
    "imageKey": "industry.pharmaceutical-facility-management.solution.integrated-facility-management-services",
    "label": "Pharmaceutical — Integrated Facility Management Services",
    "groupName": "Industries · solutions",
    "defaultUrl": "images/solutions/pharmaceutical/integrated-facility.jpg"
  },
  {
    "imageKey": "industry.pharmaceutical-facility-management.solution.pest-management-solutions",
    "label": "Pharmaceutical — Pest Management Solutions",
    "groupName": "Industries · solutions",
    "defaultUrl": "images/solutions/pharmaceutical/pest-management.jpg"
  },
  {
    "imageKey": "industry.healthcare-facility-management.banner",
    "label": "Healthcare — banner",
    "groupName": "Industries",
    "defaultUrl": "images/industries/healthcare.jpg"
  },
  {
    "imageKey": "industry.healthcare-facility-management.cardImage",
    "label": "Healthcare — card image",
    "groupName": "Industries",
    "defaultUrl": "images/industries/healthcare.jpg"
  },
  {
    "imageKey": "industry.healthcare-facility-management.clientsLogo",
    "label": "Healthcare — client logos",
    "groupName": "Industries",
    "defaultUrl": "https://www.dtss.in/img/our-clients/health_logo_slide.png"
  },
  {
    "imageKey": "industry.healthcare-facility-management.solution.patient-care-infection-control",
    "label": "Healthcare — Patient Care & Infection Control",
    "groupName": "Industries · solutions",
    "defaultUrl": "images/solutions/healthcare/patient-care.jpg"
  },
  {
    "imageKey": "industry.healthcare-facility-management.solution.laundry-operations-linen-management",
    "label": "Healthcare — Laundry Operations & Linen Management",
    "groupName": "Industries · solutions",
    "defaultUrl": "images/solutions/healthcare/laundry.jpg"
  },
  {
    "imageKey": "industry.healthcare-facility-management.solution.airborne-infection-control",
    "label": "Healthcare — Airborne Infection Control",
    "groupName": "Industries · solutions",
    "defaultUrl": "images/solutions/healthcare/airborne.jpg"
  },
  {
    "imageKey": "industry.healthcare-facility-management.solution.mechanised-cleaning-hygiene",
    "label": "Healthcare — Mechanised Cleaning & Hygiene",
    "groupName": "Industries · solutions",
    "defaultUrl": "https://www.dtss.in/img/our-solutions/mechanised.jpg"
  },
  {
    "imageKey": "industry.healthcare-facility-management.solution.engineering-services",
    "label": "Healthcare — Engineering Services",
    "groupName": "Industries · solutions",
    "defaultUrl": "images/solutions/healthcare/energy-audit.jpg"
  },
  {
    "imageKey": "industry.healthcare-facility-management.solution.waste-management",
    "label": "Healthcare — Waste Management",
    "groupName": "Industries · solutions",
    "defaultUrl": "images/solutions/healthcare/waste-management.jpg"
  },
  {
    "imageKey": "industry.healthcare-facility-management.solution.garden-horticulture",
    "label": "Healthcare — Garden & Horticulture",
    "groupName": "Industries · solutions",
    "defaultUrl": "images/solutions/healthcare/horticulture.jpg"
  },
  {
    "imageKey": "industry.healthcare-facility-management.solution.pest-control-management",
    "label": "Healthcare — Pest Control Management",
    "groupName": "Industries · solutions",
    "defaultUrl": "images/solutions/healthcare/pest-control.jpg"
  },
  {
    "imageKey": "industry.commercial-facility-management.banner",
    "label": "Commercial Spaces — banner",
    "groupName": "Industries",
    "defaultUrl": "images/industries/commercial.jpg"
  },
  {
    "imageKey": "industry.commercial-facility-management.cardImage",
    "label": "Commercial Spaces — card image",
    "groupName": "Industries",
    "defaultUrl": "images/industries/commercial.jpg"
  },
  {
    "imageKey": "industry.commercial-facility-management.clientsLogo",
    "label": "Commercial Spaces — client logos",
    "groupName": "Industries",
    "defaultUrl": "https://www.dtss.in/img/our-clients/comm_logo_slide.jpg"
  },
  {
    "imageKey": "industry.commercial-facility-management.solution.cleaning-solutions",
    "label": "Commercial Spaces — Cleaning Solutions",
    "groupName": "Industries · solutions",
    "defaultUrl": "images/solutions/commercial-spaces/cleaning-solutions.jpg"
  },
  {
    "imageKey": "industry.commercial-facility-management.solution.engineering-services",
    "label": "Commercial Spaces — Engineering Services",
    "groupName": "Industries · solutions",
    "defaultUrl": "images/solutions/commercial-spaces/engineering.jpg"
  },
  {
    "imageKey": "industry.commercial-facility-management.solution.business-support-solutions",
    "label": "Commercial Spaces — Business Support Solutions",
    "groupName": "Industries · solutions",
    "defaultUrl": "images/solutions/commercial-spaces/business-support-solutions.jpg"
  },
  {
    "imageKey": "industry.commercial-facility-management.solution.gardening-landscaping-solutions",
    "label": "Commercial Spaces — Gardening & Landscaping Solutions",
    "groupName": "Industries · solutions",
    "defaultUrl": "images/solutions/commercial-spaces/horticulture.jpg"
  },
  {
    "imageKey": "industry.commercial-facility-management.solution.mechanised-cleaning-hygiene",
    "label": "Commercial Spaces — Mechanised Cleaning & Hygiene",
    "groupName": "Industries · solutions",
    "defaultUrl": "images/solutions/commercial-spaces/mechanized-cleaning.jpg"
  },
  {
    "imageKey": "industry.commercial-facility-management.solution.pest-management-solutions",
    "label": "Commercial Spaces — Pest Management Solutions",
    "groupName": "Industries · solutions",
    "defaultUrl": "images/solutions/commercial-spaces/pest-management.jpg"
  },
  {
    "imageKey": "industry.data-centre-facility-management.banner",
    "label": "Data Centres — banner",
    "groupName": "Industries",
    "defaultUrl": "images/industries/data-centrres.jpg"
  },
  {
    "imageKey": "industry.data-centre-facility-management.cardImage",
    "label": "Data Centres — card image",
    "groupName": "Industries",
    "defaultUrl": "images/industries/data-centrres.jpg"
  },
  {
    "imageKey": "industry.data-centre-facility-management.clientsLogo",
    "label": "Data Centres — client logos",
    "groupName": "Industries",
    "defaultUrl": "https://www.dtss.in/img/our-clients/data_logo_slide.jpg"
  },
  {
    "imageKey": "industry.data-centre-facility-management.solution.asset-operations-maintenance",
    "label": "Data Centres — Asset Operations & Maintenance",
    "groupName": "Industries · solutions",
    "defaultUrl": "images/solutions/data-centres/asset-operations.jpg"
  },
  {
    "imageKey": "industry.data-centre-facility-management.solution.smart-dust-free-programme",
    "label": "Data Centres — Smart Dust Free Programme",
    "groupName": "Industries · solutions",
    "defaultUrl": "images/solutions/data-centres/smart-dust-free-programme.jpg"
  },
  {
    "imageKey": "industry.data-centre-facility-management.solution.energy-management",
    "label": "Data Centres — Energy Management",
    "groupName": "Industries · solutions",
    "defaultUrl": "images/solutions/data-centres/energy-management.jpg"
  },
  {
    "imageKey": "industry.data-centre-facility-management.solution.pest-management-solutions",
    "label": "Data Centres — Pest Management Solutions",
    "groupName": "Industries · solutions",
    "defaultUrl": "images/solutions/data-centres/pest-control.jpg"
  },
  {
    "imageKey": "industry.data-centre-facility-management.solution.fire-protection",
    "label": "Data Centres — Fire Protection",
    "groupName": "Industries · solutions",
    "defaultUrl": "images/solutions/data-centres/fire-protection.jpg"
  },
  {
    "imageKey": "industry.residential-facility-management.banner",
    "label": "Residential Spaces — banner",
    "groupName": "Industries",
    "defaultUrl": "images/industries/residential.jpg"
  },
  {
    "imageKey": "industry.residential-facility-management.cardImage",
    "label": "Residential Spaces — card image",
    "groupName": "Industries",
    "defaultUrl": "images/industries/residential.jpg"
  },
  {
    "imageKey": "industry.residential-facility-management.clientsLogo",
    "label": "Residential Spaces — client logos",
    "groupName": "Industries",
    "defaultUrl": "https://www.dtss.in/img/our-clients/residential_logo_slide.jpg"
  },
  {
    "imageKey": "industry.residential-facility-management.solution.gardening-grounds-maintenance",
    "label": "Residential Spaces — Gardening & Grounds Maintenance",
    "groupName": "Industries · solutions",
    "defaultUrl": "images/solutions/residential/garden.jpg"
  },
  {
    "imageKey": "industry.residential-facility-management.solution.pest-management-solutions",
    "label": "Residential Spaces — Pest Management Solutions",
    "groupName": "Industries · solutions",
    "defaultUrl": "images/solutions/residential/pest-control.jpg"
  },
  {
    "imageKey": "industry.residential-facility-management.solution.mosquito-control",
    "label": "Residential Spaces — Mosquito Control",
    "groupName": "Industries · solutions",
    "defaultUrl": "images/solutions/residential/mosquito-control.jpg"
  },
  {
    "imageKey": "industry.residential-facility-management.solution.clubhouse-management",
    "label": "Residential Spaces — Clubhouse Management",
    "groupName": "Industries · solutions",
    "defaultUrl": "images/solutions/residential/clubhouse-management.jpg"
  },
  {
    "imageKey": "industry.residential-facility-management.solution.cleaning-solutions",
    "label": "Residential Spaces — Cleaning Solutions",
    "groupName": "Industries · solutions",
    "defaultUrl": "images/solutions/residential/cleaning-solutions.jpg"
  },
  {
    "imageKey": "industry.education-facility-management.banner",
    "label": "Education — banner",
    "groupName": "Industries",
    "defaultUrl": "images/industries/educational.jpg"
  },
  {
    "imageKey": "industry.education-facility-management.cardImage",
    "label": "Education — card image",
    "groupName": "Industries",
    "defaultUrl": "images/industries/educational.jpg"
  },
  {
    "imageKey": "industry.education-facility-management.clientsLogo",
    "label": "Education — client logos",
    "groupName": "Industries",
    "defaultUrl": "https://www.dtss.in/img/our-clients/edu_logo_slide.jpg"
  },
  {
    "imageKey": "industry.education-facility-management.solution.airborne-infection-prevention-control",
    "label": "Education — Airborne Infection Prevention & Control",
    "groupName": "Industries · solutions",
    "defaultUrl": "images/solutions/education/airborne-infection-prevention.jpg"
  },
  {
    "imageKey": "industry.education-facility-management.solution.support-services",
    "label": "Education — Support Services",
    "groupName": "Industries · solutions",
    "defaultUrl": "images/solutions/education/support-service.jpg"
  },
  {
    "imageKey": "industry.education-facility-management.solution.pest-management",
    "label": "Education — Pest Management",
    "groupName": "Industries · solutions",
    "defaultUrl": "images/solutions/education/pest-control.jpg"
  },
  {
    "imageKey": "industry.education-facility-management.solution.building-maintenance",
    "label": "Education — Building Maintenance",
    "groupName": "Industries · solutions",
    "defaultUrl": "images/solutions/education/building-maintenance.jpg"
  },
  {
    "imageKey": "industry.education-facility-management.solution.smart-surface-disinfection-programme",
    "label": "Education — Smart Surface Disinfection Programme",
    "groupName": "Industries · solutions",
    "defaultUrl": "images/solutions/education/smart-surface-disinfection.jpg"
  },
  {
    "imageKey": "industry.education-facility-management.solution.engineering-services",
    "label": "Education — Engineering Services",
    "groupName": "Industries · solutions",
    "defaultUrl": "images/solutions/education/engineering.jpg"
  },
  {
    "imageKey": "industry.education-facility-management.solution.advanced-antimicrobial-treatment",
    "label": "Education — Advanced Antimicrobial Treatment",
    "groupName": "Industries · solutions",
    "defaultUrl": "images/solutions/education/advanced-anti-microbial.jpg"
  },
  {
    "imageKey": "service.engineering-services.banner",
    "label": "Engineering Services — banner",
    "groupName": "Services",
    "defaultUrl": "images/services/engineering-services.jpg"
  },
  {
    "imageKey": "service.engineering-services.icon",
    "label": "Engineering Services — icon",
    "groupName": "Services",
    "defaultUrl": "https://www.dtss.in/img/our-services/engineering-services.png"
  },
  {
    "imageKey": "service.housekeeping-soft-services.banner",
    "label": "Soft Services — banner",
    "groupName": "Services",
    "defaultUrl": "images/services/soft-services.jpg"
  },
  {
    "imageKey": "service.housekeeping-soft-services.icon",
    "label": "Soft Services — icon",
    "groupName": "Services",
    "defaultUrl": "https://www.dtss.in/img/our-services/soft-services.png"
  },
  {
    "imageKey": "service.office-support-staffing.banner",
    "label": "Business Support Services — banner",
    "groupName": "Services",
    "defaultUrl": "images/services/business.jpg"
  },
  {
    "imageKey": "service.office-support-staffing.icon",
    "label": "Business Support Services — icon",
    "groupName": "Services",
    "defaultUrl": "https://www.dtss.in/img/our-services/business-support.png"
  },
  {
    "imageKey": "service.manufacturing-production-support.banner",
    "label": "Production Support Services — banner",
    "groupName": "Services",
    "defaultUrl": "images/services/production-support-services.jpg"
  },
  {
    "imageKey": "service.manufacturing-production-support.icon",
    "label": "Production Support Services — icon",
    "groupName": "Services",
    "defaultUrl": "https://www.dtss.in/img/our-services/production-services.png"
  },
  {
    "imageKey": "service.horticulture.banner",
    "label": "Horticulture Services — banner",
    "groupName": "Services",
    "defaultUrl": "images/services/horticulture-service.jpg"
  },
  {
    "imageKey": "service.horticulture.icon",
    "label": "Horticulture Services — icon",
    "groupName": "Services",
    "defaultUrl": "https://www.dtss.in/img/our-services/horticultre-services.png"
  },
  {
    "imageKey": "service.pest-control.banner",
    "label": "Pest Control Services — banner",
    "groupName": "Services",
    "defaultUrl": "images/services/pest-services.jpg"
  },
  {
    "imageKey": "service.pest-control.icon",
    "label": "Pest Control Services — icon",
    "groupName": "Services",
    "defaultUrl": "https://www.dtss.in/img/our-services/pest-control.png"
  },
  {
    "imageKey": "service.hospitality.banner",
    "label": "Hospitality Services — banner",
    "groupName": "Services",
    "defaultUrl": "images/services/hospitality-services.jpg"
  },
  {
    "imageKey": "service.hospitality.icon",
    "label": "Hospitality Services — icon",
    "groupName": "Services",
    "defaultUrl": "https://www.dtss.in/img/our-services/hospitality-service.png"
  },
  {
    "imageKey": "service.pharmaceutical-facility.banner",
    "label": "Pharma Solutions — banner",
    "groupName": "Services",
    "defaultUrl": "images/services/pharma.jpg"
  },
  {
    "imageKey": "service.pharmaceutical-facility.icon",
    "label": "Pharma Solutions — icon",
    "groupName": "Services",
    "defaultUrl": "https://www.dtss.in/img/our-services/pharmaceutical-services.png"
  },
  {
    "imageKey": "service.floor-care.banner",
    "label": "Floor Care Services — banner",
    "groupName": "Services",
    "defaultUrl": "images/services/floor-care-service.jpg"
  },
  {
    "imageKey": "service.floor-care.icon",
    "label": "Floor Care Services — icon",
    "groupName": "Services",
    "defaultUrl": "https://www.dtss.in/img/our-services/floor-care-services.png"
  },
  {
    "imageKey": "service.laundry-management.banner",
    "label": "Laundry Management — banner",
    "groupName": "Services",
    "defaultUrl": "images/services/laundry-management.jpg"
  },
  {
    "imageKey": "service.laundry-management.icon",
    "label": "Laundry Management — icon",
    "groupName": "Services",
    "defaultUrl": "https://www.dtss.in/img/our-services/laundry-management.png"
  },
  {
    "imageKey": "service.payroll.banner",
    "label": "Payroll Services — banner",
    "groupName": "Services",
    "defaultUrl": "images/services/payroll.jpg"
  },
  {
    "imageKey": "service.payroll.icon",
    "label": "Payroll Services — icon",
    "groupName": "Services",
    "defaultUrl": "https://www.dtss.in/img/our-services/payroll-services.png"
  },
  {
    "imageKey": "ifm.esg.banner",
    "label": "ESG — banner",
    "groupName": "IFM 2.0",
    "defaultUrl": "images/ifm-2-0/esg.jpg"
  },
  {
    "imageKey": "ifm.digitisation.banner",
    "label": "Digitisation — banner",
    "groupName": "IFM 2.0",
    "defaultUrl": "images/ifm-2-0/digitisation.jpg"
  },
  {
    "imageKey": "ifm.digitisation.applications",
    "label": "Digitisation — applications side image",
    "groupName": "IFM 2.0",
    "defaultUrl": "images/resources/digi_banner_02.jpeg"
  },
  {
    "imageKey": "ifm.digitisation.customer",
    "label": "Digitisation — customer experience side image",
    "groupName": "IFM 2.0",
    "defaultUrl": "images/resources/digi_banner_01.jpeg"
  },
  {
    "imageKey": "ifm.automation.banner",
    "label": "Automation — banner",
    "groupName": "IFM 2.0",
    "defaultUrl": "images/ifm-2-0/automation.jpg"
  },
  {
    "imageKey": "ifm.contract-models.banner",
    "label": "Contract Models — banner",
    "groupName": "IFM 2.0",
    "defaultUrl": "images/ifm-2-0/contract-models.jpg"
  },
  {
    "imageKey": "ifm.cost-optimisation.banner",
    "label": "Cost Optimisation — banner",
    "groupName": "IFM 2.0",
    "defaultUrl": "images/ifm-2-0/cost-optimisation.jpg"
  },
  {
    "imageKey": "ifm.cost-optimisation.icon",
    "label": "Cost Optimisation — icon",
    "groupName": "IFM 2.0",
    "defaultUrl": "https://www.dtss.in/img/cost-plus-model.png"
  },
  {
    "imageKey": "ifm.compliance.banner",
    "label": "Compliance — banner",
    "groupName": "IFM 2.0",
    "defaultUrl": "images/ifm-2-0/compliance.jpg"
  },
  {
    "imageKey": "home.hero",
    "label": "Homepage hero",
    "groupName": "Homepage",
    "defaultUrl": "https://www.dtss.in/img/our-solutions/manufacturing.jpg"
  },
  {
    "imageKey": "home.about",
    "label": "Homepage — about section",
    "groupName": "Homepage",
    "defaultUrl": "images/home-page/home-page-about-us.jpg"
  },
  {
    "imageKey": "home.technology",
    "label": "Homepage — technology section",
    "groupName": "Homepage",
    "defaultUrl": "images/home-page/home-page-ifm.jpg"
  },
  {
    "imageKey": "home.whyDtss",
    "label": "Homepage — why DTSS",
    "groupName": "Homepage",
    "defaultUrl": "images/home-page/home-page-about-us.jpg"
  },
  {
    "imageKey": "home.faq",
    "label": "Homepage — FAQ image",
    "groupName": "Homepage",
    "defaultUrl": "https://www.dtss.in/img/gallery/2025/01.jpg"
  },
  {
    "imageKey": "home.group",
    "label": "Homepage — SIS Group",
    "groupName": "Homepage",
    "defaultUrl": "images/about/sis-market-leader.jpg"
  },
  {
    "imageKey": "about.hero",
    "label": "About page — hero",
    "groupName": "Other pages",
    "defaultUrl": "images/about/about-dtss.jpg"
  },
  {
    "imageKey": "about.intro",
    "label": "About page — overview",
    "groupName": "Other pages",
    "defaultUrl": "images/about/about-dtss.jpg"
  },
  {
    "imageKey": "sisGroup.banner",
    "label": "SIS Group — banner",
    "groupName": "Other pages",
    "defaultUrl": "images/about/about-sis.jpg"
  },
  {
    "imageKey": "careers.banner",
    "label": "Careers — banner",
    "groupName": "Other pages",
    "defaultUrl": "images/careers/careers.jpg"
  },
  {
    "imageKey": "careers.resume",
    "label": "Resume upload — banner",
    "groupName": "Other pages",
    "defaultUrl": "images/careers/resume.jpg"
  },
  {
    "imageKey": "resources.blogs",
    "label": "Blogs — banner",
    "groupName": "Other pages",
    "defaultUrl": "images/resources/blogs.jpg"
  },
  {
    "imageKey": "resources.caseStudies",
    "label": "Case studies — banner",
    "groupName": "Other pages",
    "defaultUrl": "images/resources/case-studies.jpg"
  },
  {
    "imageKey": "contact.banner",
    "label": "Contact — banner",
    "groupName": "Other pages",
    "defaultUrl": "images/resources/contact_us.jpg"
  },
  {
    "imageKey": "ifm.index.banner",
    "label": "IFM 2.0 index — banner",
    "groupName": "IFM 2.0",
    "defaultUrl": "images/ifm-2-0/ifm-index.jpg"
  },
  {
    "imageKey": "industries.index.banner",
    "label": "Industries index — banner",
    "groupName": "Industries",
    "defaultUrl": "images/industries/industries-index.jpg"
  },
  {
    "imageKey": "services.index.banner",
    "label": "Services index — banner",
    "groupName": "Services",
    "defaultUrl": "images/services/services-index.jpg"
  }
];

export default siteImageSlots;
