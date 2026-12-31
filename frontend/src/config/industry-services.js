// Which service lines each industry page links to.
//
// WHY THIS EXISTS
//
// Service pages already link to all seven industries ("Industries we serve").
// Industry pages linked to no service pages at all, so the relationship was
// one-way. Internal linking is the main signal that tells a search engine
// which page owns which term — without it, an industry page and a service page
// competing for related keywords have nothing to separate them.
//
// HOW THIS MAPPING WAS DERIVED — NOT INVENTED
//
// Each industry page already lists its own "Specialised solutions" cards. The
// mapping below reads those cards and points at the service line that delivers
// them. So "Garden & Horticulture" on the manufacturing page links to
// Horticulture, "Laundry Operations & Linen Management" on the healthcare page
// links to Laundry Management, and so on.
//
// THREE JUDGEMENT CALLS, FLAGGED FOR REVIEW
//
//   1. "Mechanised Cleaning & Hygiene" appears on four industry pages and is
//      mapped to Housekeeping & Soft Services. Floor Care is also defensible —
//      mechanised scrubbing is floor work — but the card is grouped with
//      hygiene on every page it appears, so soft services is the better read.
//   2. "Waste Management" (healthcare) has no service page to point at.
//   3. "Integrated Facility Management Services" (pharmaceutical) describes
//      the whole offering rather than one line, so it maps to nothing here.
//
// If the client's SEO review wants a different split, this file is the only
// place to change it — both the page section and the ordering come from here.

export const industryServices = {
  "manufacturing-facility-management": [
    // Production Support · Engineering & Energy Audit · Mechanised Cleaning &
    // Hygiene · Utility Operations & Maintenance · Garden & Horticulture ·
    // Payroll Management · Pest Control Management
    "manufacturing-production-support",
    "engineering-services",
    "housekeeping-soft-services",
    "horticulture",
    "payroll",
    "pest-control",
  ],
  "pharmaceutical-facility-management": [
    // Cleanroom Solutions · Mechanised Cleaning & Hygiene · Robotic Cleaning ·
    // Production Support Services · M&E Solutions · Pest Management Solutions
    "pharmaceutical-facility",
    "housekeeping-soft-services",
    "manufacturing-production-support",
    "engineering-services",
    "pest-control",
  ],
  "healthcare-facility-management": [
    // Patient Care & Infection Control · Laundry Operations & Linen Management
    // · Airborne Infection Control · Mechanised Cleaning & Hygiene ·
    // Engineering Services · Garden & Horticulture · Pest Control Management
    "housekeeping-soft-services",
    "laundry-management",
    "engineering-services",
    "horticulture",
    "pest-control",
  ],
  "commercial-facility-management": [
    // Cleaning Solutions · Engineering Services · Business Support Solutions ·
    // Gardening & Landscaping Solutions · Mechanised Cleaning & Hygiene ·
    // Pest Management Solutions
    "housekeeping-soft-services",
    "engineering-services",
    "office-support-staffing",
    "horticulture",
    "pest-control",
  ],
  "data-centre-facility-management": [
    // Asset Operations & Maintenance · Smart Dust Free Programme · Energy
    // Management · Pest Management Solutions · Fire Protection
    "engineering-services",
    "housekeeping-soft-services",
    "pest-control",
  ],
  "residential-facility-management": [
    // Gardening & Grounds Maintenance · Pest Management Solutions · Mosquito
    // Control · Clubhouse Management · Cleaning Solutions
    "horticulture",
    "pest-control",
    "hospitality",
    "housekeeping-soft-services",
  ],
  "education-facility-management": [
    // Airborne Infection Prevention & Control · Support Services · Pest
    // Management · Building Maintenance · Smart Surface Disinfection
    // Programme · Engineering Services · Advanced Antimicrobial Treatment
    "housekeeping-soft-services",
    "office-support-staffing",
    "engineering-services",
    "pest-control",
  ],
};

export const servicesForIndustry = (industrySlug) => industryServices[industrySlug] || [];
