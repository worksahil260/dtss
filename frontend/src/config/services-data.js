import frontend_paths from "@/config/frontend-route-paths";
import dtssImage from "@/utils/dtss-image";
import siteImage from "@/utils/site-image";
import { serviceFaqs } from "@/config/service-faqs";

const contactCta = (label) => ({ label, href: `${frontend_paths.CONTACT}#form` });

const auditCta = contactCta("Book a free facility audit");
const connectCta = contactCta("Connect with DTSS");

// stats strip that dtss.in shows on every service page
export const serviceStats = [
  { value: "3,500+", label: "Skilled manpower" },
  { value: "80+", label: "Clients" },
  { value: "20+", label: "States" },
  { value: "41", label: "Branches" },
];

// generic "individual activities" copy — no longer rendered on the service pages,
// kept here in case it is needed elsewhere
export const serviceActivities = [
  {
    title: "Fast reactive services",
    description:
      "No job is too small or too big for our dedicated maintenance team. From broken doors and scuffed carpets to heating systems, we deal with the problem quickly and professionally, and reduce the interruption to your business day.",
  },
  {
    title: "Planned, preventive programmes",
    description:
      "Every asset and every zone sits on a schedule. Planned maintenance and campaign cleaning are calendared, checklisted and evidenced so audits never come as a surprise.",
  },
  {
    title: "Digitally reported",
    description:
      "E-checklists, e-attendance and e-invoicing put completion, manpower and cost on your dashboard — nothing lives on paper and nothing waits for a monthly report.",
  },
];

// each service page carries:
//   name / short — the service name and summary used on cards and in the nav
//   title / subcopy — the page banner headline and sub-headline
//   heroCta — the banner call to action
//   blocks — an ordered list of content blocks rendered by <BlockRenderer />
//   closing — the closing cta band at the foot of the page
export const services = [
  {
    slug: "engineering-services",
    name: "Engineering Services",
    short: "Enhancing asset performance, infrastructure reliability and operational efficiency.",
    icon: dtssImage("img/our-services/engineering-services.png"),
    banner: siteImage("services/engineering-services.jpg"),
    title: "How Does DTSS Ensure Reliability Across Your Facility?",
    subcopy:
      "Comprehensive engineering and maintenance solutions designed to protect critical assets, minimise operational disruptions and optimise infrastructure performance.",
    heroCta: auditCta,
    blocks: [
      {
        type: "overview",
        eyebrow: "Overview",
        title: "Engineering solutions that keep businesses moving.",
        paragraphs: [
          "Reliable infrastructure is essential to the smooth functioning of every business. From critical plant utilities to essential building systems, every asset requires regular monitoring, maintenance and technical expertise.",
          "At DTSS, we deliver customised engineering solutions that combine skilled professionals, planned maintenance, technology and structured processes to improve asset performance and extend equipment life.",
          "Through our CARE framework, we help organisations maintain safer, more reliable and cost-efficient operations.",
        ],
      },
      {
        type: "features",
        eyebrow: "What we deliver",
        title: "What Does Our Engineering Expertise Cover?",
        items: [
          {
            title: "Utility operations and maintenance",
            description:
              "Comprehensive operation and maintenance of essential utilities to support consistent performance and operational continuity.",
          },
          {
            title: "Plant operations and maintenance",
            description:
              "Specialised technical support to maintain plant infrastructure, improve equipment performance and minimise unexpected breakdowns.",
          },
          {
            title: "Energy management implementation",
            description:
              "Systematic energy monitoring and management to identify inefficiencies and optimise consumption.",
          },
          {
            title: "Energy saving projects",
            description:
              "Customised energy improvement initiatives that support long-term operational savings and sustainability objectives.",
          },
          {
            title: "AMC, HVAC, high side & low side, CCTV, BMS, instrumentation & automation",
            description:
              "Integrated technical solutions covering maintenance contracts, HVAC equipment, surveillance systems, building controls and automation.",
          },
          {
            title: "STP, ETP, WTP-RO & maintenance",
            description:
              "Operation and maintenance of sewage treatment, effluent treatment, water treatment and reverse osmosis systems.",
          },
          {
            title: "Utility / energy management",
            description:
              "Efficient management of utilities and energy resources to support reliable and cost-effective facility operations.",
          },
          {
            title: "HVAC, water treatment systems",
            description:
              "Specialised maintenance of air conditioning, ventilation and water treatment infrastructure to support performance and reliability.",
          },
          {
            title: "Fire and safety systems, project management",
            description:
              "Systematic maintenance of fire and safety infrastructure, supported by structured engineering project coordination.",
          },
          {
            title: "Critical environment management",
            description:
              "Specialised technical solutions for mission-critical environments where operational reliability and environmental control are essential.",
          },
          {
            title: "Building automation management system (BMS)",
            description:
              "Centralised monitoring and management of building systems to enhance operational visibility and efficiency.",
          },
        ],
      },
      {
        type: "care",
        eyebrow: "DTSS CARE",
        title: "DTSS CARE for Engineering Services.",
        items: [
          {
            letter: "C",
            title: "Compliance",
            description:
              "Structured maintenance procedures, safety inspections and documentation support applicable statutory and technical requirements.",
          },
          {
            letter: "A",
            title: "Assurance",
            description:
              "Defined service standards, maintenance records and digital monitoring strengthen technical accountability.",
          },
          {
            letter: "R",
            title: "Reliability",
            description:
              "Preventive maintenance and skilled technical teams help minimise unplanned downtime and support infrastructure performance.",
          },
          {
            letter: "E",
            title: "Efficiency",
            description:
              "Energy management, automation and resource optimisation help improve asset performance and manage operational costs.",
          },
        ],
      },
    ],
    closing: {
      eyebrow: "Engineering services",
      title: "Reliable infrastructure. Stronger business performance.",
      description: "Engineering excellence, powered by CARE.",
      primaryCta: connectCta,
    },
  },
  {
    slug: "soft-services",
    name: "Soft Services",
    short: "Creating cleaner, healthier and professionally managed environments.",
    icon: dtssImage("img/our-services/soft-services.png"),
    banner: siteImage("services/soft-services.jpg"),
    title: "Elevating everyday environments through CARE.",
    subcopy:
      "Specialised soft services designed to maintain hygiene, enhance workplace experiences and improve facility performance.",
    heroCta: auditCta,
    blocks: [
      {
        type: "overview",
        eyebrow: "Overview",
        title: "Creating spaces that reflect your standards.",
        paragraphs: [
          "The quality of a facility is reflected in its cleanliness, hygiene, appearance and everyday experience.",
          "At DTSS, our comprehensive soft services combine trained professionals, mechanisation, smart hygiene solutions and structured cleaning practices to maintain consistently high service standards.",
          "Through our CARE framework, we help businesses create welcoming, hygienic and efficiently managed environments while allowing them to focus on their core activities.",
        ],
      },
      {
        type: "features",
        eyebrow: "What we deliver",
        title: "Soft services.",
        items: [
          {
            title: "Housekeeping services",
            description:
              "Structured housekeeping solutions that maintain cleanliness, hygiene and presentation across workplaces, common areas and specialised environments.",
          },
          {
            title: "Mechanised janitorial services",
            description:
              "Advanced cleaning equipment and mechanised processes that improve cleaning consistency, productivity and resource utilisation.",
          },
          {
            title: "Mail room services",
            description:
              "Organised handling, sorting and distribution of official correspondence to support efficient workplace communication.",
          },
          {
            title: "Specialised / professional cleaning services",
            description:
              "Customised cleaning solutions designed to address specific surface, hygiene and facility requirements.",
          },
          {
            title: "Façade cleaning",
            description:
              "Professional cleaning of building exteriors using appropriate equipment and safety procedures to maintain the appearance of commercial properties.",
          },
          {
            title: "High rise cleaning",
            description:
              "Specialised cleaning solutions for high-rise structures, supported by trained professionals, suitable equipment and defined safety protocols.",
          },
        ],
      },
      {
        type: "care",
        eyebrow: "DTSS CARE",
        title: "DTSS CARE for Soft Services.",
        items: [
          {
            letter: "C",
            title: "Compliance",
            description:
              "Defined hygiene protocols, safe chemical handling and workplace safety practices support responsible service delivery.",
          },
          {
            letter: "A",
            title: "Assurance",
            description:
              "Regular inspections, digital checklists and structured supervision support consistent cleaning quality.",
          },
          {
            letter: "R",
            title: "Reliability",
            description:
              "Trained teams and planned cleaning schedules help maintain facility readiness throughout the day.",
          },
          {
            letter: "E",
            title: "Efficiency",
            description:
              "Mechanisation and optimised workforce deployment improve cleaning productivity and resource utilisation.",
          },
        ],
      },
    ],
    closing: {
      eyebrow: "Soft services",
      title: "Cleaner spaces. Healthier experiences.",
      description: "Delivering hygiene excellence through CARE.",
      primaryCta: connectCta,
    },
  },
  {
    slug: "business-support-services",
    name: "Business Support Services",
    short: "Simplifying everyday workplace operations through professional support solutions.",
    icon: dtssImage("img/our-services/business-support.png"),
    banner: siteImage("services/business.jpg"),
    title: "Supporting your business. Strengthening performance through CARE.",
    subcopy:
      "Integrated business support solutions designed to streamline workplace operations and enhance employee and visitor experiences.",
    heroCta: auditCta,
    blocks: [
      {
        type: "overview",
        eyebrow: "Overview",
        title: "Behind every efficient workplace is a reliable support system.",
        paragraphs: [
          "Successful businesses depend on numerous everyday support activities that contribute to productivity, organisation and workplace experience.",
          "At DTSS, we deliver customised business support services that bring skilled professionals and structured operational processes together.",
          "From front desk management to staffing and administrative support, our CARE framework helps organisations simplify non-core activities, improve service consistency and focus on business growth.",
        ],
      },
      {
        type: "features",
        eyebrow: "What we deliver",
        title: "This includes.",
        items: [
          {
            title: "Temp staffing",
            description: "Flexible workforce solutions aligned with changing business and operational requirements.",
          },
          {
            title: "Parking management",
            description:
              "Structured parking operations that support organised vehicle movement and efficient utilisation of available parking spaces.",
          },
          {
            title: "Pantry boy",
            description: "Professional pantry support focused on hygiene, timely service and employee convenience.",
          },
          {
            title: "Office support",
            description: "Reliable assistance with everyday administrative and workplace requirements.",
          },
          {
            title: "Runner boys",
            description:
              "Trained support personnel for routine office tasks, document movement and internal coordination.",
          },
          {
            title: "Concierge services",
            description: "Professional assistance tailored to employee, visitor and workplace requirements.",
          },
          {
            title: "Front desk & reception services",
            description: "Well-managed reception operations that create a welcoming and professional first impression.",
          },
          {
            title: "Meeting & conference management",
            description:
              "Coordinated support for meeting room readiness, conference arrangements and related workplace requirements.",
          },
          {
            title: "Documentation services",
            description:
              "Organised handling and management of essential business documents to support administrative efficiency.",
          },
          {
            title: "Helpdesk management",
            description:
              "Structured service request management and coordination for timely resolution of workplace requirements.",
          },
          {
            title: "Transportation management",
            description:
              "Coordinated transportation support to improve the organisation and efficiency of employee mobility.",
          },
        ],
      },
      {
        type: "care",
        eyebrow: "DTSS CARE",
        title: "DTSS CARE for Business Support Services.",
        items: [
          {
            letter: "C",
            title: "Compliance",
            description:
              "Defined procedures, workforce documentation and professional conduct support responsible business operations.",
          },
          {
            letter: "A",
            title: "Assurance",
            description:
              "Structured supervision and service monitoring strengthen accountability across workplace support activities.",
          },
          {
            letter: "R",
            title: "Reliability",
            description:
              "Trained personnel and responsive support help maintain continuity in everyday business operations.",
          },
          {
            letter: "E",
            title: "Efficiency",
            description:
              "Integrated support services simplify administration, improve workforce utilisation and reduce operational complexity.",
          },
        ],
      },
    ],
    closing: {
      eyebrow: "Business support services",
      title: "Simplifying operations. Empowering businesses.",
      description: "Professional support, delivered with CARE.",
      primaryCta: connectCta,
    },
  },
  {
    slug: "production-support-services",
    name: "Production Support Services",
    short: "Supporting manufacturing productivity through skilled manpower and outcome-based solutions.",
    icon: dtssImage("img/our-services/production-services.png"),
    banner: siteImage("services/production-support-services.jpg"),
    title: "Keeping production moving through CARE.",
    subcopy:
      "Customised production support solutions designed to enhance workforce productivity, operational consistency and manufacturing efficiency.",
    heroCta: auditCta,
    blocks: [
      {
        type: "overview",
        eyebrow: "Overview",
        title: "Supporting every stage of your production journey.",
        paragraphs: [
          "Manufacturing performance depends not only on machinery but also on the people and processes supporting everyday production activities.",
          "At DTSS, we provide skilled production support manpower tailored to the operational requirements of automotive, FMCG, optical fibre and other manufacturing businesses.",
          "Through structured workforce deployment, supervision and outcome-based service delivery, our CARE framework helps manufacturers manage production requirements and focus on achieving their operational objectives.",
        ],
      },
      {
        type: "features",
        eyebrow: "What we deliver",
        title: "Our support service staff will help in the following ways.",
        items: [
          {
            title: "Loading & unloading",
            description: "Skilled manpower to support organised material movement, handling and loading activities.",
          },
          {
            title: "Packaging",
            description:
              "Trained personnel to support packaging and end-of-line operations in line with defined production requirements.",
          },
          {
            title: "Process line manpower",
            description: "Customised workforce deployment aligned with production cycles and process line requirements.",
          },
          {
            title: "Machine operators",
            description:
              "Skilled personnel to support designated machine operations in accordance with site-specific procedures and safety requirements.",
          },
          {
            title: "Warehouse management",
            description:
              "Operational support for material movement, storage, handling and everyday warehouse activities.",
          },
        ],
      },
      {
        type: "care",
        eyebrow: "DTSS CARE",
        title: "DTSS CARE for Production Support Services.",
        items: [
          {
            letter: "C",
            title: "Compliance",
            description:
              "Workforce training, safety protocols and statutory documentation support responsible manufacturing operations.",
          },
          {
            letter: "A",
            title: "Assurance",
            description:
              "Defined service expectations, structured supervision and performance tracking strengthen operational accountability.",
          },
          {
            letter: "R",
            title: "Reliability",
            description: "Skilled manpower and planned workforce deployment support production continuity.",
          },
          {
            letter: "E",
            title: "Efficiency",
            description:
              "Outcome-based solutions and optimised manpower utilisation help enhance productivity and manage operational costs.",
          },
        ],
      },
    ],
    closing: {
      eyebrow: "Production support services",
      title: "Your production goals. Our operational commitment.",
      description: "Supporting productivity. Delivering CARE.",
      primaryCta: connectCta,
    },
  },
  {
    slug: "horticulture-services",
    name: "Horticulture Services",
    short: "Creating greener, healthier and aesthetically maintained environments.",
    icon: dtssImage("img/our-services/horticultre-services.png"),
    banner: siteImage("services/horticulture-service.jpg"),
    title: "Nurturing greener spaces through CARE.",
    subcopy:
      "Professional horticulture solutions designed to enhance landscapes, maintain natural spaces and support environmental responsibility.",
    heroCta: auditCta,
    blocks: [
      {
        type: "overview",
        eyebrow: "Overview",
        title: "Well-maintained landscapes. Enhanced facility experiences.",
        paragraphs: [
          "Green spaces contribute significantly to the appearance, comfort and overall experience of a facility. Maintaining these environments requires specialised knowledge, regular upkeep and responsible resource management.",
          "At DTSS, we deliver customised horticulture services across corporate campuses, manufacturing facilities and other establishments.",
          "Through our CARE framework, trained professionals and structured maintenance practices, we help businesses preserve the health, functionality and visual appeal of their green spaces.",
        ],
      },
      {
        type: "features",
        eyebrow: "What we deliver",
        title: "Horticulture services.",
        items: [
          {
            title: "Garden maintenance",
            description:
              "Comprehensive garden upkeep, including watering, pruning, lawn maintenance and regular plant care to maintain healthy and visually appealing landscapes.",
          },
          {
            title: "Pesticides",
            description:
              "Responsible application of appropriate plant protection treatments to manage pests and support plant health while prioritising safety and environmental considerations.",
          },
          {
            title: "Floriculture services",
            description:
              "Specialised care and maintenance of flowering and ornamental plants to enhance the natural beauty of indoor and outdoor facility spaces.",
          },
        ],
      },
      {
        type: "care",
        eyebrow: "DTSS CARE",
        title: "DTSS CARE for Horticulture Services.",
        items: [
          {
            letter: "C",
            title: "Compliance",
            description:
              "Responsible chemical handling and defined horticultural safety practices support environmental and workplace requirements.",
          },
          {
            letter: "A",
            title: "Assurance",
            description:
              "Regular inspections and structured maintenance schedules help maintain consistent landscape quality.",
          },
          {
            letter: "R",
            title: "Reliability",
            description:
              "Trained horticulture professionals provide regular upkeep aligned with seasonal and site-specific requirements.",
          },
          {
            letter: "E",
            title: "Efficiency",
            description:
              "Optimised water consumption, workforce deployment and resource utilisation support sustainable landscape management.",
          },
        ],
      },
    ],
    closing: {
      eyebrow: "Horticulture services",
      title: "Greener environments. Better experiences.",
      description: "Nurturing nature. Delivering CARE.",
      primaryCta: connectCta,
    },
  },
  {
    slug: "pest-control-services",
    name: "Pest Control Services",
    short: "Protecting people, products and infrastructure through responsible pest management solutions.",
    icon: dtssImage("img/our-services/pest-control.png"),
    banner: siteImage("services/pest-services.jpg"),
    title: "Protecting your environment through CARE.",
    subcopy:
      "Customised pest management solutions designed to support facility hygiene, minimise contamination risks and protect valuable assets.",
    heroCta: auditCta,
    blocks: [
      {
        type: "overview",
        eyebrow: "Overview",
        title: "Proactive protection for healthier environments.",
        paragraphs: [
          "Uncontrolled pest activity can compromise hygiene, damage infrastructure, affect product quality and disrupt business operations.",
          "At DTSS, we provide customised pest management solutions aligned with the specific requirements of industrial, commercial, healthcare, residential and other environments.",
          "Our approach combines preventive measures, regular monitoring and appropriate treatments to manage pest-related risks responsibly.",
          "Through our CARE framework, we focus on long-term prevention, operational accountability and consistent facility protection.",
        ],
      },
      {
        type: "features",
        eyebrow: "What we deliver",
        title: "Pest control services.",
        items: [
          {
            title: "General disinfestation",
            description:
              "Customised pest management treatments to control common pest activity and maintain hygienic facility environments.",
          },
          {
            title: "Rodent control",
            description:
              "Preventive monitoring and targeted interventions to minimise rodent-related damage and contamination risks.",
          },
          {
            title: "Fumigation",
            description:
              "Specialised fumigation services conducted by appropriately trained personnel, where suitable, in accordance with applicable safety and regulatory requirements.",
          },
          {
            title: "Anti larvae treatment",
            description:
              "Targeted management of mosquito breeding areas through preventive monitoring and appropriate larval control measures.",
          },
        ],
      },
      {
        type: "care",
        eyebrow: "DTSS CARE",
        title: "DTSS CARE for Pest Control Services.",
        items: [
          {
            letter: "C",
            title: "Compliance",
            description:
              "Responsible treatment practices, approved products and defined safety procedures support applicable regulatory requirements.",
          },
          {
            letter: "A",
            title: "Assurance",
            description:
              "Regular inspections, treatment records and service monitoring provide greater visibility into pest management activities.",
          },
          {
            letter: "R",
            title: "Reliability",
            description:
              "Preventive treatment schedules and responsive interventions help maintain consistent facility protection.",
          },
          {
            letter: "E",
            title: "Efficiency",
            description:
              "Targeted pest management strategies help optimise treatment requirements and minimise unnecessary resource consumption.",
          },
        ],
      },
    ],
    closing: {
      eyebrow: "Pest control services",
      title: "Proactive protection. Healthier facilities.",
      description: "Managing pest risks through CARE.",
      primaryCta: connectCta,
    },
  },
  {
    slug: "hospitality-services",
    name: "Hospitality Services",
    short: "Enhancing guest experiences through professional hospitality and operational support.",
    icon: dtssImage("img/our-services/hospitality-service.png"),
    banner: siteImage("services/hospitality-services.jpg"),
    title: "Exceptional hospitality begins with CARE.",
    subcopy:
      "Specialised hospitality support solutions designed to enhance guest experiences, maintain hygiene standards and strengthen operational efficiency.",
    heroCta: auditCta,
    blocks: [
      {
        type: "overview",
        eyebrow: "Overview",
        title: "Excellence behind every guest experience.",
        paragraphs: [
          "In hospitality, every detail contributes to the guest experience. From room presentation and kitchen hygiene to event readiness and service quality, consistency is essential.",
          "At DTSS, we deliver specialised hospitality support services tailored to luxury hotels, premium establishments and other hospitality environments.",
          "Our trained professionals, specialised cleaning solutions and structured operational practices help hospitality businesses maintain high service standards.",
          "Through our CARE framework, we support seamless hospitality operations while enabling businesses to focus on delivering memorable guest experiences.",
        ],
      },
      {
        type: "features",
        eyebrow: "What we deliver",
        title: "Hospitality services.",
        items: [
          {
            title: "Guest room services",
            description:
              "Professional housekeeping and room upkeep solutions that support cleanliness, comfort and consistent guest room readiness.",
          },
          {
            title: "Event management services",
            description:
              "Coordinated operational support for event preparation, venue readiness and related hospitality requirements.",
          },
          {
            title: "Stewarding services",
            description:
              "Trained service personnel supporting everyday hospitality operations through disciplined and professional service delivery.",
          },
          {
            title: "Kitchen stewarding",
            description:
              "Organised management of kitchen cleaning, utensils and back-of-house support to maintain smooth kitchen operations.",
          },
          {
            title: "Kitchen hygiene",
            description:
              "Specialised cleaning practices for kitchen surfaces, equipment and food preparation environments to support hygiene and food safety requirements.",
          },
        ],
      },
      {
        type: "care",
        eyebrow: "DTSS CARE",
        title: "DTSS CARE for Hospitality Services.",
        items: [
          {
            letter: "C",
            title: "Compliance",
            description:
              "Defined hygiene procedures, food safety practices and workplace protocols support responsible hospitality operations.",
          },
          {
            letter: "A",
            title: "Assurance",
            description:
              "Structured supervision, quality inspections and service monitoring help maintain consistent hospitality standards.",
          },
          {
            letter: "R",
            title: "Reliability",
            description:
              "Trained professionals and responsive support services help maintain guest room and operational readiness.",
          },
          {
            letter: "E",
            title: "Efficiency",
            description:
              "Optimised workforce deployment and integrated service delivery help streamline hospitality operations and manage costs.",
          },
        ],
      },
    ],
    closing: {
      eyebrow: "Hospitality services",
      title: "Every detail matters. Every experience counts.",
      description: "Delivering hospitality excellence through CARE.",
      primaryCta: connectCta,
    },
  },
  {
    slug: "pharma-solutions",
    name: "Pharma Solutions",
    short: "Supporting controlled, hygienic and audit-ready pharmaceutical environments.",
    icon: dtssImage("img/our-services/pharmaceutical-services.png"),
    banner: siteImage("services/pharma.jpg"),
    title: "Precision in every process. Compliance through CARE.",
    subcopy:
      "Specialised pharmaceutical facility management solutions designed to support regulatory preparedness, hygiene standards and operational excellence.",
    heroCta: auditCta,
    blocks: [
      {
        type: "overview",
        eyebrow: "Overview",
        title: "Supporting pharmaceutical excellence through process discipline.",
        paragraphs: [
          "Pharmaceutical facilities operate in highly regulated environments where hygiene, documentation and process consistency are essential to product quality and regulatory preparedness.",
          "At DTSS, we provide specialised pharmaceutical solutions that combine trained professionals, defined operational procedures, documentation support and technology-enabled service delivery.",
          "Through our CARE framework, we help pharmaceutical businesses maintain controlled environments and strengthen their preparedness for regulatory audits.",
        ],
      },
      {
        type: "features",
        eyebrow: "How we work",
        title: "Our approach.",
        items: [
          {
            title: "Define, design and create SOPs and SLAs",
            description:
              "Developing structured Standard Operating Procedures and Service Level Agreements aligned with facility-specific operational and quality requirements.",
          },
          {
            title: "Defined process for campaign cleaning",
            description:
              "Implementing systematic campaign cleaning procedures to support contamination control and production readiness.",
          },
        ],
      },
      {
        type: "features",
        eyebrow: "What we deliver",
        title: "Pharma solutions.",
        items: [
          {
            title: "USFDA / UKMHRA / GMP audits",
            description:
              "Providing facility management documentation and process support to strengthen preparedness for applicable pharmaceutical regulatory audits.",
          },
          {
            title: "Pre-audit checks and internal audits",
            description:
              "Conducting structured assessments to identify operational gaps and support timely corrective measures before external audits.",
          },
          {
            title: "Smart delivery solutions",
            description:
              "Leveraging mechanisation, technology and structured service processes to improve operational visibility and service consistency.",
          },
          {
            title: "Audit training",
            description:
              "Providing specialised workforce training focused on hygiene procedures, documentation practices and audit preparedness.",
          },
        ],
      },
      {
        type: "care",
        eyebrow: "DTSS CARE",
        title: "DTSS CARE for Pharma Solutions.",
        items: [
          {
            letter: "C",
            title: "Compliance",
            description:
              "Defined SOPs, documentation and audit support strengthen regulatory preparedness and process discipline.",
          },
          {
            letter: "A",
            title: "Assurance",
            description:
              "Structured monitoring, internal assessments and transparent reporting support service quality and traceability.",
          },
          {
            letter: "R",
            title: "Reliability",
            description:
              "Trained professionals and standardised procedures help maintain consistent hygiene and operational readiness.",
          },
          {
            letter: "E",
            title: "Efficiency",
            description:
              "Technology-enabled service delivery and optimised resources help enhance operational performance without compromising quality requirements.",
          },
        ],
      },
    ],
    closing: {
      eyebrow: "Pharma solutions",
      title: "Controlled environments. Confident operations.",
      description: "Driven by compliance. Delivered with CARE.",
      primaryCta: connectCta,
    },
  },
  {
    slug: "floor-care-services",
    name: "Floor Care Services",
    short: "Preserving floor quality, appearance and functionality through specialised care solutions.",
    icon: dtssImage("img/our-services/floor-care-services.png"),
    banner: siteImage("services/floor-care-service.jpg"),
    title: "Every surface deserves specialised CARE.",
    subcopy:
      "Professional floor and surface care solutions designed to enhance appearance, maintain hygiene and support asset longevity.",
    heroCta: auditCta,
    blocks: [
      {
        type: "overview",
        eyebrow: "Overview",
        title: "Preserving the quality beneath every step.",
        paragraphs: [
          "Flooring is one of the most frequently used assets within any facility. Continuous movement, dirt accumulation and everyday wear can affect its appearance, hygiene and durability.",
          "At DTSS, we provide specialised floor and surface care solutions tailored to different materials, usage patterns and facility requirements.",
          "Through trained professionals, appropriate equipment and structured maintenance processes, our CARE framework helps preserve surface quality while supporting long-term maintenance efficiency.",
        ],
      },
      {
        type: "features",
        eyebrow: "What we deliver",
        title: "Floor care services.",
        items: [
          {
            title: "Floor treatment",
            description:
              "Specialised floor cleaning and maintenance treatments selected according to surface type, condition and usage requirements.",
          },
          {
            title: "Stone care",
            description:
              "Professional cleaning and maintenance of natural stone surfaces to preserve their appearance and finish.",
          },
          {
            title: "Carpet shampooing",
            description:
              "Specialised carpet cleaning solutions designed to remove accumulated dirt and maintain carpet hygiene and appearance.",
          },
          {
            title: "Upholstery shampooing",
            description:
              "Professional cleaning of upholstered surfaces using appropriate methods to support cleanliness and fabric care.",
          },
          {
            title: "Crystallization",
            description:
              "Specialised surface treatment for suitable stone flooring to enhance shine and maintain its visual appeal.",
          },
        ],
      },
      {
        type: "care",
        eyebrow: "DTSS CARE",
        title: "DTSS CARE for Floor Care Services.",
        items: [
          {
            letter: "C",
            title: "Compliance",
            description:
              "Appropriate chemical handling, equipment usage and workplace safety practices support responsible floor care.",
          },
          {
            letter: "A",
            title: "Assurance",
            description:
              "Surface-specific procedures, quality inspections and trained professionals help maintain consistent treatment standards.",
          },
          {
            letter: "R",
            title: "Reliability",
            description:
              "Scheduled maintenance and suitable cleaning techniques help preserve floor condition and support asset longevity.",
          },
          {
            letter: "E",
            title: "Efficiency",
            description:
              "Mechanised equipment and planned treatments help optimise cleaning time, resource utilisation and long-term maintenance costs.",
          },
        ],
      },
    ],
    closing: {
      eyebrow: "Floor care services",
      title: "Preserving surfaces. Enhancing spaces.",
      description: "Specialised floor care, delivered with CARE.",
      primaryCta: connectCta,
    },
  },
  {
    slug: "laundry-management",
    name: "Laundry Management",
    short: "Delivering hygienic, reliable and efficiently managed laundry and linen solutions.",
    icon: dtssImage("img/our-services/laundry-management.png"),
    banner: siteImage("services/laundry-management.jpg"),
    title: "Hygiene in every thread. Excellence through CARE.",
    subcopy:
      "Integrated laundry management solutions designed to maintain linen hygiene, ensure availability and streamline everyday operations.",
    heroCta: auditCta,
    blocks: [
      {
        type: "overview",
        eyebrow: "Overview",
        title: "Supporting hygiene beyond the surface.",
        paragraphs: [
          "Effective laundry management plays an important role in maintaining hygiene, operational readiness and service quality across healthcare, hospitality, pharmaceutical and other environments.",
          "At DTSS, we provide structured laundry and linen management solutions aligned with facility-specific hygiene and operational requirements.",
          "From linen collection and washing to handling and distribution, our CARE framework focuses on maintaining consistent processes, reliable service delivery and efficient resource utilisation.",
        ],
      },
      {
        type: "features",
        eyebrow: "What we deliver",
        title: "Laundry management services.",
        items: [
          {
            title: "Laundry operations",
            description:
              "Systematic laundry processing through defined washing procedures and appropriate hygiene practices.",
          },
          {
            title: "Linen management",
            description:
              "Organised handling, collection and distribution of linen to support timely availability and operational readiness.",
          },
          {
            title: "Uniform cleaning services",
            description:
              "Structured cleaning and handling of workwear and uniforms in line with facility-specific requirements.",
          },
          {
            title: "Change room services",
            description:
              "Coordinated support for uniform issuance and change room operations, helping maintain organised and hygienic workplace environments.",
          },
        ],
      },
      {
        type: "care",
        eyebrow: "DTSS CARE",
        title: "DTSS CARE for Laundry Management.",
        items: [
          {
            letter: "C",
            title: "Compliance",
            description:
              "Defined linen handling, washing and hygiene protocols support facility-specific safety and cleanliness requirements.",
          },
          {
            letter: "A",
            title: "Assurance",
            description:
              "Quality checks, process monitoring and structured supervision help maintain consistent laundry standards.",
          },
          {
            letter: "R",
            title: "Reliability",
            description: "Planned laundry schedules and coordinated linen distribution support timely availability.",
          },
          {
            letter: "E",
            title: "Efficiency",
            description:
              "Streamlined laundry processes and optimised water, energy and workforce utilisation help manage operational costs.",
          },
        ],
      },
    ],
    closing: {
      eyebrow: "Laundry management",
      title: "Consistent hygiene. Reliable service.",
      description: "Laundry management, delivered with CARE.",
      primaryCta: connectCta,
    },
  },
  {
    slug: "payroll-services",
    name: "Payroll Services",
    short: "Simplifying workforce administration through structured and reliable payroll solutions.",
    icon: dtssImage("img/our-services/payroll-services.png"),
    banner: siteImage("services/payroll.jpg"),
    title: "Managing payroll. Strengthening trust through CARE.",
    subcopy:
      "Professional payroll management solutions designed to support accurate salary processing, statutory compliance and efficient workforce administration.",
    heroCta: connectCta,
    blocks: [
      {
        type: "overview",
        eyebrow: "Overview",
        title: "Reliable payroll. Responsible workforce management.",
        paragraphs: [
          "Efficient payroll management is essential to employee satisfaction, organisational accountability and smooth business operations.",
          "At DTSS, we provide structured payroll administration solutions that help organisations simplify workforce management and reduce administrative complexities.",
          "By combining technology-enabled processes, systematic documentation and professional expertise, our CARE framework supports accurate and timely payroll operations while strengthening employee confidence.",
        ],
      },
      {
        type: "features",
        eyebrow: "What we deliver",
        title: "Payroll services.",
        items: [
          {
            title: "Payroll processing",
            description:
              "Structured salary processing aligned with employee records, attendance information and applicable payroll requirements.",
          },
          {
            title: "Statutory compliance",
            description:
              "Support for applicable payroll-related statutory requirements, including Provident Fund, ESIC and relevant employment documentation.",
          },
          {
            title: "Attendance management",
            description:
              "Technology-enabled attendance tracking to support accurate workforce records and payroll processing.",
          },
          {
            title: "Employee payroll support",
            description:
              "Organised assistance with payroll-related documentation, salary information and employee queries.",
          },
        ],
      },
      {
        type: "care",
        eyebrow: "DTSS CARE",
        title: "DTSS CARE for Payroll Services.",
        items: [
          {
            letter: "C",
            title: "Compliance",
            description:
              "Structured payroll procedures and statutory documentation support applicable employment and wage-related requirements.",
          },
          {
            letter: "A",
            title: "Assurance",
            description: "Systematic verification and transparent payroll processes strengthen accuracy and accountability.",
          },
          {
            letter: "R",
            title: "Reliability",
            description:
              "Defined payroll cycles and organised workforce records support timely and consistent salary processing.",
          },
          {
            letter: "E",
            title: "Efficiency",
            description:
              "Digital processes and integrated payroll administration help reduce manual intervention and administrative complexity.",
          },
        ],
      },
    ],
    closing: {
      eyebrow: "Payroll services",
      title: "Accurate processes. Confident employees.",
      description: "Managing payroll responsibly through CARE.",
      primaryCta: connectCta,
    },
  },
];

export const getService = (slug) => services.find((service) => service.slug === slug);

export const servicesIndex = {
  eyebrow: "Our solutions",
  title: "How Does DTSS Bring 11 Services Together?",
  description:
    "Engineering to horticulture, pest control to laundry. Scope what you need today and add lines as your site grows.",
};

// Attach each service's FAQ as a content block.
//
// Done here rather than inline in every service object so the questions live
// in one reviewable file, and so a service without FAQs simply renders no
// section instead of carrying an empty one.
//
// It has to end up inside `blocks`, because that is the single array both the
// page renderer and the FAQPage schema read — which is what guarantees the
// structured data can only ever describe questions that are on the page.
services.forEach((service) => {
  const items = serviceFaqs[service.slug];
  if (!items?.length) return;
  service.blocks.push({
    type: "faq",
    eyebrow: "FAQ",
    title: `${service.name} — common questions.`,
    items,
  });
});
