import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";
import CtaBand from "@/components/common/cta-band";
import PageHero from "@/components/common/page-hero";
import Reveal from "@/components/common/reveal";
import Section from "@/components/common/section";
import { caseStudyPath } from "@/config/frontend-route-paths";
import { caseStudies as staticCaseStudies, caseStudiesIndex } from "@/config/resources-data";
import usePublicContent from "@/hooks/use-public-content";
import { toList, toCaseStudy } from "@/lib/content-shape";
import { caseStudiesApi } from "@/services";

// image card with gradient overlay — same treatment as the home case studies section
export const CaseStudyCard = ({ caseStudy, delay = 0 }) => (
  <Reveal delay={delay}>
    <Link to={caseStudyPath(caseStudy.slug)} className="group relative block aspect-[4/3] overflow-hidden rounded-xl">
      <img
        src={caseStudy.image}
        alt={caseStudy.title}
        loading="lazy"
        className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-ink/90 via-ink/30 to-transparent" />
      <div className="absolute inset-x-0 bottom-0 flex flex-col gap-2 p-6 text-white">
        <span className="text-xs font-semibold tracking-[0.15em] uppercase text-brand">{caseStudy.sector}</span>
        <h3 className="flex items-end justify-between gap-3 text-lg font-semibold leading-snug">
          {caseStudy.title}
          <ArrowUpRight className="size-5 shrink-0 transition-transform group-hover:-translate-y-1 group-hover:translate-x-1" />
        </h3>
      </div>
    </Link>
  </Reveal>
);

const CaseStudiesPage = () => {
  // Prerendered from the static copy, then refreshed from the API — same
  // pattern as the blog index, see hooks/use-public-content.js.
  const { data: studies } = usePublicContent(
    async () => toList(await caseStudiesApi.publicList({ limit: 100 }), toCaseStudy),
    staticCaseStudies
  );

  return (
    <>
      <PageHero
        eyebrow={caseStudiesIndex.eyebrow}
        title={caseStudiesIndex.title}
        description={caseStudiesIndex.description}
        breadcrumbs={[{ label: "Case studies" }]}
        image={caseStudiesIndex.banner}
        imageAlt="DTSS case studies"
      />
      <Section className="bg-neutral-50">
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {studies.map((caseStudy, index) => (
            <CaseStudyCard key={caseStudy.slug} caseStudy={caseStudy} delay={index * 60} />
          ))}
        </div>
      </Section>
      <CtaBand />
    </>
  );
};

export default CaseStudiesPage;
