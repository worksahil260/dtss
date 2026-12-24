import { Navigate, useParams, Link } from "react-router-dom";
import { ArrowUpRight, Building2, MapPin } from "lucide-react";
import CtaBand from "@/components/common/cta-band";
import CtaButton from "@/components/common/cta-button";
import PageHero from "@/components/common/page-hero";
import Reveal from "@/components/common/reveal";
import Section from "@/components/common/section";
import SectionHeader from "@/components/common/section-header";
import frontend_paths, { industryPath, locationPath } from "@/config/frontend-route-paths";
import {
  getLocation,
  locationSolutions,
  otherLocations,
  statsFootnote,
} from "@/config/locations-data";
import { industries } from "@/config/industries-data";

// A city landing page.
//
// The eight sections below are the structure the client's content writer
// specified for these pages — hero, overview, presence, industries, solutions,
// the CARE advantage, offices, closing CTA — and the copy is theirs. See the
// header of locations-data.js for the source and the one caveat still open.
//
// THE OFFICES SECTION IS WHAT MAKES THIS A LOCAL PAGE. A set of pages that
// differ only by a swapped city name is a doorway page in Google's sense and
// gets filtered out of results. Our own offices at real, verifiable street
// addresses in that city are the opposite signal, and the LocalBusiness schema
// in seo-data.js is built from the same array this section renders.
const LocationPage = () => {
  const { slug } = useParams();
  const location = getLocation(slug);

  if (!location) return <Navigate to={frontend_paths.LOCATIONS} replace />;

  const {
    name,
    state,
    headline,
    intro,
    heroCta,
    overview,
    presence,
    highlights,
    industriesSection,
    solutionsSection,
    care,
    officesSection,
    offices,
    closing,
  } = location;

  const nearby = otherLocations(slug);

  // The writer ordered the industry cards differently for each city, so the
  // page follows their order rather than the order in industries-data.js.
  const orderedIndustries = industriesSection.order
    .map((industrySlug) => industries.find((industry) => industry.slug === industrySlug))
    .filter(Boolean);

  return (
    <>
      {/* ---------- 1. hero ---------- */}
      <PageHero
        eyebrow={`${name}, ${state}`}
        title={headline}
        description={intro}
        breadcrumbs={[{ label: "Locations", href: frontend_paths.LOCATIONS }, { label: name }]}
        primaryCta={heroCta}
        secondaryCta={{ label: "View all services", href: frontend_paths.SERVICES }}
      />

      {/* ---------- 2. overview + 3. our presence ---------- */}
      <Section>
        <div className="grid gap-12 lg:grid-cols-[1.15fr_1fr] lg:gap-16">
          <Reveal>
            <p className="mb-3 text-xs font-semibold tracking-[0.2em] uppercase text-brand">
              Overview
            </p>
            <h2 className="text-3xl font-semibold leading-tight tracking-tight md:text-4xl">
              {overview.title}
            </h2>
            <div className="mt-6 flex flex-col gap-4 text-base leading-relaxed text-ink/75 md:text-lg">
              {overview.paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          </Reveal>

          <Reveal delay={120}>
            <p className="mb-3 text-xs font-semibold tracking-[0.2em] uppercase text-brand">
              Our presence
            </p>
            <h2 className="text-3xl font-semibold leading-tight tracking-tight md:text-4xl">
              {presence.title}
            </h2>
            <p className="mt-4 text-base leading-relaxed text-ink/70">{presence.description}</p>

            <dl className="mt-8 grid grid-cols-3 gap-px overflow-hidden rounded-xl border border-ink/10 bg-ink/10">
              {highlights.map((stat) => (
                <div key={stat.label} className="bg-white p-5 text-center">
                  <dt className="sr-only">{stat.label}</dt>
                  <dd>
                    <span className="block text-3xl font-semibold tracking-tight md:text-4xl">
                      {stat.value}
                    </span>
                    <span className="mt-1 block text-xs font-medium text-ink/60">{stat.label}</span>
                  </dd>
                </div>
              ))}
            </dl>

            {/* The writer's own footnote on these figures. It stays until the
                regional numbers are confirmed — see locations-data.js. */}
            <p className="mt-3 text-xs leading-relaxed text-ink/45">{statsFootnote}</p>
          </Reveal>
        </div>
      </Section>

      {/* ---------- 4. industries ---------- */}
      <Section className="bg-neutral-50">
        <SectionHeader
          eyebrow="Industries"
          title={industriesSection.title}
          description={industriesSection.description}
        />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {orderedIndustries.map((industry, index) => (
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
        <div className="mt-10">
          <CtaButton label={industriesSection.cta.label} href={industriesSection.cta.href} variant="outline" />
        </div>
      </Section>

      {/* ---------- 5. solutions ---------- */}
      <Section>
        <SectionHeader
          eyebrow="Solutions"
          title={solutionsSection.title}
          description={solutionsSection.description}
        />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {locationSolutions.map((solution, index) => (
            <Reveal key={solution.slug} delay={Math.min(index, 9) * 45}>
              <Link
                to={solution.href}
                className="group flex h-full flex-col gap-2 rounded-xl border border-ink/10 bg-white p-5 transition-all duration-300 hover:-translate-y-0.5 hover:border-brand"
              >
                <span className="flex items-start justify-between gap-3 text-sm font-semibold">
                  {solution.name}
                  <ArrowUpRight className="size-4 shrink-0 text-ink/30 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-brand-dark" />
                </span>
                <span className="text-sm leading-relaxed text-ink/65">{solution.description}</span>
              </Link>
            </Reveal>
          ))}
        </div>
        <div className="mt-10">
          <CtaButton label={solutionsSection.cta.label} href={solutionsSection.cta.href} variant="outline" />
        </div>
      </Section>

      {/* ---------- 6. the CARE advantage ---------- */}
      <Section className="bg-ink text-white" dark>
        <SectionHeader eyebrow="The DTSS CARE advantage" title={care.title} />
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {care.pillars.map((pillar, index) => (
            <Reveal key={pillar.name} delay={index * 70}>
              <div className="flex h-full flex-col gap-3 rounded-xl border border-white/10 bg-white/5 p-6">
                <span className="flex size-10 items-center justify-center rounded-full bg-brand text-lg font-bold text-ink">
                  {pillar.letter}
                </span>
                <h3 className="text-lg font-semibold">{pillar.name}</h3>
                <p className="text-sm leading-relaxed text-white/70">{pillar.description}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </Section>

      {/* ---------- 7. offices ---------- */}
      <Section className="bg-neutral-50">
        <SectionHeader
          eyebrow="Our offices"
          title={officesSection.title}
          description={officesSection.description}
        />
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {offices.map((office, index) => (
            <Reveal key={office.name} delay={Math.min(index, 6) * 60} className="h-full">
              <div className="flex h-full flex-col gap-3 rounded-xl border border-ink/10 bg-white p-6">
                <p className="flex flex-wrap items-center gap-2 text-sm font-semibold">
                  <Building2 className="size-4 shrink-0 text-brand-dark" />
                  {office.name}
                  {office.isHeadOffice && (
                    <span className="rounded-full bg-brand/20 px-2 py-0.5 text-[10px] font-bold tracking-wide text-brand-dark uppercase">
                      Corporate office
                    </span>
                  )}
                </p>
                <p className="text-xs text-ink/50">{office.company}</p>
                {/* A real postal address is the strongest local-search signal
                    this page carries, so it is an <address>, not a <p>. */}
                <address className="text-sm leading-relaxed text-ink/70 not-italic">
                  {office.address}
                </address>
                {office.landmark && <p className="text-xs text-ink/50">{office.landmark}</p>}
                {office.mapsUrl && (
                  <a
                    href={office.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-auto inline-flex items-center gap-1.5 pt-2 text-sm font-semibold text-brand-dark hover:underline"
                  >
                    <MapPin className="size-3.5" />
                    Get directions
                  </a>
                )}
              </div>
            </Reveal>
          ))}
        </div>
      </Section>

      {/* ---------- nearby cities ---------- */}
      {nearby.length > 0 && (
        <Section>
          <SectionHeader eyebrow="Also serving" title={`Other cities near ${name}.`} />
          <div className="flex flex-wrap gap-3">
            {nearby.map((other) => (
              <Link
                key={other.slug}
                to={locationPath(other.slug)}
                className="group inline-flex items-center gap-2 rounded-full border border-ink/15 bg-white px-5 py-2.5 text-sm font-semibold transition-colors hover:border-brand hover:bg-brand/10"
              >
                <MapPin className="size-3.5 text-brand-dark" />
                {other.name}
              </Link>
            ))}
          </div>
        </Section>
      )}

      {/* ---------- 8. closing CTA ---------- */}
      <CtaBand
        eyebrow={`${name} enquiries`}
        title={closing.title}
        description={closing.description}
        primaryCta={closing.cta}
        secondaryCta={{ label: "All locations", href: frontend_paths.LOCATIONS }}
      />
    </>
  );
};

export default LocationPage;
