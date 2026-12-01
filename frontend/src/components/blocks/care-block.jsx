import Reveal from "@/components/common/reveal";
import Section from "@/components/common/section";
import SectionHeader from "@/components/common/section-header";

// the four care pillars (compliance, assurance, reliability, efficiency) explained
// in the context of the page it sits on — closes every ifm 2.0 page
const CareBlock = ({ eyebrow = "DTSS CARE", title, description, items = [] }) => {
  return (
    <Section dark>
      <SectionHeader eyebrow={eyebrow} title={title} description={description} />
      <div className="grid gap-px overflow-hidden rounded-xl border border-white/10 bg-white/10 sm:grid-cols-2 lg:grid-cols-4">
        {items.map((item, index) => (
          <Reveal
            key={item.title}
            delay={index * 80}
            className="flex flex-col gap-4 bg-ink p-7 transition-colors hover:bg-ink-muted"
          >
            <span className="flex size-12 items-center justify-center rounded-lg bg-brand text-xl font-semibold text-ink">
              {item.letter}
            </span>
            <div>
              <h3 className="text-lg font-semibold">{item.title}</h3>
              {item.subtitle && <p className="mt-1 text-sm font-medium text-brand">{item.subtitle}</p>}
            </div>
            <p className="text-sm leading-relaxed text-white/65">{item.description}</p>
          </Reveal>
        ))}
      </div>
    </Section>
  );
};

export default CareBlock;
