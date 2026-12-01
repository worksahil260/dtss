import CtaButton from "@/components/common/cta-button";
import Reveal from "@/components/common/reveal";
import Section from "@/components/common/section";
import { careersSection } from "@/config/home-data";

const CareersSection = () => {
  const { eyebrow, title, description, primaryCta, secondaryCta } = careersSection;

  return (
    <Section id="careers" dark>
      <Reveal className="grid items-center gap-8 lg:grid-cols-[1.5fr_1fr]">
        <div>
          <p className="mb-3 text-xs font-semibold tracking-[0.2em] uppercase text-brand">
            {eyebrow}
          </p>
          <h2 className="text-3xl font-semibold leading-tight tracking-tight md:text-5xl">
            {title}
          </h2>
          <p className="mt-4 max-w-xl text-base leading-relaxed text-white/70 md:text-lg">
            {description}
          </p>
        </div>
        <div className="flex flex-wrap gap-3 lg:justify-end">
          <CtaButton {...primaryCta} />
          <CtaButton {...secondaryCta} variant="outline-light" withIcon={false} />
        </div>
      </Reveal>
    </Section>
  );
};

export default CareersSection;
