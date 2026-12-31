import frontend_paths from "@/config/frontend-route-paths";
import dtssImage from "@/utils/dtss-image";
import siteImage from "@/utils/site-image";

// "watch us service ..." corporate video embedded on dtss.in industry pages.
//
// VIDEO PAUSED — set to null so no play overlay appears on any industry page
// while the final footage is pending. Restore with:
//   const corporateVideo = "https://www.youtube.com/watch?v=VufDd-QL1c0";
const corporateVideo = null;

const contactCta = (label) => ({ label, href: `${frontend_paths.CONTACT}#form` });

const auditCta = contactCta("Book a free facility audit");
const partnerCta = contactCta("Partner with DTSS");

const defaultCaseStudy = {
  title: "A state-of-the-art facility, operational in two months.",
  description:
    "DTSS provided project and programme management to bring a new manufacturing facility online and fully operational in record time. The facility was operational in just two months, allowing the client to realise 33% of their project return seven months ahead of schedule.",
  image: dtssImage("img/manufacturing case-study1.jpg"),
};

// each industry page carries:
//   description — the short summary used on cards and in the nav
//   title / subcopy — the page banner headline and sub-headline
//   overview — the opening section (copy plus the "our solutions impact" list)
//   care — the four CARE pillars written for this sector
//   advantage — the DTSS advantage strip
//   solutions — the specialised solution cards
//   expertise — grouped capability lists
//   clients / caseStudy — social proof
//   closing — the closing cta band
export const industries = [
  {
    slug: "manufacturing-facility-management",
    name: "Manufacturing",
    description: "Creating safer, smarter and more productive manufacturing environments.",
    cardTitle: "Housekeeping that keeps the production floor running.",
    cardDescription:
      "We are experienced at delivering the specific requirements of manufacturing sites, from large multi-building campuses to smaller facilities.",
    cardImage: siteImage("industries/manufacturing.jpg"),
    banner: siteImage("industries/manufacturing.jpg"),
    title: "How Does DTSS Address the Unique Needs of Manufacturing Facilities?",
    subcopy:
      "Integrated Facility Management solutions designed to strengthen compliance, improve operational reliability and enhance manufacturing productivity.",
    heroCta: auditCta,
    stats: [
      { value: "190+", label: "Clients" },
      { value: "9,500", label: "Service team" },
      { value: "66.5 mn", label: "Sq. ft. serviced" },
      { value: "34", label: "SBUs" },
    ],
    overview: {
      title: "What Does It Take to Keep Manufacturing Moving?",
      paragraphs: [
        "In manufacturing, productivity depends on much more than machinery. It requires a safe working environment, reliable utilities, skilled manpower and consistent facility operations.",
        "At DTSS, we deliver technology-enabled Integrated Facility Management (IFM) solutions tailored to the unique requirements of manufacturing facilities. From production support and engineering services to industrial hygiene and utility management, our solutions help businesses maintain operational continuity while focusing on their core manufacturing activities.",
        "Through our CARE framework, we bring greater accountability, consistency and efficiency to every aspect of facility management.",
      ],
    },
    care: {
      title: "DTSS CARE for Manufacturing.",
      items: [
        {
          letter: "C",
          title: "Compliance",
          subtitle: "Building safer and compliant workplaces",
          description:
            "We support statutory requirements, environmental compliance, occupational health and safety practices, fire and electrical safety, and workplace protocols through structured processes and regular assessments.",
        },
        {
          letter: "A",
          title: "Assurance",
          subtitle: "Making service performance measurable",
          description:
            "Defined service-level agreements, structured supervision, digital monitoring and transparent reporting provide greater visibility and accountability across facility operations.",
        },
        {
          letter: "R",
          title: "Reliability",
          subtitle: "Supporting uninterrupted operations",
          description:
            "Skilled manpower, preventive maintenance, technical expertise and production support services help minimise operational disruptions, improve asset performance and maintain business continuity.",
        },
        {
          letter: "E",
          title: "Efficiency",
          subtitle: "Optimising resources and operational costs",
          description:
            "Through integrated services, mechanisation, digital solutions and efficient resource utilisation, we help manufacturing facilities reduce operational complexity and improve cost efficiency.",
        },
      ],
    },
    advantage: {
      title: "The DTSS advantage",
      items: [
        "Technology-enabled facility monitoring and reporting",
        "Single-point accountability for multiple services",
        "Outcome-based production support",
        "Improved asset performance and lifecycle management",
        "Trained and skilled workforce",
        "Industry-specific operational processes",
        "Scalable and cost-efficient IFM solutions",
      ],
    },
    solutions: [
      {
        title: "Production Support",
        description:
          "Our skilled teams support manufacturing operations through production floor management, dock leveller maintenance, forklift and industrial crane operations. With specialised expertise and structured processes, we help businesses maintain productivity and operational continuity.",
        image: siteImage("solutions/manufacturing/production-support.jpg"),
      },
      {
        title: "Engineering & Energy Audit",
        description:
          "We conduct systematic engineering audits, energy assessments and periodic risk evaluations to identify operational gaps. Our solutions help improve equipment performance, strengthen compliance and optimise energy consumption.",
        image: siteImage("solutions/manufacturing/energy-audit.jpg"),
      },
      {
        title: "Mechanised Cleaning & Hygiene",
        description:
          "Our specialised industrial cleaning solutions include truck-mounted road sweeping, mechanised floor cleaning and structured washroom management. We help maintain hygienic, safer and well-managed manufacturing environments.",
        image: siteImage("solutions/manufacturing/mechanized-cleaning.jpg"),
      },
      {
        title: "Utility Operations & Maintenance",
        description:
          "We provide comprehensive operations and maintenance support for critical plant utilities. Through preventive maintenance and systematic monitoring, we help enhance asset life, minimise downtime and optimise operational costs.",
        image: siteImage("solutions/manufacturing/utility-operations.jpg"),
      },
      {
        title: "Garden & Horticulture",
        description:
          "Our horticulture services include landscape maintenance, nursery management, irrigation and plant care, contributing to well-maintained and environmentally responsible industrial premises.",
        image: siteImage("solutions/manufacturing/horticulture.jpg"),
      },
      {
        title: "Payroll Management",
        description:
          "We streamline workforce payroll administration through structured processes that support accurate, timely and efficient salary disbursement, reducing administrative complexities for businesses.",
        image: siteImage("solutions/manufacturing/payroll.jpg"),
      },
      {
        title: "Pest Control Management",
        description:
          "Our customised pest management programmes help protect raw materials, finished products and manufacturing environments from pest-related risks, supporting hygiene standards and operational continuity.",
        image: siteImage("solutions/manufacturing/pest-control.jpg"),
      },
    ],
    expertise: {
      title: "How Does Our Expertise Vary Across Manufacturing Segments?",
      items: [
        {
          title: "Manufacturing segments",
          description:
            "Our understanding of diverse manufacturing environments enables us to customise facility management solutions according to production cycles, operational requirements and site-specific challenges.",
          list: [
            "Automotive & auto ancillaries",
            "FMCG",
            "Pharmaceutical manufacturing",
            "Specialised manufacturing units",
          ],
        },
      ],
    },
    caseStudy: defaultCaseStudy,
    clients: {
      title: "Trusted by manufacturers across India",
      description:
        "Partnering with manufacturing businesses to create safer, more reliable and operationally efficient production environments.",
    },
    clientsLogo: dtssImage("img/our-clients/manufacture_logo_slide.png"),
    closing: {
      eyebrow: "Manufacturing",
      title: "Your manufacturing goals. Our CARE commitment.",
      description:
        "With integrated expertise, skilled people and technology-driven processes, DTSS helps create safer, more reliable and operationally efficient manufacturing environments. One partner. Multiple services. One integrated ecosystem.",
      primaryCta: partnerCta,
    },
  },
  {
    slug: "pharmaceutical-facility-management",
    name: "Pharmaceutical",
    description: "Creating safe, hygienic, compliant and audit-ready pharmaceutical environments.",
    cardTitle: "Safe, hygienic, GMP-compliant and audit-ready.",
    cardDescription:
      "Ensuring a safe, secured, hygienic and audit-ready facility by guaranteeing a safe environment for product making.",
    cardImage: siteImage("industries/pharmaceuticals.jpg"),
    banner: siteImage("industries/pharmaceuticals.jpg"),
    video: corporateVideo,
    title: "How Does CARE Strengthen Pharmaceutical Operations?",
    subcopy:
      "Specialised Integrated Facility Management solutions that strengthen compliance, support product integrity and enhance operational performance across pharmaceutical facilities.",
    heroCta: auditCta,
    stats: [
      { value: "80+", label: "Pharmaceutical clients" },
      { value: "4,000+", label: "Service professionals" },
      { value: "28 mn", label: "Sq. ft. serviced" },
      { value: "34", label: "Strategic business units" },
    ],
    overview: {
      title: "How Does DTSS Support Quality Across Pharmaceutical Facilities?",
      paragraphs: [
        "In the pharmaceutical industry, maintaining a controlled environment is essential to product quality, regulatory compliance and business continuity. Every facility operation, from cleanroom hygiene to critical utility maintenance, plays an important role in maintaining these standards.",
        "At DTSS, we deliver specialised, technology-enabled Integrated Facility Management (IFM) solutions tailored to the stringent requirements of pharmaceutical facilities.",
        "Through defined SOPs, trained professionals, mechanisation, robotic cleaning and preventive maintenance, we support pharmaceutical businesses in maintaining controlled, hygienic and audit-ready environments.",
        "Our CARE framework brings compliance, assurance, reliability and efficiency into everyday facility operations.",
      ],
    },
    care: {
      title: "DTSS CARE for Pharmaceutical.",
      items: [
        {
          letter: "C",
          title: "Compliance",
          subtitle: "Maintaining standards. Strengthening audit readiness.",
          description:
            "We support cGMP requirements, USFDA and UK MHRA audit preparedness through structured SOPs, documentation, hygiene protocols, pre-audit checks and specialised workforce training.",
        },
        {
          letter: "A",
          title: "Assurance",
          subtitle: "Delivering consistency through process control",
          description:
            "Defined SLAs, digital monitoring, systematic inspections and transparent reporting help maintain service quality, traceability and operational accountability.",
        },
        {
          letter: "R",
          title: "Reliability",
          subtitle: "Keeping critical environments operational",
          description:
            "Preventive maintenance, skilled technical teams and structured facility operations support the reliability of critical utilities, controlled environments and production-support functions.",
        },
        {
          letter: "E",
          title: "Efficiency",
          subtitle: "Enhancing performance without compromising quality",
          description:
            "Mechanisation, robotic cleaning, integrated service delivery and optimised resource utilisation help improve productivity and manage operational costs while maintaining required hygiene and quality standards.",
        },
      ],
    },
    advantage: {
      title: "The DTSS advantage",
      items: [
        "Compliance-focused facility management",
        "Specialised cleanroom and hygiene expertise",
        "Audit readiness and documentation support",
        "Mechanisation and robotic cleaning technology",
        "Trained pharmaceutical facility professionals",
        "Single-point service accountability",
        "Reliable critical utility management",
        "Cost-efficient and scalable IFM solutions",
      ],
    },
    solutions: [
      {
        title: "Mechanised Cleaning & Hygiene",
        description:
          "Our mechanised cleaning solutions use specialised equipment, approved cleaning agents and defined procedures to maintain hygiene, minimise manual exposure and support contamination control across pharmaceutical facilities.",
        image: siteImage("solutions/pharmaceutical/mechanised-cleaning.jpg"),
      },
      {
        title: "Cleanroom Solutions",
        description:
          "Dedicated equipment, trained professionals and standardised cleaning protocols help maintain the required hygiene standards across sensitive and high-risk pharmaceutical environments.",
        image: siteImage("solutions/pharmaceutical/cleanroom-solutions.jpg"),
      },
      {
        title: "Robotic Cleaning",
        description:
          "Technology-driven robotic cleaning supports consistent cleaning performance, improved productivity and reduced manual intervention. Digital reporting provides greater visibility into cleaning activities and supports audit documentation.",
        image: siteImage("solutions/pharmaceutical/robotic-cleaning.jpg"),
      },
      {
        title: "Production Support Services",
        description:
          "Our integrated production support solutions bring skilled manpower, structured supervision and real-time operational reporting together under a single management platform.",
        image: siteImage("solutions/pharmaceutical/production-support.jpg"),
      },
      {
        title: "M&E Solutions",
        description:
          "Our experienced technical teams deliver systematic engineering and maintenance solutions that support critical equipment performance, utility reliability and facility-specific audit requirements.",
        image: dtssImage("img/our-solutions/engineering-services.jpg"),
      },
      {
        title: "Integrated Facility Management Services",
        description:
          "We bring housekeeping, engineering, security, waste management and other essential facility services together under one integrated delivery model, simplifying management and strengthening accountability.",
        image: siteImage("solutions/pharmaceutical/integrated-facility.jpg"),
      },
      {
        title: "Pest Management Solutions",
        description:
          "Our customised pest management programmes focus on preventive measures, monitoring and controlled interventions to minimise contamination risks and protect pharmaceutical materials, products and infrastructure.",
        image: siteImage("solutions/pharmaceutical/pest-management.jpg"),
      },
    ],
    expertise: {
      title: "What we bring to every pharmaceutical site. ? ",
      items: [
        {
          title: "Production Support Services",
          description:
            "Our outcome-based production support solutions are aligned with pharmaceutical production cycles and operational requirements.",
          list: [
            "Process line manpower",
            "Packaging and end-of-line operations",
            "Warehouse support",
            "Loading and unloading",
            "Forklift and crane operations",
            "Dock leveller operations",
            "Cherry picker and CNC operations",
            "Skilled workforce deployment",
          ],
        },
        {
          title: "M&E Solutions",
          description:
            "We provide comprehensive operation and maintenance services for critical plant utilities, supporting equipment reliability and operational continuity.",
          list: [
            "HVAC systems",
            "Boilers and DG systems",
            "STP, ETP and WTP operations",
            "HT and LT electrical panels",
            "AMC management",
            "Preventive maintenance",
            "Energy audits",
            "Power quality analysis",
            "Earthing and vibration analysis",
          ],
        },
        {
          title: "Integrated Facility Management Services",
          description: "Our integrated approach brings multiple facility services under one accountable management system.",
          list: [
            "Mechanised cleaning of production and non-production areas",
            "Facility cleaning and sanitisation",
            "Mechanised road and drainage cleaning",
            "Civil, electrical, plumbing and carpentry maintenance",
            "Waste management",
            "Pest management",
            "Gardening and landscaping",
          ],
        },
        {
          title: "Pharmaceutical Compliance & Audit Support",
          description:
            "Our specialised processes and documentation support help pharmaceutical facilities strengthen their regulatory and audit preparedness.",
          list: [
            "Development of SOPs and SLAs",
            "Defined campaign cleaning processes",
            "USFDA, UK MHRA and GMP audit documentation support",
            "Pre-audit checks and internal audits",
            "Audit readiness training",
            "Smart service delivery solutions",
          ],
        },
      ],
    },
    caseStudy: {
      title: "Transforming IFM services in a pharmaceutical plant, Himachal Pradesh.",
      description:
        "Multiple vendors consolidated under DTSS, GMP audit readiness through compliance assurance, digitised checklists and an employee-engagement programme that keeps salaries paid by the 7th of every month.",
      image: dtssImage("img/case-studies/transforming-fm-services.jpg"),
      href: "/case-studies/pharmaceutical-plant-himachal-pradesh",
    },
    clients: {
      title: "Trusted by the pharmaceutical industry",
      description:
        "Partnering with pharmaceutical businesses to support quality, compliance, operational reliability and facility management excellence.",
    },
    clientsLogo: dtssImage("img/our-clients/pharma_logo_slide.jpg"),
    closing: {
      eyebrow: "Pharmaceutical",
      title: "Where pharmaceutical precision meets CARE.",
      description:
        "With specialised expertise, advanced technology and disciplined processes, DTSS supports safer, compliant and operationally efficient pharmaceutical environments. Driven by compliance. Delivered with CARE.",
      primaryCta: partnerCta,
    },
  },
  {
    slug: "healthcare-facility-management",
    name: "Healthcare",
    description:
      "Creating safer, hygienic and patient-centric healthcare environments through technology-enabled facility management.",
    cardTitle: "Better patient care. Fewer hospital-acquired infections.",
    cardDescription:
      "The greatest success we know is to help the healthcare industry succeed in providing community care and public well-being.",
    cardImage: siteImage("industries/healthcare.jpg"),
    banner: siteImage("industries/healthcare.jpg"),
    title: "How Does CARE Strengthen Healthcare Operations?",
    subcopy:
      "Specialised Integrated Facility Management solutions designed to strengthen infection prevention, enhance patient experience and support uninterrupted healthcare operations.",
    heroCta: auditCta,
    stats: [
      { value: "120", label: "Clients" },
      { value: "6,000+", label: "Service professionals" },
      { value: "34 mn", label: "Sq. ft. serviced" },
      { value: "41", label: "Strategic business units" },
    ],
    overview: {
      title: "How Does DTSS Help Create Safer Spaces for Patients?",
      paragraphs: [
        "In healthcare, the quality of care extends beyond medical treatment. A hygienic environment, reliable infrastructure and responsive facility operations are equally important to the safety and well-being of patients, medical professionals and visitors.",
        "At DTSS, we deliver specialised, digitally enabled Integrated Facility Management (IFM) solutions tailored to the complex requirements of healthcare facilities.",
        "From infection prevention and patient support to engineering services and hospital hygiene, our trained professionals, advanced technology and structured processes work together to support efficient healthcare operations.",
        "Through our CARE framework, we enable healthcare institutions to focus on their primary responsibility: delivering quality patient care.",
      ],
      listTitle: "Our solutions impact the following areas",
      list: [
        "Patient care and safety",
        "Prevention of hospital-acquired infections (HAIs)",
        "Patient satisfaction and experience",
        "Operational continuity",
        "Process efficiency",
        "Cost optimisation",
      ],
    },
    care: {
      title: "DTSS CARE for Healthcare.",
      items: [
        {
          letter: "C",
          title: "Compliance",
          subtitle: "Strengthening hygiene and infection control",
          description:
            "We support healthcare hygiene standards, infection prevention protocols, biomedical waste handling requirements and workplace safety through defined procedures, specialised training and regular inspections.",
        },
        {
          letter: "A",
          title: "Assurance",
          subtitle: "Building confidence in every service",
          description:
            "Structured supervision, digital checklists, hygiene verification and transparent reporting bring greater visibility, consistency and accountability to healthcare facility operations.",
        },
        {
          letter: "R",
          title: "Reliability",
          subtitle: "Supporting readiness around the clock",
          description:
            "Responsive housekeeping teams, planned engineering maintenance, efficient patient movement and timely discharge cleaning help maintain hospital readiness and operational continuity.",
        },
        {
          letter: "E",
          title: "Efficiency",
          subtitle: "Enhancing operations and patient experience",
          description:
            "Integrated facility services, mechanisation and digital solutions help optimise resources, improve service turnaround times and create a more patient-centric healthcare environment.",
        },
      ],
    },
    advantage: {
      title: "The DTSS advantage",
      items: [
        "Single-point accountability for integrated facility services",
        "Digitally enabled service monitoring and reporting",
        "Specialised healthcare hygiene and infection control expertise",
        "Improved patient experience and operational efficiency",
        "Trained and experienced healthcare support professionals",
        "Optimised maintenance costs and resource utilisation",
        "Enhanced infrastructure reliability and asset longevity",
      ],
    },
    solutions: [
      {
        title: "Patient Care & Infection Control",
        description:
          "Our trained healthcare support teams follow defined hygiene and infection prevention protocols to minimise cross-contamination risks and maintain safer environments for patients, medical professionals and visitors.",
        image: siteImage("solutions/healthcare/patient-care.jpg"),
      },
      {
        title: "Laundry Operations & Linen Management",
        description:
          "We support efficient hospital linen management through structured collection, washing, handling and distribution processes, maintaining hygiene standards and ensuring timely availability.",
        image: siteImage("solutions/healthcare/laundry.jpg"),
      },
      {
        title: "Airborne Infection Control",
        description:
          "Our airborne infection control solutions incorporate Upper-Room Ultraviolet Germicidal Irradiation (UVGI) technology to help reduce airborne transmission risks and support safer indoor environments.",
        image: siteImage("solutions/healthcare/airborne.jpg"),
      },
      {
        title: "Mechanised Cleaning & Hygiene",
        description:
          "Specialised cleaning equipment, defined cleaning protocols and trained professionals help maintain consistent hygiene standards across patient rooms, critical areas and common spaces while improving resource efficiency.",
        image: dtssImage("img/our-solutions/mechanised.jpg"),
      },
      {
        title: "Engineering Services",
        description:
          "Our planned maintenance and engineering solutions support the performance and reliability of essential hospital infrastructure, helping minimise unexpected breakdowns and operational disruptions.",
        image: siteImage("solutions/healthcare/energy-audit.jpg"),
      },
      {
        title: "Waste Management",
        description:
          "We support the segregation and safe handling of biomedical waste in accordance with applicable regulatory requirements and hospital-defined protocols.",
        image: siteImage("solutions/healthcare/waste-management.jpg"),
      },
      {
        title: "Garden & Horticulture",
        description:
          "Our landscaping and horticulture services help maintain welcoming green spaces that contribute to a comfortable and positive healthcare environment for patients, staff and visitors.",
        image: siteImage("solutions/healthcare/horticulture.jpg"),
      },
      {
        title: "Pest Control Management",
        description:
          "Our preventive pest management solutions help maintain hygienic healthcare environments through regular monitoring and controlled interventions, reducing pest-related health and contamination risks.",
        image: siteImage("solutions/healthcare/pest-control.jpg"),
      },
    ],
    expertise: {
      title: "What we bring to every healthcare site.",
      items: [
        {
          title: "Subject Matter Expertise (SME)",
          description:
            "DTSS brings specialised knowledge of healthcare facility operations through trained professionals, standardised processes and industry-specific service delivery.",
          list: [
            "Patient care support",
            "Operation theatre cleaning",
            "Critical area hygiene management",
            "Colour-coded cleaning equipment and tools",
            "Specialised cleaning procedures",
            "Healthcare-specific workforce training",
          ],
        },
        {
          title: "Patient Satisfaction",
          description:
            "We leverage digital technology to improve the speed, coordination and responsiveness of hospital support services. Our iPorter application uses beacon-enabled technology to streamline patient movement within healthcare facilities, helping reduce waiting times and improve workforce productivity. Digital monitoring of post-discharge cleaning also supports timely room readiness, improving the overall patient experience.",
        },
        {
          title: "Containment & Control of Infections (HAIs)",
          description:
            "Our infection prevention approach combines technology, trained professionals and structured hygiene practices. We use Hygiena ATP monitoring to assess surface cleanliness, particularly across high-touch areas. Regular post-discharge room inspections and UVGI technology further support hospital infection prevention measures.",
        },
        {
          title: "Specialised Services",
          description:
            "We integrate essential healthcare support services to create a coordinated and efficiently managed hospital environment.",
          list: [
            "Hospital laundry management",
            "Specialised floor care",
            "Landscaping and garden maintenance",
            "Pest management",
            "Security services",
            "Patient support services",
          ],
        },
      ],
    },
    caseStudy: defaultCaseStudy,
    clients: {
      title: "Trusted by healthcare institutions across India",
      description:
        "Partnering with healthcare institutions to create safer, cleaner and more reliable environments that support quality patient care.",
    },
    clientsLogo: dtssImage("img/our-clients/health_logo_slide.png"),
    closing: {
      eyebrow: "Healthcare",
      title: "Because every environment plays a role in patient care.",
      description:
        "With specialised expertise, technology-enabled solutions and disciplined processes, DTSS helps healthcare institutions maintain environments where medical professionals can focus on delivering care. Supporting healthcare. Delivering CARE.",
      primaryCta: partnerCta,
    },
  },
  {
    slug: "commercial-facility-management",
    name: "Commercial Spaces",
    description:
      "Creating smarter, safer and high-performing workplaces through technology-enabled Integrated Facility Management solutions.",
    cardTitle: "Workplaces that impress clients and retain talent.",
    cardDescription:
      "Underpinned by leading technology and flawless service excellence for commercial and co-working spaces.",
    cardImage: siteImage("industries/commercial.jpg"),
    banner: siteImage("industries/commercial.jpg"),
    video: corporateVideo,
    title: "How Does DTSS Improve the Everyday Workplace Experience ?",
    subcopy:
      "Integrated Facility Management solutions designed to enhance workplace experience, strengthen operational reliability and improve business efficiency.",
    heroCta: auditCta,
    stats: [
      { value: "270+", label: "Clients" },
      { value: "13,500", label: "Service professionals" },
      { value: "108 mn", label: "Sq. ft. serviced" },
      { value: "34", label: "Strategic business units" },
    ],
    overview: {
      title: "What Does It Take to Create a High-Performing Workplace?",
      paragraphs: [
        "A well-managed workplace does more than provide a comfortable working environment. It influences employee productivity, organisational performance, customer experience and business continuity.",
        "At DTSS, we deliver technology-enabled Integrated Facility Management (IFM) solutions tailored to the evolving requirements of corporate offices, commercial establishments and co-working spaces.",
        "From workplace hygiene and engineering maintenance to business support and sustainability initiatives, our integrated approach brings people, processes and technology together to deliver consistent service performance.",
        "Through our CARE framework, we help organisations create environments where people thrive, infrastructure performs reliably and businesses can focus on growth.",
      ],
      listTitle: "Our solutions impact the following areas",
      list: [
        "Employee experience and well-being",
        "Workplace productivity",
        "Health, safety and compliance",
        "Infrastructure reliability",
        "Energy and resource optimisation",
        "Operational cost efficiency",
      ],
    },
    care: {
      title: "DTSS CARE for Commercial Spaces.",
      items: [
        {
          letter: "C",
          title: "Compliance",
          subtitle: "Creating safer and responsible workplaces",
          description:
            "We support workplace health and safety standards, statutory requirements, fire and electrical safety, hygiene protocols and environmental practices through defined procedures and regular assessments.",
        },
        {
          letter: "A",
          title: "Assurance",
          subtitle: "Delivering consistency across every touchpoint",
          description:
            "Structured supervision, defined SLAs, digital monitoring and transparent reporting help maintain consistent service standards, operational visibility and accountability across workplaces.",
        },
        {
          letter: "R",
          title: "Reliability",
          subtitle: "Keeping workplaces ready for business",
          description:
            "Preventive maintenance, skilled technical teams and responsive support services help maintain infrastructure performance, minimise disruptions and support business continuity.",
        },
        {
          letter: "E",
          title: "Efficiency",
          subtitle: "Making every resource work better",
          description:
            "Integrated service delivery, intelligent technology, energy management and optimised workforce deployment help reduce operational complexity, manage costs and support sustainable workplace performance.",
        },
      ],
    },
    advantage: {
      title: "The DTSS advantage",
      items: [
        "Single-point accountability for multiple facility services",
        "Technology-enabled monitoring and reporting",
        "Enhanced employee and visitor experience",
        "Standardised service delivery across multiple locations",
        "Proactive infrastructure and asset management",
        "Energy and resource optimisation",
        "Skilled and professionally trained workforce",
        "Scalable and cost-efficient IFM solutions",
      ],
    },
    solutions: [
      {
        title: "Cleaning Solutions",
        description:
          "Our specialised cleaning solutions include smart surface disinfection, Life Shield and floor care programmes. Through structured hygiene practices and appropriate cleaning technologies, we help reduce cross-contamination risks and maintain healthier workplace environments.",
        image: siteImage("solutions/commercial-spaces/cleaning-solutions.jpg"),
      },
      {
        title: "Engineering Services",
        description:
          "Our planned maintenance and engineering solutions support the performance of critical building systems. Regular inspections, preventive maintenance and timely interventions help extend asset life and minimise unexpected operational disruptions.",
        image: siteImage("solutions/commercial-spaces/engineering.jpg"),
      },
      {
        title: "Business Support Solutions",
        description:
          "We deliver professional workplace support services, including front desk management, helpdesk operations, mailroom management, transportation assistance, concierge and pantry services, creating a seamless experience for employees and visitors.",
        image: siteImage("solutions/commercial-spaces/business-support-solutions.jpg"),
      },
      {
        title: "Gardening & Landscaping Solutions",
        description:
          "Our landscaping solutions encompass landscape design, garden maintenance and the upkeep of outdoor spaces. We help create welcoming, aesthetically pleasing and well-maintained commercial environments.",
        image: siteImage("solutions/commercial-spaces/horticulture.jpg"),
      },
      {
        title: "Mechanised Cleaning & Hygiene",
        description:
          "Through advanced cleaning equipment, mechanisation and standardised procedures, we maintain consistent hygiene standards across workspaces, common areas and high-footfall zones while improving cleaning productivity and resource efficiency.",
        image: siteImage("solutions/commercial-spaces/mechanized-cleaning.jpg"),
      },
      {
        title: "Pest Management Solutions",
        description:
          "Our customised pest management programmes combine preventive measures, regular monitoring and controlled interventions to help maintain hygienic, safe and well-managed commercial premises.",
        image: siteImage("solutions/commercial-spaces/pest-management.jpg"),
      },
    ],
    expertise: {
      title: "What we bring to every workplace ?",
      items: [
        {
          title: "Business Support Services",
          description:
            "Our professional business support solutions simplify everyday workplace operations and allow organisations to focus on their core business activities.",
          list: [
            "Front desk and reception management",
            "Helpdesk management",
            "Concierge services",
            "Pantry and office support",
            "Mailroom management",
            "Meeting and conference management",
            "Transportation management",
            "Parking management",
            "Staffing and workforce support",
          ],
        },
        {
          title: "Mechanical & Electrical (M&E) Solutions",
          description:
            "We deliver comprehensive engineering and maintenance solutions to support the reliability, safety and efficiency of commercial building infrastructure.",
          list: [
            "HVAC systems",
            "DG and electrical systems",
            "HT and LT panels",
            "Building Management Systems (BMS)",
            "Fire and safety systems",
            "Water treatment systems",
            "Preventive maintenance",
            "AMC and vendor management",
            "Energy audits and management",
            "Power quality analysis",
          ],
        },
        {
          title: "Integrated Facility Management Services",
          description:
            "Our integrated approach brings essential workplace services together under a single management framework, ensuring greater coordination, accountability and consistency.",
          list: [
            "Workplace cleaning and sanitisation",
            "Mechanised cleaning",
            "Floor and carpet care",
            "Façade cleaning",
            "Waste management",
            "Civil, electrical, plumbing and carpentry maintenance",
            "Gardening and landscaping",
            "Pest management",
            "Facility monitoring and digital reporting",
          ],
        },
      ],
    },
    caseStudy: {
      title: "Transforming IFM services in a large multi-location co-working space.",
      description:
        "One million sq. ft. across 24 locations: multiple vendors consolidated into a single point solution, all AMCs managed directly, 5% year-on-year cost saving and 100+ monthly invoices reduced to one per location.",
      image: dtssImage("img/case-studies/co-working-space.jpg"),
      href: "/case-studies/multi-location-co-working-space",
    },
    clients: {
      title: "Trusted by leading commercial establishments across India",
      description:
        "Partnering with businesses to create high-performing workplaces that enhance employee experience, operational reliability and sustainable growth.",
    },
    clientsLogo: dtssImage("img/our-clients/comm_logo_slide.jpg"),
    closing: {
      eyebrow: "Commercial spaces",
      title: "Better workplaces. Stronger business performance.",
      description:
        "With integrated expertise, skilled professionals and technology-driven solutions, DTSS transforms commercial environments into safer, smarter and more efficient workplaces. Enhancing workplace experiences. Delivering CARE.",
      primaryCta: partnerCta,
    },
  },
  {
    slug: "data-centre-facility-management",
    name: "Data Centres",
    description:
      "Protecting critical infrastructure and supporting uninterrupted operations through reliable, technology-enabled facility management solutions.",
    cardTitle: "Zero dust. Zero downtime. Zero surprises.",
    cardDescription:
      "A customised facility management programme that not only protects the infrastructure but also ensures business continuity.",
    cardImage: siteImage("industries/data-centrres.jpg"),
    banner: siteImage("industries/data-centrres.jpg"),
    video: corporateVideo,
    title: "How Does CARE Support Reliable Data Centre Operations?",
    subcopy:
      "Specialised Integrated Facility Management solutions designed to protect critical assets, enhance operational uptime and optimise data centre performance.",
    heroCta: auditCta,
    stats: [
      { value: "50", label: "Clients" },
      { value: "2,500", label: "Service professionals" },
      { value: "19 mn", label: "Sq. ft. serviced" },
      { value: "34", label: "Strategic business units" },
    ],
    overview: {
      title: "How Does DTSS Strengthen Digital Infrastructure?",
      paragraphs: [
        "Data centres are the backbone of an increasingly digital world, where infrastructure reliability, environmental control and uninterrupted operations are essential to business continuity.",
        "At DTSS, we deliver specialised, technology-enabled Integrated Facility Management (IFM) solutions tailored to the critical requirements of data centre environments.",
        "From critical asset maintenance and dust management to energy optimisation and fire protection, our skilled professionals follow defined operational procedures to support infrastructure performance.",
        "Through preventive and predictive maintenance, continuous workforce development and integrated service delivery, our CARE framework helps data centres maintain operational reliability while optimising resources and managing costs.",
      ],
      listTitle: "Our solutions impact the following areas",
      list: [
        "Operational uptime and business continuity",
        "Critical infrastructure protection",
        "Asset performance and longevity",
        "Environmental control",
        "Energy and resource efficiency",
        "Safety and regulatory compliance",
      ],
    },
    care: {
      title: "DTSS CARE for Data Centres.",
      items: [
        {
          letter: "C",
          title: "Compliance",
          subtitle: "Protecting critical environments through process discipline",
          description:
            "We support regulatory requirements, electrical and fire safety standards, environmental protocols and workplace safety through structured SOPs, regular inspections and systematic documentation.",
        },
        {
          letter: "A",
          title: "Assurance",
          subtitle: "Greater visibility. Stronger operational control.",
          description:
            "Defined SLAs, digital monitoring, structured supervision and performance reporting provide greater visibility into facility operations, supporting consistent and accountable service delivery.",
        },
        {
          letter: "R",
          title: "Reliability",
          subtitle: "Keeping mission-critical infrastructure operational",
          description:
            "Preventive and predictive maintenance, skilled technical professionals and responsive facility support help minimise infrastructure-related disruptions and maintain the reliability of critical assets.",
        },
        {
          letter: "E",
          title: "Efficiency",
          subtitle: "Optimising energy and infrastructure performance",
          description:
            "Through energy monitoring, power quality assessments, mechanisation and integrated resource management, we help data centres improve operational efficiency and manage infrastructure costs.",
        },
      ],
    },
    advantage: {
      title: "The DTSS advantage",
      items: [
        "Specialised critical environment management",
        "Proactive asset monitoring and maintenance",
        "Technology-enabled service delivery",
        "Skilled and continuously trained technical workforce",
        "Energy management and cost optimisation",
        "Single-point accountability for facility operations",
        "Enhanced infrastructure reliability",
        "Scalable Integrated Facility Management solutions",
      ],
    },
    solutions: [
      {
        title: "Asset Operations & Maintenance",
        description:
          "Our specialised technical teams manage essential infrastructure, including chiller systems, fire control systems, CCTV, water panels and pumps. Preventive and predictive maintenance help improve asset performance, extend equipment life and minimise unplanned disruptions.",
        image: siteImage("solutions/data-centres/asset-operations.jpg"),
      },
      {
        title: "Smart Dust Free Programme",
        description:
          "Our structured dust management programme combines mechanised sweeping, specialised floor cleaning and controlled cleaning practices to minimise particulate contamination. These solutions help protect sensitive equipment and maintain appropriate environmental conditions across critical server areas.",
        image: siteImage("solutions/data-centres/smart-dust-free-programme.jpg"),
      },
      {
        title: "Energy Management",
        description:
          "Our energy management solutions focus on power infrastructure readiness through regular inspections, system changeovers, synchronisation, fuel availability and battery condition monitoring. Periodic power quality assessments help identify efficiency improvement opportunities and support reliable operations.",
        image: siteImage("solutions/data-centres/energy-management.jpg"),
      },
      {
        title: "Pest Management Solutions",
        description:
          "We implement preventive pest management programmes through regular monitoring, entry-point management, responsible waste handling and controlled material movement. Specialised rodent and bird control measures help protect critical infrastructure and maintain facility hygiene.",
        image: siteImage("solutions/data-centres/pest-control.jpg"),
      },
      {
        title: "Fire Protection",
        description:
          "Our fire protection services support the monitoring and maintenance of fire alarms, hydrant systems and gas suppression systems. With a three-level protection approach covering the building, room and rack, we help strengthen fire safety preparedness across data centre environments.",
        image: siteImage("solutions/data-centres/fire-protection.jpg"),
      },
    ],
    expertise: {
      title: "What we bring to every data centre ?",
      items: [
        {
          title: "Critical Infrastructure Support Services",
          description:
            "Our skilled professionals support the day-to-day facility requirements of mission-critical environments through defined processes and proactive operational management.",
          list: [
            "Critical environment management",
            "Skilled technical manpower deployment",
            "Infrastructure inspections",
            "Equipment condition monitoring",
            "Preventive and predictive maintenance support",
            "Facility incident reporting and escalation",
            "Emergency response preparedness",
          ],
        },
        {
          title: "Mechanical & Electrical (M&E) Solutions",
          description:
            "Our engineering expertise supports the performance, safety and operational reliability of essential data centre infrastructure.",
          list: [
            "HVAC and chiller systems",
            "DG systems",
            "HT and LT electrical panels",
            "Building Management Systems (BMS)",
            "Fire and safety systems",
            "Water treatment systems",
            "AMC management",
            "Preventive and predictive maintenance",
            "Energy audits",
            "Power quality analysis",
            "Earthing and vibration analysis",
          ],
        },
        {
          title: "Integrated Facility Management Services",
          description:
            "Our integrated service delivery model brings essential facility operations together under one accountable management framework, supporting consistency and operational continuity.",
          list: [
            "Specialised server area cleaning",
            "Mechanised floor cleaning",
            "Dust and contamination management",
            "Common area hygiene management",
            "Civil, electrical, plumbing and carpentry maintenance",
            "Waste management",
            "Pest management",
            "Gardening and landscaping",
            "Digital facility monitoring and reporting",
          ],
        },
      ],
    },
    caseStudy: defaultCaseStudy,
    clients: {
      title: "Trusted by businesses managing mission-critical infrastructure",
      description:
        "Partnering with data centre operators to protect critical assets, strengthen operational resilience and support uninterrupted digital infrastructure.",
    },
    clientsLogo: dtssImage("img/our-clients/data_logo_slide.jpg"),
    closing: {
      eyebrow: "Data centres",
      title: "Because critical infrastructure cannot afford uncertainty.",
      description:
        "With specialised technical expertise, proactive maintenance and technology-enabled facility management, DTSS supports reliable, resilient and energy-efficient data centre environments. Protecting infrastructure. Powering continuity. Delivering CARE.",
      primaryCta: partnerCta,
    },
  },
  {
    slug: "residential-facility-management",
    name: "Residential Spaces",
    description:
      "Creating safer, cleaner and smarter living spaces through customised Integrated Facility Management solutions.",
    cardTitle: "Safer, cleaner and smarter living spaces.",
    cardDescription:
      "A tailor-made solution to create safer, cleaner and smarter living spaces for gated communities and townships.",
    cardImage: siteImage("industries/residential.jpg"),
    banner: siteImage("industries/residential.jpg"),
    video: corporateVideo,
    title: "How Does CARE Improve Life in Residential Communities?",
    subcopy:
      "Integrated Facility Management solutions designed to enhance resident experience, maintain infrastructure reliability and create well-managed residential communities.",
    heroCta: auditCta,
    stats: [
      { value: "50", label: "Clients" },
      { value: "2,500", label: "Service professionals" },
      { value: "18 mn", label: "Sq. ft. serviced" },
      { value: "22", label: "Strategic business units" },
    ],
    overview: {
      title: "How Does DTSS Improve the Quality of Community Living?",
      paragraphs: [
        "A residential space is more than a collection of homes. It is a shared environment where cleanliness, safety, comfort and reliable infrastructure shape the everyday living experience.",
        "At DTSS, we deliver technology-enabled Integrated Facility Management (IFM) solutions tailored to the unique requirements of residential complexes, gated communities and townships.",
        "From maintaining common areas and recreational amenities to managing essential utilities and landscaped spaces, our skilled professionals and structured processes help maintain consistently high service standards.",
        "Through our CARE framework, real-time data and integrated service delivery, we help residential communities enhance their living experience while managing operational costs effectively.",
      ],
      listTitle: "Our solutions impact the following areas",
      list: [
        "Resident experience and satisfaction",
        "Community hygiene and safety",
        "Infrastructure and amenity management",
        "Asset performance and longevity",
        "Sustainable resource utilisation",
        "Operational cost efficiency",
      ],
    },
    care: {
      title: "DTSS CARE for Residential Spaces.",
      items: [
        {
          letter: "C",
          title: "Compliance",
          subtitle: "Creating safe and responsible communities",
          description:
            "We support applicable statutory requirements, hygiene standards, fire and electrical safety, waste management practices and workplace safety through defined procedures and periodic assessments.",
        },
        {
          letter: "A",
          title: "Assurance",
          subtitle: "Delivering consistency in everyday living",
          description:
            "Structured supervision, defined service standards, digital monitoring and transparent reporting bring greater visibility and accountability to residential facility operations.",
        },
        {
          letter: "R",
          title: "Reliability",
          subtitle: "Keeping essential services running",
          description:
            "Preventive maintenance, skilled technical professionals and responsive support services help maintain the reliability of building infrastructure, common areas and recreational amenities.",
        },
        {
          letter: "E",
          title: "Efficiency",
          subtitle: "Smarter management for better living",
          description:
            "Integrated services, mechanised cleaning, energy management and optimised workforce deployment help residential communities manage maintenance costs and utilise resources efficiently.",
        },
      ],
    },
    advantage: {
      title: "The DTSS advantage",
      items: [
        "Single-point accountability for residential facility operations",
        "Technology-enabled monitoring and reporting",
        "Enhanced resident experience",
        "Proactive infrastructure maintenance",
        "Professionally trained service teams",
        "Efficient management of recreational amenities",
        "Optimised operational and maintenance costs",
        "Customised solutions for residential communities",
      ],
    },
    solutions: [
      {
        title: "Gardening & Grounds Maintenance",
        description:
          "Our specialised horticulture solutions include landscape design, garden upkeep, playground maintenance and cleaning of water features. We help preserve the visual appeal and functionality of outdoor spaces across residential communities.",
        image: siteImage("solutions/residential/garden.jpg"),
      },
      {
        title: "Pest Management Solutions",
        description:
          "Our integrated pest management programmes combine preventive measures, regular monitoring and targeted interventions to maintain hygienic residential environments without compromising the aesthetics of the premises.",
        image: siteImage("solutions/residential/pest-control.jpg"),
      },
      {
        title: "Mosquito Control",
        description:
          "Our mosquito management solutions focus on identifying breeding areas, preventive treatments and regular monitoring. Through systematic interventions, we help minimise mosquito-related concerns and support healthier community environments.",
        image: siteImage("solutions/residential/mosquito-control.jpg"),
      },
      {
        title: "Clubhouse Management",
        description:
          "We support the efficient management of clubhouse facilities, including gymnasiums, swimming pools, sports amenities, cafés and concierge services. Our coordinated approach helps maintain welcoming and well-managed recreational spaces for residents.",
        image: siteImage("solutions/residential/clubhouse-management.jpg"),
      },
      {
        title: "Cleaning Solutions",
        description:
          "Our specialised cleaning solutions incorporate mechanised cleaning, smart surface disinfection, floor care and UV-based airborne infection control where appropriate. These solutions support consistent hygiene standards across common areas and shared residential spaces.",
        image: siteImage("solutions/residential/cleaning-solutions.jpg"),
      },
    ],
    expertise: {
      title: "What we bring to every community.?",
      items: [
        {
          title: "Residential Community Support Services",
          description:
            "Our customised community support solutions help simplify everyday residential operations and enhance the overall living experience.",
          list: [
            "Clubhouse and recreational facility management",
            "Concierge services",
            "Resident helpdesk support",
            "Common area management",
            "Service request coordination",
            "Skilled workforce deployment",
            "Facility inspections and reporting",
          ],
        },
        {
          title: "Mechanical & Electrical (M&E) Solutions",
          description:
            "Our engineering and maintenance expertise supports the safety, performance and reliability of essential residential infrastructure.",
          list: [
            "DG and electrical systems",
            "HT and LT electrical panels",
            "HVAC systems",
            "Sewage Treatment Plants (STP)",
            "Water Treatment Plants (WTP)",
            "Fire and safety systems",
            "AMC management",
            "Preventive maintenance",
            "Energy audits",
            "Power quality analysis",
          ],
        },
        {
          title: "Integrated Facility Management Services",
          description:
            "Our integrated approach brings essential residential facility services together under one accountable management framework, supporting consistent service quality and operational efficiency.",
          list: [
            "Common area cleaning and sanitisation",
            "Mechanised floor and road cleaning",
            "Stormwater drain cleaning",
            "Civil, electrical, plumbing and carpentry maintenance",
            "Waste management",
            "Gardening and landscaping",
            "Pest and mosquito management",
            "Digital facility monitoring and reporting",
          ],
        },
      ],
    },
    caseStudy: defaultCaseStudy,
    clients: {
      title: "Trusted by residential communities across India",
      description:
        "Partnering with residential developments and townships to create cleaner, safer and efficiently managed living environments.",
    },
    clientsLogo: dtssImage("img/our-clients/residential_logo_slide.jpg"),
    closing: {
      eyebrow: "Residential spaces",
      title: "Well-managed spaces. Better living experiences.",
      description:
        "With specialised expertise, trained professionals and technology-enabled solutions, DTSS helps residential communities maintain environments that residents are proud to call home. Enhancing communities. Enriching lives. Delivering CARE.",
      primaryCta: partnerCta,
    },
  },
  {
    slug: "education-facility-management",
    name: "Education",
    description:
      "Creating safer, healthier and well-managed learning environments through customised Integrated Facility Management solutions.",
    cardTitle: "Campuses that feel like a home away from home.",
    cardDescription:
      "We take ownership of your non-core activities so that parents, students and staff experience a clean, hygienic, infection-free campus.",
    cardImage: siteImage("industries/educational.jpg"),
    banner: siteImage("industries/educational.jpg"),
    video: corporateVideo,
    title: "How Does CARE Support Healthier Learning Environments?",
    subcopy:
      "Integrated Facility Management solutions designed to enhance campus hygiene, strengthen infrastructure reliability and support student well-being.",
    heroCta: auditCta,
    // TODO: education-specific statistics to be provided and verified by DTSS
    stats: [
      { value: "20", label: "Clients" },
      { value: "1,000", label: "Service professionals" },
      { value: "7 mn", label: "Sq. ft. serviced" },
      { value: "22", label: "Strategic business units" },
    ],
    overview: {
      title: "What Does It Take to Create a Healthy Learning Environment?",
      paragraphs: [
        "An educational institution is more than a place of learning. It is an environment where students grow, educators inspire and communities build their future. Maintaining a safe, hygienic and comfortable campus is essential to supporting this experience.",
        "At DTSS, we deliver technology-enabled Integrated Facility Management (IFM) solutions tailored to the diverse requirements of educational institutions.",
        "From classroom hygiene and campus maintenance to sports facility management and non-academic support services, our trained professionals and structured processes help institutions maintain consistently high operational standards.",
        "Through our CARE framework, we take responsibility for essential facility operations, allowing educational institutions to focus on their core purpose: education and student development.",
      ],
      listTitle: "Our solutions impact the following areas",
      list: [
        "Student and staff well-being",
        "Campus hygiene and safety",
        "Learning environment and experience",
        "Infrastructure and asset reliability",
        "Sustainable resource utilisation",
        "Operational cost efficiency",
      ],
    },
    care: {
      title: "DTSS CARE for Education.",
      items: [
        {
          letter: "C",
          title: "Compliance",
          subtitle: "Creating safe and responsible learning environments",
          description:
            "We support applicable statutory requirements, campus hygiene standards, fire and electrical safety, pest management protocols and workplace safety through structured procedures and regular assessments.",
        },
        {
          letter: "A",
          title: "Assurance",
          subtitle: "Building confidence among institutions and parents",
          description:
            "Defined service standards, structured supervision, digital monitoring and transparent reporting help maintain consistent service quality and accountability across campus operations.",
        },
        {
          letter: "R",
          title: "Reliability",
          subtitle: "Keeping campuses ready for learning",
          description:
            "Preventive maintenance, skilled technical teams and responsive support services help maintain the reliability of classrooms, essential utilities, recreational facilities and shared campus infrastructure.",
        },
        {
          letter: "E",
          title: "Efficiency",
          subtitle: "Optimising resources for better educational outcomes",
          description:
            "Integrated services, mechanised cleaning, energy management and efficient workforce deployment help institutions manage operational costs and utilise resources more effectively.",
        },
      ],
    },
    advantage: {
      title: "The DTSS advantage",
      items: [
        "Single-point accountability for campus facility operations",
        "Technology-enabled monitoring and reporting",
        "Specialised campus hygiene solutions",
        "Enhanced student and staff experience",
        "Proactive infrastructure and asset maintenance",
        "Professionally trained non-academic support teams",
        "Efficient resource and energy management",
        "Customised IFM solutions for educational institutions",
      ],
    },
    solutions: [
      {
        title: "Airborne Infection Prevention & Control",
        description:
          "Our airborne infection prevention solutions incorporate Upper-Air Germicidal Ultraviolet (GUV) technology, where appropriate, to help reduce the risk of airborne pathogen transmission and support healthier indoor learning environments.",
        image: siteImage("solutions/education/airborne-infection-prevention.jpg"),
      },
      {
        title: "Support Services",
        description:
          "We manage essential non-academic operations, including horticulture, landscaping, sports facility upkeep, payroll administration and workforce management. Our integrated approach helps institutions simplify operations while focusing on academic excellence.",
        image: siteImage("solutions/education/support-service.jpg"),
      },
      {
        title: "Pest Management",
        description:
          "Our specialised pest management programmes are designed around the sensitive requirements of educational environments. Through preventive measures, controlled treatments and regular monitoring, we help maintain campus hygiene while prioritising student and staff safety.",
        image: siteImage("solutions/education/pest-control.jpg"),
      },
      {
        title: "Building Maintenance",
        description:
          "Our Computerised Maintenance Management System (CMMS) supports systematic maintenance planning, asset tracking and service documentation. Experienced professionals help maintain building infrastructure and improve operational efficiency.",
        image: siteImage("solutions/education/building-maintenance.jpg"),
      },
      {
        title: "Smart Surface Disinfection Programme",
        description:
          "Our structured cleaning and washroom management programmes focus on frequently touched surfaces, shared spaces and scheduled deep cleaning. These solutions help maintain consistent hygiene standards across educational facilities.",
        image: siteImage("solutions/education/smart-surface-disinfection.jpg"),
      },
      {
        title: "Engineering Services",
        description:
          "Our planned maintenance and engineering solutions support the performance and longevity of essential campus infrastructure. Regular inspections and preventive maintenance help minimise unexpected breakdowns and disruptions to academic activities.",
        image: siteImage("solutions/education/engineering.jpg"),
      },
      {
        title: "Advanced Antimicrobial Treatment",
        description:
          "Our specialised antimicrobial surface treatment programmes complement routine cleaning and disinfection practices, supporting enhanced surface hygiene across classrooms, common areas and frequently used facilities.",
        image: siteImage("solutions/education/advanced-anti-microbial.jpg"),
      },
    ],
    expertise: {
      title: "What we bring to every campus.",
      items: [
        {
          title: "Campus Support Services",
          description:
            "Our customised campus support solutions help educational institutions manage non-academic activities efficiently while maintaining a comfortable and organised campus environment.",
          list: [
            "Non-academic workforce management",
            "Sports facility maintenance",
            "Payroll management",
            "Campus housekeeping",
            "Common area management",
            "Horticulture and landscaping",
            "Facility inspections and reporting",
          ],
        },
        {
          title: "Mechanical & Electrical (M&E) Solutions",
          description:
            "Our technical expertise supports the safety, reliability and performance of essential campus infrastructure.",
          list: [
            "HVAC systems",
            "DG and electrical systems",
            "HT and LT electrical panels",
            "Sewage Treatment Plants (STP)",
            "Water Treatment Plants (WTP)",
            "AMC management",
            "Preventive maintenance",
            "Energy audits",
            "Power quality analysis",
            "Earthing and vibration analysis",
          ],
        },
        {
          title: "Integrated Facility Management Services",
          description:
            "Our integrated service delivery model brings essential campus operations together under a single accountable management framework, supporting consistency and operational efficiency.",
          list: [
            "Classroom and common area cleaning",
            "Mechanised cleaning and sanitisation",
            "Washroom hygiene management",
            "Mechanised road and drainage cleaning",
            "Civil, electrical, plumbing and carpentry maintenance",
            "Waste management",
            "Gardening and landscaping",
            "Pest management",
            "Digital facility monitoring and reporting",
          ],
        },
      ],
    },
    caseStudy: {
      title: "A wholesome, safe, hygienic and clean campus environment.",
      description:
        "We support a number of educational institutes across India in providing a superior campus experience. Here is how we partnered with one to deliver a wholesome, safe, hygienic and clean campus environment.",
      image: dtssImage("img/education case-study.jpg"),
    },
    clients: {
      title: "Trusted by educational institutions across India",
      description:
        "Partnering with educational institutions to create safer, healthier and efficiently managed campuses that support meaningful learning experiences.",
    },
    clientsLogo: dtssImage("img/our-clients/edu_logo_slide.jpg"),
    closing: {
      eyebrow: "Education",
      title: "Better environments. Brighter futures.",
      description:
        "With specialised expertise, trained professionals and technology-enabled facility management solutions, DTSS creates well-managed campus environments where students can learn, educators can inspire and institutions can grow. Supporting education. Nurturing futures. Delivering CARE.",
      primaryCta: partnerCta,
    },
  },
];

export const getIndustry = (slug) => industries.find((industry) => industry.slug === slug);

export const industriesIndex = {
  eyebrow: "Industries we serve",
  title: "How Does DTSS Prepare Its Teams for Your Industry?",
  description:
    "Sector specialists, sector SOPs, sector training. Your site is run by people who know your floor, your audits and your risks.",
};
