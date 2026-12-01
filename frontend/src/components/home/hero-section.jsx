import CtaButton from "@/components/common/cta-button";
import Section from "@/components/common/section";
import { heroData } from "@/config/home-data";

const HeroSection = () => {
  const { eyebrow, title, subheadline, description, primaryCta, secondaryCta, image, imageAlt } = heroData;

  return (
    <Section className="pt-12 md:pt-16">
      <div className="grid items-center gap-12 lg:grid-cols-2">
        <div className="animate-in fade-in slide-in-from-bottom-4 duration-700">
          <p className="mb-4 text-xs font-semibold tracking-[0.2em] uppercase text-brand-dark">
            {eyebrow}
          </p>
          <h1 className="text-4xl font-semibold leading-[1.05] tracking-tight md:text-6xl">
            {title.before}
            <span className="text-brand">{title.highlight}</span>
            {title.after}
          </h1>
          {subheadline && (
            <p className="mt-5 text-lg font-semibold tracking-tight md:text-xl">{subheadline}</p>
          )}
          <p className="mt-4 max-w-xl text-base leading-relaxed text-ink/70 md:text-lg">
            {description}
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <CtaButton {...primaryCta} />
            <CtaButton {...secondaryCta} variant="outline" />
          </div>
        </div>

        <div className="group animate-in fade-in slide-in-from-right-6 overflow-hidden rounded-2xl duration-700 delay-150">
          <img
            src={image}
            alt={imageAlt}
            className="aspect-[5/4] w-full object-cover transition-transform duration-[1200ms] group-hover:scale-105"
          />
        </div>
      </div>
    </Section>
  );
};

export default HeroSection;
