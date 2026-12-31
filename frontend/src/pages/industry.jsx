import { Navigate, useParams } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import CareBlock from "@/components/blocks/care-block";
import IntroBlock from "@/components/blocks/intro-block";
import ListBlock from "@/components/blocks/list-block";
import CheckList from "@/components/common/check-list";
import CtaBand from "@/components/common/cta-band";
import ImageCard from "@/components/common/image-card";
import PageHero from "@/components/common/page-hero";
import Reveal from "@/components/common/reveal";
import Section from "@/components/common/section";
import SectionHeader from "@/components/common/section-header";
import SmartLink from "@/components/common/smart-link";
import frontend_paths, { industryPath, servicePath } from "@/config/frontend-route-paths";
import { getIndustry, industries } from "@/config/industries-data";
import { servicesForIndustry } from "@/config/industry-services";
import { getService } from "@/config/services-data";
import IconBadge from "@/components/common/icon-badge";

const IndustryPage = () => {
  const { slug } = useParams();
  const industry = getIndustry(slug);

  if (!industry) return <Navigate to={frontend_paths.INDUSTRIES} replace />;

  const {
    name,
    title,
    subcopy,
    banner,
    heroCta,
    stats,
    overview,
    care,
    advantage,
    solutions,
    expertise,
    caseStudy,
    clients,
    clientsLogo,
    closing,
    video,
  } = industry;

  // The service lines that deliver this sector's solutions. Derived from the
  // page's own solution cards — see config/industry-services.js for the
  // mapping and the three judgement calls flagged there.
  const linkedServices = servicesForIndustry(slug).map(getService).filter(Boolean);
  const otherIndustries = industries.filter((item) => item.slug !== slug).slice(0, 3);

  return (
    <>
      <PageHero
        eyebrow="Industries we serve"
        title={title}
        description={subcopy}
        breadcrumbs={[{ label: "Industries", href: frontend_paths.INDUSTRIES }, { label: name }]}
        image={banner}
        imageAlt={`${name} facility management by DTSS`}
        stats={stats}
        primaryCta={heroCta}
      />

      <IntroBlock
        eyebrow="Overview"
        title={overview.title}
        paragraphs={overview.paragraphs}
        listTitle={overview.listTitle}
        list={overview.list}
        image={industry.cardImage}
        imageAlt={name}
        videoUrl={video}
        videoLabel={`Watch us service ${name.toLowerCase()}`}
      />

      {care && <CareBlock eyebrow="DTSS CARE" title={care.title} items={care.items} />}

      {advantage && (
        <Section className="bg-neutral-50">
          <div className="grid gap-10 lg:grid-cols-[1fr_1.4fr] lg:gap-20">
            <Reveal>
              <p className="mb-3 text-xs font-semibold tracking-[0.2em] uppercase text-brand">DTSS advantage</p>
              <h2 className="text-3xl font-semibold leading-tight tracking-tight md:text-5xl">{advantage.title}</h2>
              {advantage.description && (
                <p className="mt-4 text-base leading-relaxed text-ink/70 md:text-lg">{advantage.description}</p>
              )}
            </Reveal>
            <Reveal delay={120}>
              <CheckList items={advantage.items} columns={2} />
            </Reveal>
          </div>
        </Section>
      )}

      <Section id="solutions">
        <SectionHeader
          eyebrow="Specialised solutions"
          title={`How Does DTSS Address Specialised Manufacturing Needs?`}
          description="Each programme comes with its own SOPs, machines, chemicals and checklists — scoped to your site."
        />
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {solutions.map((solution, index) => (
            <Reveal
              as="article"
              key={solution.title}
              delay={index * 60}
              className="group flex flex-col overflow-hidden rounded-xl border border-ink/10 bg-white transition-all duration-300 hover:-translate-y-1 hover:border-brand hover:shadow-[0_20px_50px_-30px_rgba(11,17,32,0.45)]"
            >
              <div className="aspect-[16/10] overflow-hidden">
                <img
                  src={solution.image}
                  alt={solution.title}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <div className="flex flex-1 flex-col gap-3 p-6">
                <h3 className="text-lg font-semibold leading-snug">{solution.title}</h3>
                <p className="text-sm leading-relaxed text-ink/70">{solution.description}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </Section>

      {expertise && (
        <ListBlock
          eyebrow="Our expertise"
          title={expertise.title}
          items={expertise.items}
          className="border-t border-ink/10 bg-neutral-50"
        />
      )}

      {caseStudy && (
        <Section>
          <Reveal className="grid items-stretch gap-0 overflow-hidden rounded-2xl border border-ink/10 bg-white lg:grid-cols-2">
            <div className="group overflow-hidden">
              <img
                src={caseStudy.image}
                alt={caseStudy.title}
                loading="lazy"
                className="h-full min-h-72 w-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
            </div>
            <div className="flex flex-col justify-center gap-4 p-8 md:p-12">
              <p className="text-xs font-semibold tracking-[0.2em] uppercase text-brand-dark">Case study</p>
              <h2 className="text-2xl font-semibold leading-tight tracking-tight md:text-4xl">{caseStudy.title}</h2>
              <p className="text-base leading-relaxed text-ink/70">{caseStudy.description}</p>
              <SmartLink
                href={caseStudy.href || frontend_paths.CASE_STUDIES}
                className="mt-2 inline-flex items-center gap-1 text-sm font-semibold hover:text-brand-dark"
              >
                {caseStudy.href ? "Read the case study" : "All case studies"} <ArrowUpRight className="size-4" />
              </SmartLink>
            </div>
          </Reveal>
        </Section>
      )}

      {clientsLogo && (
        <Section className="bg-neutral-50">
          <SectionHeader
            eyebrow="Our clients"
            title={clients?.title || `Trusted by leading ${name.toLowerCase()} organisations.`}
            description={clients?.description}
            align="center"
          />
          <Reveal className="overflow-hidden rounded-xl border border-ink/10 bg-white p-6">
            <img src={clientsLogo} alt={`${name} clients of DTSS`} loading="lazy" className="mx-auto w-full max-w-5xl object-contain" />
          </Reveal>
        </Section>
      )}

      {linkedServices.length > 0 && (
        <Section className="border-t border-ink/10">
          <SectionHeader
            eyebrow="Service lines"
            title={`The services we run on ${name.toLowerCase()} sites.`}
            description="Each delivered by its own trained team, under one contract and one point of contact."
          />
          <div className="grid gap-px overflow-hidden rounded-xl border border-ink/10 bg-ink/10 sm:grid-cols-2 lg:grid-cols-3">
            {linkedServices.map((item, index) => (
              <Reveal key={item.slug} delay={index * 40}>
                <SmartLink
                  href={servicePath(item.slug)}
                  className="group flex h-full flex-col items-start gap-3 bg-white p-6 transition-colors hover:bg-brand/10"
                >
                  <IconBadge src={item.icon} size="sm" />
                  <span className="text-sm font-semibold leading-snug">{item.name}</span>
                  <span className="text-sm leading-relaxed text-ink/65">{item.short}</span>
                  <span className="mt-auto inline-flex items-center gap-1 pt-2 text-sm font-semibold text-brand-dark">
                    Read more
                    <ArrowUpRight className="size-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                  </span>
                </SmartLink>
              </Reveal>
            ))}
          </div>
        </Section>
      )}

      <Section className="border-t border-ink/10">
        <SectionHeader eyebrow="More industries" title="Other practices." />
        <div className="grid gap-6 md:grid-cols-3">
          {otherIndustries.map((item) => (
            <ImageCard
              key={item.slug}
              image={item.cardImage}
              tag={item.name}
              title={item.cardTitle}
              description={item.cardDescription}
              href={industryPath(item.slug)}
              linkLabel="Explore practice"
            />
          ))}
        </div>
      </Section>

      <CtaBand {...(closing || {})} />
    </>
  );
};

export default IndustryPage;
