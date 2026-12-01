import CheckList from "@/components/common/check-list";
import Reveal from "@/components/common/reveal";
import Section from "@/components/common/section";
import { whyDtssSection } from "@/config/home-data";

const WhyDtssSection = () => {
  const { eyebrow, title, description, items, image, imageAlt } = whyDtssSection;

  return (
    <Section id="why-dtss" className="bg-neutral-50">
      <div className="grid gap-12 lg:grid-cols-[1fr_1.2fr] lg:gap-20">
        <Reveal>
          <p className="mb-3 text-xs font-semibold tracking-[0.2em] uppercase text-brand">{eyebrow}</p>
          <h2 className="text-3xl font-semibold leading-tight tracking-tight md:text-5xl">{title}</h2>
          <p className="mt-4 text-base leading-relaxed text-ink/70 md:text-lg">{description}</p>
          {image && (
            <div className="mt-8 hidden overflow-hidden rounded-2xl lg:block">
              <img src={image} alt={imageAlt} loading="lazy" className="aspect-[16/9] w-full object-cover" />
            </div>
          )}
        </Reveal>
        <Reveal delay={120} className="rounded-2xl border border-ink/10 bg-white p-8 md:p-10">
          <CheckList items={items} columns={2} />
        </Reveal>
      </div>
    </Section>
  );
};

export default WhyDtssSection;
