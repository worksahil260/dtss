import { ArrowUpRight } from "lucide-react";
import CtaButton from "@/components/common/cta-button";
import Reveal from "@/components/common/reveal";
import Section from "@/components/common/section";
import SectionHeader from "@/components/common/section-header";
import SmartLink from "@/components/common/smart-link";
import { technologySection } from "@/config/home-data";

const TechnologySection = () => {
  const { eyebrow, title, description, image, imageAlt, items, cta } = technologySection;

  return (
    <Section id="technology" className="bg-neutral-50">
      <SectionHeader
        eyebrow={eyebrow}
        title={title}
        description={description}
        action={cta && <CtaButton {...cta} variant="outline" />}
      />
      <div className="grid gap-10 lg:grid-cols-2 lg:gap-16">
        <Reveal className="group overflow-hidden rounded-2xl">
          <img
            src={image}
            alt={imageAlt}
            loading="lazy"
            className="h-full w-full object-contain transition-transform duration-700 group-hover:scale-105"
          />
        </Reveal>
        <ul className="divide-y divide-ink/10">
          {items.map((item, index) => (
            <Reveal as="li" key={item.title} delay={index * 60}>
              <SmartLink
                href={item.href || "#"}
                className="group grid gap-2 py-6 transition-colors hover:text-brand-dark sm:grid-cols-[180px_1fr]"
              >
                <h3 className="flex items-center gap-1.5 text-lg font-semibold">
                  {item.title}
                  <ArrowUpRight className="size-4 opacity-0 transition-all group-hover:translate-x-0.5 group-hover:opacity-100" />
                </h3>
                <p className="text-sm leading-relaxed text-ink/70">{item.description}</p>
              </SmartLink>
            </Reveal>
          ))}
        </ul>
      </div>
    </Section>
  );
};

export default TechnologySection;
