# DTSS Website — Project Overview & Development Roadmap

**Prepared in response to the follow-up on the alignment meeting of 25 November.**

This document covers the six items requested: the proposed sitemap and architecture,
the staging link, the technology stack and CMS approach, the content plan and
page-level structure, the development roadmap, and the proposed performance
monitoring and reporting setup.

### Current project stage

The project is presently in the **frontend design and structure phase**. The priority
at this stage is to finalise the visual design, page architecture and content
structure of the website.

**Backend development has not yet commenced.** This is intentional. Backend and CMS
work is scheduled to begin only once the design and page structure are reviewed and
signed off, so that any change in layout or content structure does not require rework
at the data and integration layer.

---

## 1. Proposed Website Sitemap & Architecture

### 1.1 Top-level structure

```
Home
│
├── About
│   ├── DTSS Overview
│   └── SIS Group Overview
│
├── Industries We Serve                    (index + 7 detail pages)
│   ├── Manufacturing
│   ├── Pharmaceutical
│   ├── Healthcare
│   ├── Commercial Spaces
│   ├── Data Centres
│   ├── Residential Spaces
│   └── Education
│
├── Our Solutions                          (index + 11 detail pages)
│   ├── Engineering Services
│   ├── Soft Services
│   ├── Business Support Services
│   ├── Production Support Services
│   ├── Horticulture Services
│   ├── Pest Control Services
│   ├── Hospitality Services
│   ├── Pharma Solutions
│   ├── Floor Care Services
│   ├── Laundry Management
│   └── Payroll Services
│
├── IFM 2.0                                (index + 6 detail pages)
│   ├── ESG
│   ├── Digitisation
│   ├── Automation
│   ├── Contract Models
│   ├── Cost Optimisation
│   └── Compliance
│
├── Resources
│   ├── Case Studies                       (index + detail pages)
│   └── Blogs                              (index + detail pages)
│
├── Media
│   ├── Gallery
│   └── Sampark (Newsletter)
│
├── Careers
│   └── Apply / Upload Resume
│
├── Contact
│
└── Legal
    ├── Privacy Policy
    └── Cookie Policy
```

### 1.2 URL structure

A predictable, readable URL pattern is proposed throughout, which supports both search
engine indexing and ease of sharing:

| Page type | URL pattern | Example |
|---|---|---|
| Industry detail | `/industries/{slug}` | `/industries/pharmaceutical` |
| Solution detail | `/services/{slug}` | `/services/engineering-services` |
| IFM 2.0 detail | `/ifm/{slug}` | `/ifm/esg` |
| Case study | `/case-studies/{slug}` | `/case-studies/{client-project}` |
| Blog article | `/blogs/{slug}` | `/blogs/{article-title}` |

### 1.3 Architectural approach

**Template-driven page types.** Rather than building each of the 24 detail pages
individually, every page type (industry, solution, IFM 2.0) is built from a shared
template. A new industry or service page can therefore be added later without new
development work.

**Modular content blocks.** Each page is assembled from a defined library of reusable
sections — banner, overview, CARE framework, specialised solutions, expertise,
documents, call-to-action. This keeps the design consistent across all pages, and
means a section can be added, removed or reordered on any page without affecting
others.

**Mobile-first responsive design.** All layouts are designed for mobile first and
scale up to tablet and desktop.

**Accessibility considerations.** Semantic page structure, descriptive alternative
text for imagery, and keyboard-navigable interactive elements.

---

## 2. Website Demo / Staging Link

**Staging URL:** `https://kcom.work/dtss/demo/`

Please note the following regarding the current staging build:

- It is a **work-in-progress environment** that is updated frequently as design and
  content are refined.
- **All imagery is placeholder.** Final photography and brand assets are yet to be
  applied, and will be replaced once approved visuals are provided.
- Content is being populated progressively from the content documents shared by DTSS.
- Forms are presently non-functional on staging; form submission is part of a later
  phase (see Roadmap, Phase 4).

We would request that the staging link be treated as an internal review environment
and not circulated externally.

---

## 3. Proposed Technology Stack & CMS

### 3.1 Frontend

| Component | Proposed technology | Rationale |
|---|---|---|
| Framework | React (latest LTS) | Component reuse across 24+ templated pages; large talent pool for long-term maintenance |
| Build tooling | Vite | Fast builds, optimised output, modern asset handling |
| Styling | Tailwind CSS | Consistent design system; prevents style drift across pages |
| Routing | React Router | Clean URL structure as set out in Section 1.2 |
| Hosting | Static build served over CDN | Fast global delivery; low hosting overhead |

### 3.2 Content Management System

A **purpose-built administration panel** is proposed, rather than an off-the-shelf
platform such as WordPress.

**Rationale:**

| Consideration | Custom admin panel | Off-the-shelf CMS |
|---|---|---|
| Fit to DTSS content | Built around the actual structure — CARE framework, compliance library, Sampark issues | Requires plugins or workarounds for non-standard structures |
| Security surface | Minimal; no third-party plugin ecosystem | Plugin vulnerabilities are a recurring maintenance burden |
| Performance | No theme or plugin overhead | Commonly requires caching layers to perform acceptably |
| Editor experience | Only the fields DTSS actually needs | Generic interface; higher training requirement |
| Ongoing cost | No licence or premium plugin fees | Recurring plugin and theme licence costs |

**Proposed scope of the administration panel** — the content areas DTSS would be able
to manage directly, without developer involvement:

- Blog articles — create, edit, publish, schedule
- Case studies
- Career openings — post and close vacancies
- Gallery albums and images
- Sampark newsletter issues
- Compliance document library — CSR, annual reports, statutory filings, policies
- Enquiry, job application and report-download records received through the website

**Proposed backend technology** (development scheduled for a later phase):
Node.js with a relational database, and a secure media library for image and document
management.

### 3.3 Access and roles

Role-based access is proposed so that permissions can be matched to responsibility:

| Role | Capability |
|---|---|
| Administrator | Full access, including user management |
| Content Editor | Create and edit content; publish and unpublish |
| Viewer | Read-only access to enquiries and reports |

---

## 4. Website Content Plan & Page-Level Structure

### 4.1 Content sources

Page content is being developed from the content documents shared by DTSS. Each page
follows a defined section sequence, so that content can be prepared, reviewed and
approved section by section.

### 4.2 Homepage structure

| # | Section | Purpose |
|---|---|---|
| 1 | Hero banner | Primary positioning statement and call to action |
| 2 | About / Overview | Who DTSS is, in brief |
| 3 | CARE philosophy | The four pillars: Compliance, Assurance, Reliability, Efficiency |
| 4 | DTSS in numbers | Scale indicators |
| 5 | Industries we serve | Entry points to the seven industry pages |
| 6 | Our services | Entry points to the eleven solution pages |
| 7 | Specialised solutions | Capability highlights for complex requirements |
| 8 | Technology & innovation | IFM 2.0 capabilities |
| 9 | Why DTSS | Key differentiators |
| 10 | Client testimonials | Social proof |
| 11 | Case studies | Demonstrated outcomes |
| 12 | Our clients | Client logos by industry |
| 13 | Commercial models | Contracting flexibility |
| 14 | FAQ | Common pre-sales questions |
| 15 | SIS Group | Group strength and backing |
| 16 | Resources | Latest articles |
| 17 | Careers | Recruitment entry point |
| 18 | Contact | Enquiry form |

### 4.3 Industry page structure (applies to all 7)

| # | Section |
|---|---|
| 1 | Banner — headline, sub-copy, call to action |
| 2 | Statistics — clients, service professionals, area serviced, business units |
| 3 | Overview — the sector challenge and the DTSS approach |
| 4 | DTSS CARE for [Industry] — the four pillars applied to that sector |
| 5 | The DTSS Advantage — key differentiators |
| 6 | Specialised Solutions — sector-specific programmes |
| 7 | Our Expertise — detailed capability listings |
| 8 | Case Study |
| 9 | Our Clients |
| 10 | Closing call to action |

### 4.4 Solution page structure (applies to all 11)

| # | Section |
|---|---|
| 1 | Banner — headline, sub-copy, call to action |
| 2 | Overview — the service proposition |
| 3 | What we deliver — detailed service listings |
| 4 | DTSS CARE for [Service] — the four pillars applied |
| 5 | Industries served — cross-links to relevant sectors |
| 6 | Closing call to action |

### 4.5 IFM 2.0 page structure (applies to all 6)

| # | Section |
|---|---|
| 1 | Banner — headline and sub-copy |
| 2 | Overview |
| 3 | Page-specific content — focus areas, solutions, models or document library |
| 4 | [Topic] through DTSS CARE |
| 5 | Closing call to action |

### 4.6 Content status

| Content area | Status |
|---|---|
| Homepage | Content document received |
| IFM 2.0 — all 6 pages | Content document received |
| Solutions — all 11 pages | Content document received |
| Industries — all 7 pages | Content document received |
| About / SIS Group | To be confirmed |
| Case studies | To be confirmed |
| Blog articles | To be confirmed |
| Final imagery and brand assets | **Awaited** |
| Statistics verification | **Awaited** — see Section 7 |

---

## 5. Development Roadmap & Key Milestones

The roadmap is organised in phases, each with a defined completion criterion. Phases
are sequenced by dependency — each one requires the previous to be signed off, which
avoids rework.

**Indicative timelines will be confirmed once Phase 1 is approved.** We would prefer
to agree dates against a locked design rather than estimate against a moving scope.

---

### Phase 1 — Design & Frontend Structure *(current phase)*

**Objective:** Finalise the look, feel and page architecture of the website.

- Page layouts and visual design across all page types
- Responsive behaviour for mobile, tablet and desktop
- Navigation structure and user journeys
- Component and section library
- Staging environment for DTSS review

**Completion criterion:** DTSS sign-off on design and page structure.

---

### Phase 2 — Content Integration & Review

**Objective:** Populate every page with approved content and final assets.

- Integration of approved content across all pages
- Application of final photography and brand assets
- Verification of all statistics, figures and claims
- Page-by-page review cycle with DTSS
- Proof-reading and consistency pass

**Completion criterion:** Content approved on all pages.

**Dependency:** Final imagery and verified statistics from DTSS.

---

### Phase 3 — CMS & Administration Panel

**Objective:** Enable DTSS to manage website content independently.

- Secure administration panel with role-based access
- Content management for blogs, case studies, careers, gallery, newsletter and the
  compliance document library
- Media library for images and documents
- Draft, preview and publish workflow
- Training session and user documentation for the DTSS team

**Completion criterion:** DTSS team able to publish content unassisted.

---

### Phase 4 — Backend Integration & Forms

**Objective:** Make every interactive element on the website functional.

- Contact and enquiry form with routing to the appropriate team
- Careers application form with resume upload
- Gated ESG report download
- Email notification to designated recipients on submission
- Enquiry and application records viewable in the administration panel

**Completion criterion:** All forms tested end-to-end and delivering to DTSS.

---

### Phase 5 — SEO, Analytics & Performance

**Objective:** Ensure the website is discoverable, measurable and fast.

- Page titles, meta descriptions and structured data across all pages
- XML sitemap and `robots.txt`
- Analytics and tag management implementation
- Search Console setup and verification
- Performance optimisation — image delivery, asset loading, caching
- Accessibility review

**Completion criterion:** Analytics reporting live; performance targets met.

---

### Phase 6 — Testing, UAT & Launch

**Objective:** Verify and go live.

- Cross-browser testing — Chrome, Safari, Firefox, Edge
- Cross-device testing — mobile, tablet, desktop
- Form and workflow testing
- Security review
- User acceptance testing by DTSS
- Domain, SSL and DNS configuration
- Redirect mapping from existing URLs to preserve search rankings
- Go-live and post-launch verification

**Completion criterion:** DTSS acceptance and successful launch.

---

### Phase 7 — Post-Launch Support & Optimisation

**Objective:** Stabilise and improve.

- Monitoring and issue resolution
- Analytics review and reporting
- Content and SEO refinements based on observed performance
- Ongoing maintenance and security updates

---

## 6. Performance Monitoring & Reporting Dashboards

Four layers of monitoring are proposed, addressing different questions.

### 6.1 Website analytics — *who is visiting, and what do they do?*

**Proposed tooling:** Google Analytics 4 with Google Tag Manager, and Google Search
Console.

**Metrics tracked:**

| Area | Metrics |
|---|---|
| Audience | Users, sessions, new vs returning, geography, device type |
| Acquisition | Traffic sources — organic, direct, referral, social, paid |
| Behaviour | Top pages, time on page, scroll depth, exit pages |
| Conversion | Enquiry submissions, resume uploads, report downloads, brochure views |
| Search | Keyword rankings, impressions, click-through rate, indexing status |

### 6.2 Technical performance — *is the website fast?*

**Proposed tooling:** Google PageSpeed Insights and Lighthouse, with Core Web Vitals
monitoring.

| Metric | What it measures | Target |
|---|---|---|
| Largest Contentful Paint | Loading speed | Under 2.5 seconds |
| Interaction to Next Paint | Responsiveness | Under 200 milliseconds |
| Cumulative Layout Shift | Visual stability | Under 0.1 |
| Lighthouse Performance | Overall score | 90 or above |
| Accessibility | WCAG compliance | 90 or above |

### 6.3 Business reporting dashboard — *what is the website generating?*

Built into the administration panel, giving the DTSS team a direct view without
needing analytics expertise:

| Dashboard view | Content |
|---|---|
| Enquiries | Total received, by status, by sector, by source page |
| Career applications | Total received, by position, by status |
| Report downloads | Total, by report |
| Content performance | Most-viewed articles and case studies |
| Trend view | Month-on-month comparison |

Enquiry records are proposed to carry a workflow status — New, Contacted, Qualified,
Closed — so the team can track follow-up rather than simply receiving a list.

### 6.4 Uptime & availability monitoring — *is the website up?*

**Proposed tooling:** An external uptime monitoring service.

- Availability checks at regular intervals
- Email or SMS alert on downtime
- SSL certificate expiry alerts
- Monthly uptime reporting

### 6.5 Proposed reporting cadence

| Report | Frequency | Contents |
|---|---|---|
| Performance summary | Monthly | Traffic, enquiries, top pages, Core Web Vitals |
| SEO report | Quarterly | Rankings, indexing health, content opportunities |
| Uptime report | Monthly | Availability percentage and any incidents |

---

## 7. Inputs Required from DTSS

To maintain momentum through the phases above, the following would be helpful:

| # | Input | Required for |
|---|---|---|
| 1 | Final photography and brand assets | Phase 2 |
| 2 | Verified statistics — client counts, area serviced, employee numbers, business units, offices | Phase 2 |
| 3 | Client satisfaction index figure, if it is to be published | Phase 2 |
| 4 | Education-sector statistics | Phase 2 |
| 5 | Approved client logos by industry | Phase 2 |
| 6 | Case study content and client approvals | Phase 2 |
| 7 | Recipient email addresses for enquiry and career form notifications | Phase 4 |
| 8 | Nominated users for administration panel access, with role allocation | Phase 3 |
| 9 | Google Analytics and Search Console access, if existing accounts are to be used | Phase 5 |
| 10 | Domain and hosting access for go-live | Phase 6 |

### A point for review

The current Cookie Policy page lists Google Analytics, Google Tag Manager, YouTube,
LinkedIn and Meta as analytics and marketing providers in use. As analytics
implementation is scheduled for Phase 5, this wording should either be aligned with
the tools that will actually be deployed, or revised before launch.

---

## 8. Summary

| Item requested | Status |
|---|---|
| 1. Sitemap and architecture | Set out in Section 1 |
| 2. Demo / staging link | Provided in Section 2 |
| 3. Technology stack and CMS | Set out in Section 3 |
| 4. Content plan and page structure | Set out in Section 4 |
| 5. Development roadmap and milestones | Set out in Section 5; dates to follow Phase 1 sign-off |
| 6. Performance monitoring and dashboards | Set out in Section 6 |

We would welcome a discussion on any of the above, and in particular on the Phase 1
sign-off, which releases the remainder of the schedule.
