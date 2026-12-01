import { Navigate, useParams } from "react-router-dom";
import { ArrowRight, Check } from "lucide-react";
import CtaBand from "@/components/common/cta-band";
import PageHero from "@/components/common/page-hero";
import Reveal from "@/components/common/reveal";
import Section from "@/components/common/section";
import SectionHeader from "@/components/common/section-header";
import frontend_paths from "@/config/frontend-route-paths";
import { caseStudies, getCaseStudy } from "@/config/resources-data";
import { CaseStudyCard } from "./case-studies";

const CaseStudyPage = () => {
  const { slug } = useParams();
  const caseStudy = getCaseStudy(slug);

  if (!caseStudy) return <Navigate to={frontend_paths.CASE_STUDIES} replace />;

  const { title, sector, image, summary, keyDetails, scope, transformations } = caseStudy;
  const others = caseStudies.filter((item) => item.slug !== slug).slice(0, 3);

  return (
    <>
      <PageHero
        eyebrow={`Case study · ${sector}`}
        title={title}
        description={summary}
        breadcrumbs={[{ label: "Case studies", href: frontend_paths.CASE_STUDIES }, { label: sector }]}
        image={image}
        imageAlt={title}
      />

      <Section>
        <div className="grid gap-12 lg:grid-cols-[1fr_1.4fr] lg:gap-20">
          <Reveal>
            <p className="mb-3 text-xs font-semibold tracking-[0.2em] uppercase text-brand">Key details</p>
            <h2 className="text-3xl font-semibold leading-tight tracking-tight md:text-4xl">The site at a glance.</h2>
            <dl className="mt-8 grid grid-cols-1 gap-px overflow-hidden rounded-xl border border-ink/10 bg-ink/10 sm:grid-cols-3 lg:grid-cols-1">
              {keyDetails.map((detail) => (
                <div key={detail.label} className="bg-white p-6">
                  <dt className="text-sm text-ink/60">{detail.label}</dt>
                  <dd className="mt-1 text-2xl font-semibold tracking-tight md:text-3xl">{detail.value}</dd>
                </div>
              ))}
            </dl>
          </Reveal>
          <Reveal delay={120}>
            <p className="mb-3 text-xs font-semibold tracking-[0.2em] uppercase text-brand">Scope of services</p>
            <h2 className="text-3xl font-semibold leading-tight tracking-tight md:text-4xl">What DTSS delivers on site.</h2>
            <ul className="mt-8 divide-y divide-ink/10 border-y border-ink/10">
              {scope.map((item) => (
                <li key={item.title} className="grid gap-2 py-5 sm:grid-cols-[200px_1fr]">
                  <h3 className="text-base font-semibold">{item.title}</h3>
                  <p className="text-sm leading-relaxed text-ink/70">{item.description}</p>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </Section>

      <Section className="bg-neutral-50">
        <SectionHeader
          eyebrow="Transformation"
          title="Challenge, solution, value created."
          description="Each row is one problem the client brought to us, what we did about it and what changed."
        />
        <div className="flex flex-col gap-4">
          {transformations.map((row, index) => (
            <Reveal
              key={row.challenge}
              delay={index * 60}
              className="grid gap-6 rounded-xl border border-ink/10 bg-white p-6 transition-colors hover:border-brand md:grid-cols-[1fr_auto_1.2fr_auto_1.2fr] md:items-center md:gap-8 md:p-8"
            >
              <div>
                <p className="mb-2 text-xs font-semibold tracking-[0.15em] uppercase text-ink/45">Client challenge</p>
                <h3 className="text-lg font-semibold leading-snug">{row.challenge}</h3>
              </div>
              <ArrowRight className="hidden size-5 text-brand md:block" />
              <div>
                <p className="mb-2 text-xs font-semibold tracking-[0.15em] uppercase text-ink/45">Our solution</p>
                <p className="text-sm leading-relaxed text-ink/80 md:text-base">{row.solution}</p>
              </div>
              <ArrowRight className="hidden size-5 text-brand md:block" />
              <div>
                <p className="mb-2 text-xs font-semibold tracking-[0.15em] uppercase text-ink/45">Value created</p>
                <ul className="flex flex-col gap-1.5">
                  {row.value.map((value) => (
                    <li key={value} className="flex items-start gap-2 text-sm">
                      <span className="mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full bg-brand/20 text-brand-dark">
                        <Check className="size-3" />
                      </span>
                      {value}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>
      </Section>

      <Section>
        <SectionHeader eyebrow="More case studies" title="Other transformations." />
        <div className="grid gap-5 md:grid-cols-3">
          {others.map((item, index) => (
            <CaseStudyCard key={item.slug} caseStudy={item} delay={index * 60} />
          ))}
        </div>
      </Section>

      <CtaBand />
    </>
  );
};

export default CaseStudyPage;
