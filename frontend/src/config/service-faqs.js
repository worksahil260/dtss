// FAQs shown on each service page, and the source of its FAQPage schema.
//
// DRAFT — NOT CLIENT-APPROVED. Every answer here is drawn from copy already on
// that service page: its sub-headline, its overview paragraph, its "what we
// deliver" list and its CARE descriptions. Nothing states a capability,
// timescale or commitment the page does not already make. Review before this
// goes to production, the same as the SEO copy in docs/SEO-CONTENT.md.
//
// TWO RULES WHEN EDITING
//
// 1. Keep every question unique across the site. Eleven pages answering "What
//    does this service include?" in near-identical words is duplicate content,
//    and the pages end up competing with each other instead of ranking.
//
// 2. Only ever put here what the page says elsewhere. FAQPage markup must
//    describe content the visitor can see — services-data.js renders this same
//    array as an accordion, so a question added here appears on the page
//    automatically and the two cannot drift.
export const serviceFaqs = {
  "engineering-services": [
    {
      question: "What does DTSS cover under engineering services?",
      answer:
        "Utility and plant operations and maintenance, energy management and energy saving projects, AMC across HVAC, CCTV, BMS and instrumentation, and the operation and maintenance of STP, ETP and WTP-RO systems.",
    },
    {
      question: "How does planned maintenance reduce unplanned downtime?",
      answer:
        "Skilled professionals, planned maintenance schedules, technology and structured processes work together to improve asset performance and extend equipment life, which reduces the unexpected breakdowns that interrupt operations.",
    },
    {
      question: "Do your engineering teams support statutory inspections?",
      answer:
        "Yes. Structured maintenance procedures, safety inspections and maintenance documentation are kept so that applicable statutory and technical requirements can be evidenced on request.",
    },
  ],

  "housekeeping-soft-services": [
    {
      question: "What is included in DTSS soft services?",
      answer:
        "Housekeeping, mechanised janitorial services, mail room services, specialised and professional cleaning, façade cleaning and high rise cleaning.",
    },
    {
      question: "How do you keep cleaning standards consistent across a site?",
      answer:
        "Trained professionals, mechanisation, smart hygiene solutions and structured cleaning practices are combined so that standards stay consistent rather than depending on individual effort.",
    },
    {
      question: "How is chemical handling managed safely?",
      answer:
        "Defined hygiene protocols, safe chemical handling procedures and workplace safety practices govern how products are stored, diluted and applied.",
    },
  ],

  "office-support-staffing-services": [
    {
      question: "Which roles do your business support services cover?",
      answer:
        "Temp staffing, parking management, pantry services, office support, runner boys and concierge services.",
    },
    {
      question: "How does business support improve the workplace experience?",
      answer:
        "Skilled professionals and structured operational processes are brought together to streamline everyday workplace operations, which improves both the employee and the visitor experience.",
    },
    {
      question: "How is workforce documentation handled?",
      answer:
        "Defined procedures, workforce documentation and professional conduct standards underpin how the team is deployed and managed on site.",
    },
  ],

  "manufacturing-production-support": [
    {
      question: "Which manufacturing sectors do you provide production support to?",
      answer:
        "Skilled production support manpower is tailored to the operational requirements of automotive, FMCG, optical fibre and other manufacturing businesses.",
    },
    {
      question: "What production tasks can DTSS teams take on?",
      answer:
        "Loading and unloading, packaging, process line manpower, machine operators and warehouse management.",
    },
    {
      question: "How do you manage safety on a production floor?",
      answer:
        "Workforce training, safety protocols and statutory documentation are maintained so that manpower deployed on the line meets the site's safety and compliance requirements.",
    },
  ],

  "horticulture-services": [
    {
      question: "What horticulture work does DTSS carry out?",
      answer:
        "Garden maintenance, pesticide application and floriculture services across corporate campuses, manufacturing facilities and other establishments.",
    },
    {
      question: "Can horticulture be scoped alongside other service lines?",
      answer:
        "Yes. Horticulture is one of eleven service lines that can be combined under a single contract, so landscape upkeep sits alongside cleaning, engineering or pest control on the same agreement.",
    },
    {
      question: "How are pesticides and chemicals handled responsibly?",
      answer:
        "Responsible chemical handling and defined horticultural safety practices are followed to support environmental and workplace requirements.",
    },
  ],

  "pest-control-services": [
    {
      question: "What pest control treatments does DTSS provide?",
      answer:
        "General disinfestation, rodent control, fumigation and anti-larvae treatment.",
    },
    {
      question: "Are pest programmes adapted to the type of site?",
      answer:
        "Yes. Programmes are aligned with the specific requirements of industrial, commercial, healthcare, residential and other environments rather than applied as a single standard schedule.",
    },
    {
      question: "Which products are used, and are they approved?",
      answer:
        "Responsible treatment practices, approved products and defined safety procedures are used so that applicable regulatory requirements are supported.",
    },
  ],

  "hospitality-services": [
    {
      question: "What hospitality support does DTSS provide?",
      answer:
        "Guest room services, event management services, stewarding, kitchen stewarding and kitchen hygiene.",
    },
    {
      question: "Which kinds of properties do you support?",
      answer:
        "Specialised hospitality support is delivered to luxury hotels, premium establishments and other hospitality environments.",
    },
    {
      question: "How is food safety addressed in kitchen areas?",
      answer:
        "Defined hygiene procedures, food safety practices and workplace protocols govern kitchen stewarding and kitchen hygiene work.",
    },
  ],

  "pharmaceutical-facility-services": [
    {
      question: "How do pharma solutions support regulatory preparedness?",
      answer:
        "Defined SOPs, documentation and audit support are maintained so that process discipline can be evidenced when regulators or clients audit the facility.",
    },
    {
      question: "What is included in a pharmaceutical engagement?",
      answer:
        "Defining, designing and creating SOPs and SLAs, and a defined process for campaign cleaning, delivered by trained professionals with technology-enabled service delivery.",
    },
    {
      question: "How does this differ from standard housekeeping?",
      answer:
        "The work is built around documentation and defined operational procedures rather than cleaning alone, because pharmaceutical environments are assessed on evidence of process as much as on the result.",
    },
  ],

  "floor-care-services": [
    {
      question: "What floor and surface treatments does DTSS offer?",
      answer:
        "Floor treatment, stone care, carpet shampooing, upholstery shampooing and crystallization.",
    },
    {
      question: "Is the method chosen based on the floor material?",
      answer:
        "Yes. Solutions are tailored to different materials, usage patterns and facility requirements, so stone, carpet and hard flooring are each treated appropriately.",
    },
    {
      question: "How does floor care protect the asset itself?",
      answer:
        "Correct treatment maintains appearance and hygiene while supporting asset longevity, which matters most on surfaces that are expensive to replace.",
    },
  ],

  "laundry-management": [
    {
      question: "What does DTSS laundry management include?",
      answer:
        "Laundry operations, linen management, uniform cleaning services and change room services.",
    },
    {
      question: "How is linen availability maintained?",
      answer:
        "Structured laundry and linen management is aligned to the facility's own hygiene and operational requirements, so stock is managed against actual usage rather than a fixed cycle.",
    },
    {
      question: "What hygiene protocols apply to linen handling?",
      answer:
        "Defined linen handling, washing and hygiene protocols support the facility's specific safety and cleanliness requirements.",
    },
  ],

  "payroll-services": [
    {
      question: "What does DTSS payroll management cover?",
      answer:
        "Payroll processing, statutory compliance, attendance management and employee payroll support.",
    },
    {
      question: "How does outsourcing payroll reduce administrative load?",
      answer:
        "Structured payroll administration simplifies workforce management and reduces the administrative complexity organisations carry when salary processing, attendance and statutory filings are handled in-house.",
    },
    {
      question: "Which statutory requirements are handled?",
      answer:
        "Structured payroll procedures and statutory documentation support applicable employment and wage-related requirements.",
    },
  ],
};

export default serviceFaqs;
