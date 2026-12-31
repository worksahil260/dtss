import frontend_paths from "@/config/frontend-route-paths";
import dtssImage from "@/utils/dtss-image";
import siteImage from "@/utils/site-image";

// helper for the compliance document library: files live under dtss.in/img/compliance
const complianceFile = (path) => dtssImage(`img/compliance/${path}`);

const contactCta = (label) => ({
  label,
  href: `${frontend_paths.CONTACT}#form`,
});

// each ifm page carries:
//   description — the short IFM 2.0 summary used on cards and in the nav
//   title / subcopy — the page banner headline and sub-headline
//   blocks — an ordered list of content blocks rendered by <BlockRenderer />
//   closing — the closing cta band at the foot of the page
export const ifmPages = [
  {
    slug: "esg",
    name: "ESG",
    eyebrow: "IFM 2.0",
    description:
      "Integrating environmental responsibility, social development and ethical governance into everyday business operations.",
    title: "How Does DTSS Integrate ESG into Facility Management?",
    subcopy:
      "Embedding responsible practices across facility operations to create lasting environmental, social and economic value.",
    banner: siteImage("ifm-2-0/esg.jpg"),
    blocks: [
      {
        type: "overview",
        eyebrow: "Our commitment to environmental, social and governance (ESG)",
        title: "Responsible operations. Sustainable progress.",
        paragraphs: [
          "At DTSS, we believe that business excellence and sustainability go hand in hand. Environmental, Social and Governance (ESG) principles form an important part of our approach to responsible business growth and long-term value creation.",
          "Through sustainable facility management practices, workforce development and ethical governance, we strive to create a positive impact on our customers, employees, suppliers and communities.",
          "Our CARE framework strengthens this commitment by integrating compliance, assurance, reliability and efficiency into everyday operations.",
        ],
      },
      {
        type: "intro",
        eyebrow: "Our ESG journey",
        title: "Turning sustainability commitments into meaningful actions.",
        paragraphs: [
          "DTSS began its structured ESG journey in September 2023, with the objective of embedding sustainability across its business operations.",
          "Through employee and supply chain stakeholder training, we strengthened our capabilities in data collection, policy development, documentation and performance monitoring.",
          "By identifying key sustainability priorities and establishing measurable Key Performance Indicators (KPIs), we continue to develop a structured approach to responsible business practices.",
          "Our ESG reporting reflects our commitment to transparency, continuous improvement and meaningful stakeholder engagement.",
        ],
        image: dtssImage("img/dtss-magazine-2024-25.jpg"),
        imageAlt: "DTSS ESG report cover",
      },
      {
        type: "pillars",
        eyebrow: "Our ESG focus areas",
        title: "Where our ESG commitments take shape.",
        items: [
          {
            title: "Environmental",
            subtitle: "Managing resources responsibly",
            list: [
              "Energy efficiency and optimisation",
              "Water conservation",
              "Responsible waste management",
              "Sustainable procurement",
              "Reduction of environmental impact",
            ],
          },
          {
            title: "Social",
            subtitle: "Empowering people and communities",
            list: [
              "Employee health, safety and well-being",
              "Diversity and inclusion",
              "Skill development and career progression",
              "Employee welfare",
              "Community development",
            ],
          },
          {
            title: "Governance",
            subtitle: "Strengthening trust through accountability",
            list: [
              "Ethical business practices",
              "Statutory and regulatory compliance",
              "Transparent reporting",
              "Risk management",
              "Responsible supply chain practices",
            ],
          },
        ],
      },
      {
        type: "care",
        eyebrow: "DTSS CARE",
        title: "ESG through DTSS CARE.",
        items: [
          {
            letter: "C",
            title: "Compliance",
            description:
              "Supporting environmental regulations, responsible employment practices and ethical governance.",
          },
          {
            letter: "A",
            title: "Assurance",
            description:
              "Strengthening transparency through ESG reporting, performance indicators and structured assessments.",
          },
          {
            letter: "R",
            title: "Reliability",
            description:
              "Building long-term resilience through responsible operations, workforce development and sustainable partnerships.",
          },
          {
            letter: "E",
            title: "Efficiency",
            description:
              "Optimising energy, water and material consumption to support sustainable facility performance.",
          },
        ],
      },
      {
        type: "download",
        eyebrow: "Download our ESG report",
        title: "Our commitment. Our progress. Our impact.",
        description:
          "Explore our ESG initiatives, sustainability priorities and progress towards responsible business operations.",
        ctaLabel: "Download ESG report",
        // Must be one of the keys in AVAILABLE_REPORTS on the API
        // (backend/src/services/report-download-service.js) — anything else is
        // rejected with "Unknown report requested".
        //
        // The API records one report per lead, but this form gates both files
        // below and the visitor only chooses after submitting. The lead is
        // therefore attributed to the current report, which is the one the CTA
        // names; a visitor who then takes the FY 2023-24 file instead is
        // recorded against FY 2024-25.
        reportKey: "esg-report-fy-2024-25",
        files: [
          {
            label: "ESG Report FY 2024-25",
            href: dtssImage("data/ESG_Report_FY_2024-25.zip"),
          },
          {
            label: "ESG Report FY 2023-24",
            href: dtssImage("data/ESG_Report_FY_2023-24.zip"),
          },
        ],
      },
    ],
    closing: {
      eyebrow: "ESG",
      title: "Responsible today. Resilient tomorrow.",
      description:
        "Building sustainable environments and stronger partnerships through CARE.",
      primaryCta: contactCta("Connect with DTSS"),
    },
  },
  {
    slug: "digitisation",
    name: "Digitisation",
    eyebrow: "IFM 2.0",
    description:
      "Enabling smarter, transparent and accountable facility operations through integrated digital solutions.",
    title: "How Does DTSS Bring Transparency to Everyday Facility Operations?",
    subcopy:
      "Technology-enabled facility management solutions that enhance operational transparency, service accountability and efficiency.",
    banner: siteImage("ifm-2-0/digitisation.jpg"),
    blocks: [
      {
        type: "overview",
        eyebrow: "Overview",
        title: "Transforming facility management through digital innovation.",
        paragraphs: [
          "Modern facility management requires more than efficient service delivery. It requires visibility, accurate information and the ability to make timely decisions.",
          "At DTSS, we integrate digital applications across our operations to streamline processes, strengthen service monitoring and improve communication between customers and operational teams.",
          "Through technology-enabled workflows and our CARE framework, we help businesses move towards more transparent, measurable and efficiently managed facility operations.",
        ],
      },
      {
        type: "features",
        eyebrow: "DTSS digital solutions",
        title: "The applications that run our operations.",
        image: siteImage("resources/digi_banner_02.jpeg"),
        imageAlt: "DTSS digital applications in use on site",
        items: [
          {
            title: "E-Checklist",
            description:
              "Our digital checklist solution replaces paper-based processes with QR-enabled service tracking. Customers gain visibility into task completion and performance against defined service standards.",
          },
          {
            title: "E-Invoice",
            description:
              "Our digital invoicing system simplifies invoice submission, supporting documentation and approval processes, improving accuracy and reducing administrative effort.",
          },
          {
            title: "E-Material",
            description:
              "Our digital material management application streamlines material requisitions, stock monitoring and consumption tracking, enabling better control over facility supplies.",
          },
          {
            title: "E-Onboarding",
            description:
              "Our technology-enabled onboarding process supports employee verification, documentation and administrative formalities, including bank account, PF and ESIC requirements, where applicable.",
          },
          {
            title: "E-Attendance",
            description:
              "Our digital attendance management solution provides visibility into workforce attendance, shift deployment and verification, strengthening transparency and operational accountability.",
          },
        ],
      },
      {
        type: "features",
        eyebrow: "Customer-facing digital solutions",
        title: "Built around the customer experience.",
        image: siteImage("resources/digi_banner_01.jpeg"),
        imageAlt: "DTSS customer-facing digital applications",
        items: [
          {
            title: "CSAT",
            description:
              "Our Customer Satisfaction application captures valuable customer feedback, helping us identify improvement opportunities and enhance service experiences.",
          },
          {
            title: "OYC (Own Your Customer)",
            description:
              "Our customer engagement platform helps us understand customer expectations, strengthen relationships and align service delivery with evolving business requirements.",
          },
          {
            title: "Carpet Maintenance",
            description:
              "Digital tracking of carpet maintenance activities supports systematic cleaning schedules, service monitoring and consistent maintenance standards.",
          },
          {
            title: "DTSS MITRA",
            description:
              "The DTSS Mitra application empowers on-site employees by providing access to essential employment documents, employee-related information and grievance support.",
          },
          {
            title: "Asset Tracking",
            description:
              "Our digital asset tracking solutions improve visibility into facility assets, supporting effective monitoring, maintenance planning and operational decision-making.",
          },
          {
            title: "Workflow",
            description:
              "Technology-enabled workflows simplify administrative and operational processes, helping reduce manual intervention and improve coordination.",
          },
          {
            title: "NEFT",
            description:
              "Electronic fund transfer processes support efficient, organised and transparent financial transactions.",
          },
        ],
      },
      {
        type: "care",
        eyebrow: "DTSS CARE",
        title: "Digitisation through DTSS CARE.",
        items: [
          {
            letter: "C",
            title: "Compliance",
            description:
              "Digital records and structured documentation support compliance monitoring and audit preparedness.",
          },
          {
            letter: "A",
            title: "Assurance",
            description:
              "Real-time dashboards, service tracking and performance reports strengthen visibility and accountability.",
          },
          {
            letter: "R",
            title: "Reliability",
            description:
              "Standardised digital workflows support consistent service delivery and timely operational responses.",
          },
          {
            letter: "E",
            title: "Efficiency",
            description:
              "Automation and paperless processes reduce manual effort, improve productivity and optimise administrative operations.",
          },
        ],
      },
    ],
    closing: {
      eyebrow: "Digitisation",
      title: "Connected systems. Informed decisions. Better performance.",
      description: "Transforming facility management through digital CARE.",
      primaryCta: contactCta("Connect with DTSS"),
    },
  },
  {
    slug: "automation",
    name: "Automation",
    eyebrow: "IFM 2.0",
    description:
      "Enhancing cleaning productivity, service consistency and resource efficiency through advanced mechanisation and automation.",
    title: "How Does DTSS Combine Intelligent Technology with CARE?",
    subcopy:
      "Advanced automation and mechanised cleaning solutions designed to improve productivity, maintain service standards and optimise facility operations.",
    banner: siteImage("ifm-2-0/automation.jpg"),
    blocks: [
      {
        type: "overview",
        eyebrow: "Overview",
        title: "Redefining facility performance through automation.",
        paragraphs: [
          "As facility requirements evolve, traditional cleaning methods need to be complemented by technology that delivers greater precision, consistency and efficiency.",
          "At DTSS, we integrate robotic cleaning and advanced mechanised equipment into our facility management solutions.",
          "By combining skilled professionals with intelligent equipment and structured operating procedures, our CARE framework helps businesses enhance cleaning performance and optimise operational resources.",
        ],
      },
      {
        type: "feature-rows",
        eyebrow: "Our equipment",
        title: "Mechanisation that lowers cost and variance.",
        items: [
          {
            title: "Robotic cleaning",
            description:
              "Intelligent cleaning for modern facilities. Our robotic cleaning solutions support systematic and consistent cleaning through programmed operations and defined cleaning parameters. These solutions help improve productivity, reduce manual intervention and provide greater visibility into cleaning performance.",
            image: dtssImage("img/our-solutions/robot2.jpg"),
            // VIDEO PAUSED — restore with:
            //   video: "https://www.youtube.com/watch?v=LVZsv_nvVmk",
            video: null,
            videoLabel: "Watch India's first robotic housekeeping service",
            listTitle: "Why is it important?",
            list: [
              "Reduced cleaning time",
              "Improved cost efficiency",
              "Reduced risk of cross-contamination",
              "Timely reporting to support audits",
              "Controlled chemical dilution and usage",
            ],
          },
          {
            title: "Walk-behind scrubber",
            description:
              "Precision cleaning with greater operational control. Walk-behind scrubbers combine manoeuvrability, effective floor cleaning and user-friendly controls, making them suitable for a variety of facility environments.",
            image: dtssImage("img/our-solutions/walkbehind.jpg"),
            listTitle: "Why is it important?",
            list: [
              "Easy steering and manoeuvrability",
              "Self-propelled operation",
              "Effective dirty-water recovery, including around corners",
              "Convenient brush replacement",
              "Clearly visible control panel",
              "Improved visibility of the cleaning area",
              "Effective cleaning of aisles and corners",
              "Tool-free squeegee lip replacement",
              "Durable equipment construction",
              "Easy servicing and maintenance",
              "Corrosion-resistant rotomoulded tanks",
              "Convenient access to equipment components",
            ],
          },
          {
            title: "Ride-on scrubber",
            description:
              "High-performance cleaning for large facilities. Battery-operated ride-on scrubber dryers support efficient cleaning across large floor areas, helping improve coverage and reduce operator fatigue.",
            image: dtssImage("img/our-solutions/rideon.jpg"),
            listTitle: "Key features",
            list: [
              "Battery-operated scrubber dryer",
              "High-traction battery options",
              "Operating time of up to five hours, depending on battery configuration and usage",
              "User-friendly soft-touch control panel",
              "Convenient storage for operational accessories",
              "Large tanks for extended cleaning operations",
              "Tool-free brush and squeegee replacement",
              "Breakaway squeegee mechanism",
              "Integrated fault diagnosis system",
              "Reverse alarm",
              "Headlamp for improved visibility",
              "Large anti-skid wheels",
            ],
          },
        ],
      },
      {
        type: "care",
        eyebrow: "DTSS CARE",
        title: "Automation through DTSS CARE.",
        items: [
          {
            letter: "C",
            title: "Compliance",
            description:
              "Defined operating procedures, safe equipment handling and controlled cleaning practices support workplace and hygiene standards.",
          },
          {
            letter: "A",
            title: "Assurance",
            description:
              "Technology-enabled monitoring and structured cleaning programmes improve service visibility and consistency.",
          },
          {
            letter: "R",
            title: "Reliability",
            description:
              "Advanced equipment, trained operators and planned maintenance support dependable cleaning performance.",
          },
          {
            letter: "E",
            title: "Efficiency",
            description:
              "Automation and mechanisation help optimise cleaning time, workforce productivity and resource consumption.",
          },
        ],
      },
    ],
    closing: {
      eyebrow: "Automation",
      title: "Greater precision. Smarter cleaning. Better outcomes.",
      description: "Driving facility innovation through CARE.",
      primaryCta: contactCta("Connect with DTSS"),
    },
  },
  {
    slug: "contract-models",
    name: "Contract Models",
    eyebrow: "IFM 2.0",
    description:
      "Flexible facility management contract models aligned with business requirements, service expectations and operational outcomes.",
    title: "What Makes Our Contract Models Flexible and Accountable?",
    subcopy:
      "Customised contract models designed to deliver service accountability, operational flexibility and measurable value through CARE.",
    banner: siteImage("ifm-2-0/contract-models.jpg"),
    blocks: [
      {
        type: "overview",
        eyebrow: "Overview",
        title: "The right contract model for every business.",
        paragraphs: [
          "Every organisation has unique facility management requirements, operational priorities and commercial expectations. At DTSS, we understand that a single contract model may not address the diverse needs of every business.",
          "Our flexible engagement models allow customers to select a service delivery approach aligned with their operational requirements, performance expectations and business objectives.",
          "Through our CARE framework, we focus on creating transparent, accountable and mutually beneficial partnerships.",
        ],
      },
      {
        type: "models",
        eyebrow: "Contract models",
        title: "Three ways to contract. One team, one platform.",
        items: [
          {
            title: "Manpower based",
            description:
              "Our manpower-based model focuses on the deployment of trained professionals according to defined operational and staffing requirements. This model is suitable for businesses that require dedicated personnel and greater control over workforce deployment.",
            points: [
              "Defined manpower deployment",
              "Flexible staffing arrangements",
              "Workforce visibility",
              "Transparent commercial structure",
            ],
          },
          {
            title: "Service based (SLA)",
            description:
              "Our service-based model focuses on delivering defined services against mutually agreed Service Level Agreements (SLAs). Service performance is monitored against established standards, supporting consistency and operational accountability.",
            points: [
              "Clearly defined service scope",
              "Measurable service standards",
              "Structured performance monitoring",
              "Greater service accountability",
            ],
          },
          {
            title: "Outcome based",
            description:
              "Our outcome-based model focuses on achieving mutually agreed operational results rather than solely on manpower deployment. This approach allows DTSS to optimise resources, technology and processes to deliver defined business outcomes.",
            points: [
              "Performance-driven service delivery",
              "Measurable operational outcomes",
              "Resource optimisation",
              "Greater flexibility in service execution",
            ],
          },
        ],
      },
      {
        type: "care",
        eyebrow: "DTSS CARE",
        title: "Contract models through DTSS CARE.",
        items: [
          {
            letter: "C",
            title: "Compliance",
            description:
              "Defined contractual responsibilities and documented processes support applicable compliance requirements.",
          },
          {
            letter: "A",
            title: "Assurance",
            description:
              "Clearly established SLAs, KPIs and performance reporting strengthen service accountability.",
          },
          {
            letter: "R",
            title: "Reliability",
            description:
              "Structured resource planning and operational management support consistent service delivery.",
          },
          {
            letter: "E",
            title: "Efficiency",
            description:
              "Flexible contract models help align service costs, resources and performance with business requirements.",
          },
        ],
      },
    ],
    closing: {
      eyebrow: "Contract models",
      title: "Flexible partnerships. Measurable performance.",
      description:
        "The right contract. The right solution. Delivered with CARE.",
      primaryCta: contactCta("Discuss your facility requirements"),
    },
  },
  {
    slug: "cost-optimisation",
    name: "Cost Optimisation",
    eyebrow: "IFM 2.0",
    description:
      "Delivering greater operational value through efficient resource management and performance-driven commercial models.",
    title: "How Does DTSS Improve Efficiency While Controlling Costs?",
    subcopy:
      "Integrated facility management solutions that balance service excellence, operational efficiency and long-term cost optimisation.",
    banner: siteImage("ifm-2-0/cost-optimisation.jpg"),
    blocks: [
      {
        type: "overview",
        eyebrow: "Overview",
        title: "Creating greater value beyond cost savings.",
        paragraphs: [
          "Effective cost optimisation is not simply about reducing expenditure. It is about improving the way resources, infrastructure and services are managed.",
          "At DTSS, we combine integrated service delivery, technology, workforce optimisation and flexible commercial models to help businesses manage operational costs effectively.",
          "Through our CARE framework, we focus on delivering sustainable value while maintaining service quality, compliance and operational reliability.",
        ],
      },
      {
        type: "models",
        eyebrow: "Our commercial models",
        title: "Three commercial models. You choose how risk is shared.",
        items: [
          {
            title: "Cost plus model",
            icon: dtssImage("img/cost-plus-model.png"),
            description:
              "A commercial arrangement that provides visibility into agreed facility management costs and resource requirements.",
            points: [
              "Attendance-linked manpower billing, where applicable",
              "Agreed scope covering manpower, machinery and materials",
              "All-inclusive pricing options based on contractual terms",
            ],
          },
          {
            title: "Outcome based model",
            icon: dtssImage("img/outcome-based-model.png"),
            description:
              "A performance-driven commercial model where pricing is aligned with mutually agreed service standards and operational outcomes.",
            points: [
              "Agreed pricing linked to KPIs and SLAs",
              "Focus on service outcomes rather than manpower strength",
              "Performance-linked billing as defined in the contract",
            ],
          },
          {
            title: "Glide path savings model",
            icon: dtssImage("img/glide-path-savings-model.png"),
            description:
              "A structured cost optimisation model focused on delivering progressive efficiency improvements against a mutually agreed cost baseline.",
            points: [
              "Pricing aligned with an agreed initial cost baseline",
              "Year-on-year efficiency improvement targets",
              "Shared savings between the customer and DTSS, as contractually agreed",
            ],
          },
        ],
      },
      {
        type: "intro",
        eyebrow: "Contract management",
        title:
          "Simplifying contract management for greater operational control.",
        paragraphs: [
          "Our integrated approach brings service delivery, resource planning, vendor coordination and performance monitoring together under a structured management framework.",
          "This enables organisations to improve operational visibility, simplify contract administration and strengthen accountability.",
        ],
        image: dtssImage("img/enterprise-infographic.png"),
        imageAlt: "DTSS integrated contract management framework",
      },
      {
        type: "intro",
        reverse: true,
        eyebrow: "DTSS as a single vendor for all IFM services",
        title: "One partner. Multiple services. Greater efficiency.",
        paragraphs: [
          "Managing multiple vendors, contracts and service requirements across different locations can lead to operational complexity, inconsistent standards and increased administrative effort.",
          "DTSS simplifies facility management by consolidating essential services under one integrated service delivery model.",
        ],
        image: dtssImage("img/our-solutions/single-vendor-fm-services.png"),
        imageAlt: "DTSS as a single vendor for all IFM services",
      },
      {
        type: "list",
        eyebrow: "Single vendor",
        title: "Our solutions include.",
        items: [
          {
            title: "Consolidation of services",
            description:
              "Bringing multiple facility services together to improve coordination, consistency and accountability.",
          },
          {
            title: "Direct management of all AMCs of AC / lifts / DGs",
            description:
              "Coordinating maintenance contracts for essential infrastructure to support timely servicing and operational reliability.",
          },
          {
            title: "Reduced client-side IFM team staffing",
            description:
              "Optimising internal management requirements through integrated service coordination and single-point accountability.",
          },
          {
            title: "Technology intervention",
            description:
              "Leveraging digital applications, automation and operational insights to improve performance and reduce inefficiencies.",
          },
          {
            title: "Uniform pricing for all supplies across locations",
            description:
              "Supporting standardised procurement and consistent pricing arrangements across multiple facilities, as agreed.",
          },
          {
            title: "Single invoicing",
            description:
              "Simplifying financial administration through consolidated invoicing and structured supporting documentation.",
          },
        ],
      },
      {
        type: "care",
        eyebrow: "DTSS CARE",
        title: "Cost optimisation through DTSS CARE.",
        items: [
          {
            letter: "C",
            title: "Compliance",
            description:
              "Structured commercial agreements and documented processes support responsible and transparent operations.",
          },
          {
            letter: "A",
            title: "Assurance",
            description:
              "Performance monitoring, cost visibility and transparent reporting help customers evaluate the value delivered.",
          },
          {
            letter: "R",
            title: "Reliability",
            description:
              "Integrated service management and planned maintenance support operational continuity and asset performance.",
          },
          {
            letter: "E",
            title: "Efficiency",
            description:
              "Optimised workforce deployment, technology intervention and consolidated services help reduce operational complexity and manage costs.",
          },
        ],
      },
    ],
    closing: {
      eyebrow: "Cost optimisation",
      title: "Less complexity. Greater value. Stronger performance.",
      description: "Delivering sustainable efficiency through CARE.",
      primaryCta: contactCta("Explore cost optimisation opportunities"),
    },
  },
  {
    slug: "compliance",
    name: "Compliance",
    eyebrow: "IFM 2.0",
    description:
      "Strengthening trust through transparent governance, statutory adherence and responsible business practices.",
    title: "Compliance at the core. Trust in every operation.",
    subcopy:
      "Our commitment to ethical governance, regulatory accountability and responsible facility management.",
    banner: siteImage("ifm-2-0/compliance.jpg"),
    blocks: [
      {
        type: "overview",
        eyebrow: "Overview",
        title: "Responsible business begins with compliance.",
        paragraphs: [
          "At DTSS, compliance is fundamental to the way we conduct our business and deliver our services. We recognise the importance of maintaining ethical standards, adhering to applicable statutory requirements and promoting transparency across our operations.",
          "As the first pillar of our CARE framework, Compliance reflects our commitment to responsible service delivery, employee welfare and organisational accountability.",
          "Through structured procedures, documentation and governance practices, we strive to protect the interests of our customers, employees, stakeholders and communities.",
        ],
      },
      {
        type: "documents",
        eyebrow: "Corporate social responsibility",
        title: "Creating meaningful value beyond business.",
        description:
          "Our Corporate Social Responsibility initiatives reflect our commitment to contributing towards community development, social well-being and environmental responsibility. Through structured CSR programmes and responsible partnerships, we aim to create a meaningful and lasting impact. CSR committee: Mr. Shamsher Puri, Whole-time Director · Mr. Uday Singh, Director.",
        groups: [
          {
            title: "CSR policy",
            files: [
              {
                label: "Policy on Corporate Social Responsibility",
                href: complianceFile(
                  "csr/Policy on Corporate Social Responsibility.pdf",
                ),
              },
            ],
          },
          {
            title: "FY 2025-26",
            files: [
              {
                label: "Approved CSR Projects FY 26",
                href: complianceFile("csr/Approved CSR Projects-FY 26.pdf"),
              },
              {
                label: "CSR Expenses FY 26",
                href: complianceFile("csr/CSR Expesnes FY 26.pdf"),
              },
            ],
          },
          {
            title: "FY 2024-25",
            files: [
              {
                label: "Details of CSR expenses FY 25",
                href: complianceFile("csr/Details of CSR expenses FY25.pdf"),
              },
              {
                label: "CSR Projects approved by the Board FY 25",
                href: complianceFile(
                  "csr/CSR Projects approved by the Board FY25.pdf",
                ),
              },
              {
                label: "Approved CSR Projects FY 25",
                href: complianceFile("csr/Approved CSR Projects-FY 25.pdf"),
              },
              {
                label: "CSR Expenses FY 25",
                href: complianceFile("csr/CSR Expesnes FY 25.pdf"),
              },
            ],
          },
          {
            title: "FY 2023-24",
            files: [
              {
                label: "Approved CSR Projects FY 24",
                href: complianceFile("csr/Approved CSR Projects-FY 24.pdf"),
              },
              {
                label: "CSR Expenses FY 24",
                href: complianceFile("csr/CSR Expesnes FY 24.pdf"),
              },
            ],
          },
          {
            title: "FY 2022-23",
            files: [
              {
                label: "Approved CSR Projects FY 23",
                href: complianceFile("csr/Approved CSR Projects-FY 23.pdf"),
              },
              {
                label: "CSR Expenses FY 23",
                href: complianceFile("csr/CSR Expesnes FY 23.pdf"),
              },
            ],
          },
          {
            title: "FY 2021-22",
            files: [
              {
                label: "Approved CSR Projects FY 22",
                href: complianceFile("csr/Approved CSR Projects-FY 22.pdf"),
              },
              {
                label: "CSR Expenses FY 22",
                href: complianceFile("csr/CSR Expesnes FY 22.pdf"),
              },
            ],
          },
          {
            title: "FY 2020-21",
            files: [
              {
                label: "Approved CSR Projects FY 21",
                href: complianceFile("csr/Approved CSR Projects-FY 21.pdf"),
              },
              {
                label: "CSR Expenses FY 21",
                href: complianceFile("csr/CSR Expesnes FY 21.pdf"),
              },
            ],
          },
        ],
      },
      {
        type: "documents",
        eyebrow: "Indraprastha Medical Corporation, Delhi",
        title: "Transparency in statutory compliance.",
        description:
          "Relevant statutory documents and workforce-related compliance records are maintained to support transparency and accountability in service delivery.",
        groups: [
          {
            title: "February 2024",
            files: [
              {
                label: "ESIC Challan",
                href: complianceFile("Indraprastha/feb/ESIC Challan.pdf"),
              },
              {
                label: "PF TRRN",
                href: complianceFile("Indraprastha/feb/PF TRRN.pdf"),
              },
              {
                label: "ESIC ECR",
                href: complianceFile("Indraprastha/feb/ESIC ECR.pdf"),
              },
              {
                label: "PF ECR",
                href: complianceFile("Indraprastha/feb/PF ECR.pdf"),
              },
            ],
          },
          {
            title: "January 2024",
            files: [
              {
                label: "ESIC Challan",
                href: complianceFile("Indraprastha/jan/ESIC Challan.pdf"),
              },
              {
                label: "PF TRRN Challan",
                href: complianceFile("Indraprastha/jan/PF TRRN Challan.pdf"),
              },
              {
                label: "PF Combined Challan",
                href: complianceFile(
                  "Indraprastha/jan/PF Combined challan.pdf.pdf",
                ),
              },
              {
                label: "Wages Sheet Jan 2024",
                href: complianceFile(
                  "Indraprastha/jan/Wages sheet Jan 2024.pdf",
                ),
              },
            ],
          },
          {
            title: "December 2023",
            files: [
              {
                label: "ESIC Challan",
                href: complianceFile("Indraprastha/dec/ESIC Challan.pdf"),
              },
              {
                label: "PF TRRN",
                href: complianceFile("Indraprastha/dec/PF TRRN.pdf"),
              },
              {
                label: "PF Combined Challan",
                href: complianceFile(
                  "Indraprastha/dec/PF Combined challan.pdf",
                ),
              },
              {
                label: "PF ECR",
                href: complianceFile("Indraprastha/dec/PF ECR.pdf"),
              },
            ],
          },
          {
            title: "November 2023",
            files: [
              {
                label: "ESIC Challan",
                href: complianceFile("Indraprastha/nov/ESIC Challan.pdf"),
              },
              {
                label: "PF Challan",
                href: complianceFile("Indraprastha/nov/PF Challan.pdf"),
              },
              {
                label: "PF Combined Challan",
                href: complianceFile(
                  "Indraprastha/nov/PF Combined challan.pdf",
                ),
              },
              {
                label: "PF ECR",
                href: complianceFile("Indraprastha/nov/PF ECR.pdf"),
              },
            ],
          },
          {
            title: "October 2023",
            files: [
              {
                label: "ESIC Challan",
                href: complianceFile("Indraprastha/oct/ESIC Challan.pdf"),
              },
              {
                label: "ESIC ECR",
                href: complianceFile("Indraprastha/oct/ESIC ECR.pdf"),
              },
              {
                label: "PF Combined Challan",
                href: complianceFile(
                  "Indraprastha/oct/PF Combined challan.pdf",
                ),
              },
              {
                label: "PF ECR",
                href: complianceFile("Indraprastha/oct/PF ECR.pdf"),
              },
              {
                label: "PF TRRN",
                href: complianceFile("Indraprastha/oct/PF TRRN.pdf"),
              },
            ],
          },
        ],
      },
      {
        type: "documents",
        eyebrow: "Annual reports",
        title: "Transparent reporting. Responsible governance.",
        description:
          "Our annual reports and statutory disclosures provide stakeholders with relevant information about organisational performance, corporate governance and business operations.",
        groups: [
          {
            title: "FY 2024-25",
            files: [
              {
                label: "Annual Return FY 25",
                href: complianceFile(
                  "corporate-social-responsibility-compliance/Annual Return FY 25.pdf",
                ),
              },
              {
                label: "Directors Report FY 25",
                href: complianceFile(
                  "corporate-social-responsibility-compliance/Directors Report - FY25.pdf",
                ),
              },
              {
                label: "AGM Notice FY 25",
                href: complianceFile(
                  "corporate-social-responsibility-compliance/AGM Notice - FY25.pdf",
                ),
              },
            ],
          },
          {
            title: "FY 2023-24",
            files: [
              {
                label: "Annual Return FY 24",
                href: complianceFile(
                  "corporate-social-responsibility-compliance/Annual Return-2024.pdf",
                ),
              },
              {
                label: "Directors Report FY 24",
                href: complianceFile(
                  "corporate-social-responsibility-compliance/DTSS - Directors Report -  FY24.pdf",
                ),
              },
              {
                label: "AGM Notice FY 24",
                href: complianceFile(
                  "corporate-social-responsibility-compliance/DTSS - AGM Notice - FY24.pdf",
                ),
              },
            ],
          },
          {
            title: "FY 2022-23",
            files: [
              {
                label: "Annual Return FY 23",
                href: complianceFile("csr/Annual Return FY 23.pdf"),
              },
            ],
          },
          {
            title: "FY 2021-22",
            files: [
              {
                label: "Annual Return FY 22",
                href: complianceFile("csr/Annual Return FY 22.pdf"),
              },
            ],
          },
        ],
      },
      {
        type: "documents",
        eyebrow: "Whistle blower policy",
        title: "Upholding integrity and ethical conduct.",
        description:
          "DTSS encourages a culture of transparency, accountability and responsible communication. Our Whistle Blower Policy provides an established mechanism for raising concerns regarding suspected unethical practices, irregularities or violations of organisational policies.",
        groups: [
          {
            title: "Governance",
            files: [
              {
                label: "Whistle Blower Policy",
                href: complianceFile("csr/Whistle Blower Policy - DTSS.pdf"),
              },
              { label: "POSH Policy", href: dtssImage("Posh-Policy.pdf") },
            ],
          },
        ],
      },
      {
        type: "care",
        eyebrow: "DTSS CARE",
        title: "Compliance through DTSS CARE.",
        items: [
          {
            letter: "C",
            title: "Compliance",
            description:
              "Supporting applicable statutory requirements, ethical practices and responsible governance.",
          },
          {
            letter: "A",
            title: "Assurance",
            description:
              "Strengthening stakeholder confidence through documentation, transparency and structured reviews.",
          },
          {
            letter: "R",
            title: "Reliability",
            description:
              "Promoting consistency in governance practices and operational accountability.",
          },
          {
            letter: "E",
            title: "Efficiency",
            description:
              "Streamlining compliance-related processes through organised documentation and technology-enabled administration.",
          },
        ],
      },
    ],
    closing: {
      eyebrow: "Compliance",
      title: "Responsible practices. Transparent processes. Lasting trust.",
      description:
        "At DTSS, compliance is not simply an obligation. It is an integral part of our commitment to CARE.",
      primaryCta: contactCta("Connect with DTSS"),
    },
  },
];

export const getIfmPage = (slug) => ifmPages.find((page) => page.slug === slug);
