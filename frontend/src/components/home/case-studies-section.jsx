import { ArrowUpRight } from "lucide-react";
import CtaButton from "@/components/common/cta-button";
import Reveal from "@/components/common/reveal";
import Section from "@/components/common/section";
import SectionHeader from "@/components/common/section-header";
import SmartLink from "@/components/common/smart-link";
import { caseStudiesSection } from "@/config/home-data";

const CaseStudiesSection = () => {
  const { eyebrow, title, description, items, cta } = caseStudiesSection;

  return (
    <Section id="case-studies" className="bg-neutral-50">
      <SectionHeader
        eyebrow={eyebrow}
        title={title}
        description={description}
        action={<CtaButton {...cta} variant="outline" />}
      />
      <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {items.map((caseStudy, index) => (
          <Reveal key={caseStudy.title} delay={index * 60}>
            <SmartLink href={caseStudy.href} className="group relative block aspect-[4/3] overflow-hidden rounded-xl">
              <img
                src={caseStudy.image}
                alt={caseStudy.title}
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ink/90 via-ink/30 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 flex flex-col gap-2 p-6 text-white">
                <span className="text-xs font-semibold tracking-[0.15em] uppercase text-brand">
                  {caseStudy.sector}
                </span>
                <h3 className="flex items-end justify-between gap-3 text-lg font-semibold leading-snug">
                  {caseStudy.title}
                  <ArrowUpRight className="size-5 shrink-0 transition-transform group-hover:-translate-y-1 group-hover:translate-x-1" />
                </h3>
              </div>
            </SmartLink>
          </Reveal>
        ))}
      </div>
    </Section>
  );
};

export default CaseStudiesSection;
