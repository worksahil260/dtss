import Reveal from "@/components/common/reveal";
import Section from "@/components/common/section";
import SectionHeader from "@/components/common/section-header";
import { outcomesSection } from "@/config/home-data";

const OutcomesSection = () => {
  const { eyebrow, title, description, items } = outcomesSection;

  return (
    <Section id="outcomes">
      <SectionHeader eyebrow={eyebrow} title={title} description={description} />
      <div className="grid gap-px overflow-hidden rounded-xl border border-ink/10 bg-ink/10 md:grid-cols-2 lg:grid-cols-4">
        {items.map((outcome, index) => (
          <Reveal
            key={outcome.letter}
            delay={index * 80}
            className="group flex flex-col gap-4 bg-white p-8 transition-colors hover:bg-brand/5"
          >
            <span className="text-6xl font-bold leading-none text-brand transition-transform duration-300 group-hover:-translate-y-1 md:text-7xl">
              {outcome.letter}
            </span>
            <h3 className="text-xl font-semibold">{outcome.title}</h3>
            <p className="text-sm leading-relaxed text-ink/70">{outcome.description}</p>
          </Reveal>
        ))}
      </div>
    </Section>
  );
};

export default OutcomesSection;
