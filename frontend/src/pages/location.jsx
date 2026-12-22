import { Navigate, useParams, Link } from "react-router-dom";
import { ArrowUpRight, Building2, Check, MapPin } from "lucide-react";
import CtaBand from "@/components/common/cta-band";
import Container from "@/components/common/container";
import FaqBlock from "@/components/blocks/faq-block";
import PageHero from "@/components/common/page-hero";
import Reveal from "@/components/common/reveal";
import Section from "@/components/common/section";
import SectionHeader from "@/components/common/section-header";
import frontend_paths, {
  industryPath,
  locationPath,
  servicePath,
} from "@/config/frontend-route-paths";
import { getLocation, otherLocations } from "@/config/locations-data";
import { industries } from "@/config/industries-data";
import { services } from "@/config/services-data";

// A city landing page.
//
// THE OFFICES SECTION IS THE POINT OF THIS PAGE. Everything else — the service
// grid, the industry grid — is the same on every city page, and a page built
// only from those would be a doorway page in Google's sense and get filtered
// out. What makes it a real local landing page is the verifiable, specific
// thing: our own offices at real street addresses in that city. So they sit
// high on the page, and the LocalBusiness schema in seo-data.js is built from
// the same array.
const LocationPage = () => {
  const { slug } = useParams();
  const location = getLocation(slug);

  if (!location) return <Navigate to={frontend_paths.LOCATIONS} replace />;

  const { name, state, headline, intro, offices, areas, highlights, faqs } = location;
  const nearby = otherLocations(slug);

  return (
    <>
      <PageHero
        eyebrow={`${name}, ${state}`}
        title={headline}
        description={intro}
        breadcrumbs={[{ label: "Locations", href: frontend_paths.LOCATIONS }, { label: name }]}
        stats={highlights}
        primaryCta={{ label: `Get a quote in ${name}`, href: `${frontend_paths.CONTACT}#form` }}
        secondaryCta={{ label: "View all services", href: frontend_paths.SERVICES }}
      />

      {/* ---------- offices + areas ---------- */}
      <Section>
        <div className="grid gap-12 lg:grid-cols-[1.1fr_1fr] lg:gap-16">
          <Reveal>
            <p className="mb-3 text-xs font-semibold tracking-[0.2em] uppercase text-brand">
              Our offices
            </p>
            <h2 className="text-3xl font-semibold leading-tight tracking-tight md:text-4xl">
              {offices.length > 1
                ? `${offices.length} offices across ${name}.`
                : `Our ${name} office.`}
            </h2>

            <ul className="mt-8 flex flex-col gap-4">
              {offices.map((office) => (
                <li
                  key={office.name}
                  className="rounded-xl border border-ink/10 bg-neutral-50 p-5 md:p-6"
                >
                  <p className="flex items-center gap-2 text-sm font-semibold">
                    <Building2 className="size-4 shrink-0 text-brand-dark" />
                    {office.name}
                    {office.isHeadOffice && (
                      <span className="rounded-full bg-brand/20 px-2 py-0.5 text-[10px] font-bold tracking-wide text-brand-dark uppercase">
                        Head office
                      </span>
                    )}
                  </p>
                  {/* A real postal address is the single strongest local-search
                      signal this page carries, so it is rendered as an
                      <address> rather than a <p>. */}
                  <address className="mt-2 text-sm leading-relaxed text-ink/70 not-italic">
                    {office.address}
                  </address>
                  {office.landmark && (
                    <p className="mt-1.5 text-xs text-ink/50">{office.landmark}</p>
                  )}
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal delay={120}>
            <p className="mb-3 text-xs font-semibold tracking-[0.2em] uppercase text-brand">
              Areas covered
            </p>
            <h2 className="text-3xl font-semibold leading-tight tracking-tight md:text-4xl">
              Where we operate in {name}.
            </h2>
            <ul className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-2">
              {areas.map((area) => (
                <li key={area} className="flex items-start gap-2.5 text-sm text-ink/80">
                  <span className="mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full bg-brand/20 text-brand-dark">
                    <MapPin className="size-3" />
                  </span>
                  {area}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </Section>

      {/* ---------- services ---------- */}
      <Section className="bg-neutral-50">
        <SectionHeader
          eyebrow="Services"
          title={`Our services in ${name}.`}
          description="Eleven service lines, delivered under one contract and one point of contact."
        />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service, index) => (
            <Reveal key={service.slug} delay={Math.min(index, 8) * 50}>
              <Link
                to={servicePath(service.slug)}
                className="group flex h-full items-start justify-between gap-3 rounded-xl border border-ink/10 bg-white p-5 transition-colors hover:border-brand"
              >
                <span className="text-sm font-semibold">{service.name}</span>
                <ArrowUpRight className="size-4 shrink-0 text-ink/30 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-brand-dark" />
              </Link>
            </Reveal>
          ))}
        </div>
      </Section>

      {/* ---------- industries ---------- */}
      <Section>
        <SectionHeader
          eyebrow="Industries"
          title={`Sectors we serve in ${name}.`}
          description="Each sector runs to its own SOPs, training and audit standard."
        />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {industries.map((industry, index) => (
            <Reveal key={industry.slug} delay={Math.min(index, 8) * 50}>
              <Link
                to={industryPath(industry.slug)}
                className="group flex h-full items-start justify-between gap-3 rounded-xl border border-ink/10 bg-white p-5 transition-colors hover:border-brand"
              >
                <span className="text-sm font-semibold">{industry.name}</span>
                <ArrowUpRight className="size-4 shrink-0 text-ink/30 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-brand-dark" />
              </Link>
            </Reveal>
          ))}
        </div>
      </Section>

      {/* ---------- faqs ---------- */}
      {/* Rendered from the same array that becomes FAQPage structured data in
          seo-data.js — Google requires every marked-up Q&A to be visible. */}
      <FaqBlock
        eyebrow="FAQ"
        title={`${name}: common questions.`}
        items={faqs}
        className="bg-neutral-50"
      />

      {/* ---------- nearby cities ---------- */}
      {nearby.length > 0 && (
        <Section>
          <Container>
            <SectionHeader eyebrow="Also serving" title={`Other cities near ${name}.`} />
            <div className="flex flex-wrap gap-3">
              {nearby.map((other) => (
                <Link
                  key={other.slug}
                  to={locationPath(other.slug)}
                  className="group inline-flex items-center gap-2 rounded-full border border-ink/15 bg-white px-5 py-2.5 text-sm font-semibold transition-colors hover:border-brand hover:bg-brand/10"
                >
                  <Check className="size-3.5 text-brand-dark" />
                  {other.name}
                </Link>
              ))}
            </div>
          </Container>
        </Section>
      )}

      <CtaBand
        eyebrow={`${name} enquiries`}
        title={`Need a facility team in ${name}?`}
        description="Share your site details and a sector specialist will get back to you within one working day."
        primaryCta={{ label: "Book a free facility audit", href: `${frontend_paths.CONTACT}#form` }}
        secondaryCta={{ label: "All locations", href: frontend_paths.LOCATIONS }}
      />
    </>
  );
};

export default LocationPage;
