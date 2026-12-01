import { Check } from "lucide-react";
import CtaButton from "@/components/common/cta-button";
import Reveal from "@/components/common/reveal";
import Section from "@/components/common/section";
import SectionHeader from "@/components/common/section-header";
import { commercialModelsSection } from "@/config/home-data";

const CommercialModelsSection = () => {
  const { eyebrow, title, description, items, note, cta } = commercialModelsSection;

  return (
    <Section id="commercial-models" className="bg-neutral-50">
      <SectionHeader
        eyebrow={eyebrow}
        title={title}
        description={description}
        action={cta && <CtaButton {...cta} variant="outline" />}
      />
      <div className="grid gap-6 lg:grid-cols-3">
        {items.map((model, index) => (
          <Reveal
            as="article"
            key={model.title}
            delay={index * 100}
            className="flex flex-col gap-5 rounded-xl border border-ink/10 bg-white p-8 transition-all duration-300 hover:-translate-y-1 hover:border-brand"
          >
            <h3 className="text-2xl font-semibold">{model.title}</h3>
            <p className="text-sm leading-relaxed text-ink/70">{model.description}</p>
            <ul className="mt-auto flex flex-col gap-2.5 border-t border-ink/10 pt-5">
              {model.points.map((point) => (
                <li key={point} className="flex items-center gap-2 text-sm">
                  <Check className="size-4 text-brand-dark" /> {point}
                </li>
              ))}
            </ul>
          </Reveal>
        ))}
      </div>
      <p className="mt-8 max-w-3xl text-sm leading-relaxed text-ink/60">{note}</p>
    </Section>
  );
};

export default CommercialModelsSection;
