import { Check } from "lucide-react";
import IconBadge from "@/components/common/icon-badge";
import Reveal from "@/components/common/reveal";
import Section from "@/components/common/section";
import SectionHeader from "@/components/common/section-header";

// three commercial-model columns (mirrors the home commercial models section)
const ModelsBlock = ({ eyebrow, title, description, items = [], note }) => {
  return (
    <Section className="bg-neutral-50">
      <SectionHeader eyebrow={eyebrow} title={title} description={description} />
      <div className="grid gap-6 lg:grid-cols-3">
        {items.map((model, index) => (
          <Reveal
            key={model.title}
            delay={index * 100}
            className="flex flex-col gap-5 rounded-xl border border-ink/10 bg-white p-8 transition-all duration-300 hover:-translate-y-1 hover:border-brand"
          >
            <div className="flex items-center gap-4">
              {model.icon && <IconBadge src={model.icon} className="rounded-full" />}
              <h3 className="text-xl font-semibold">{model.title}</h3>
            </div>
            {model.description && (
              <p className="text-sm leading-relaxed text-ink/70">{model.description}</p>
            )}
            <ul className="flex flex-col gap-3">
              {(model.points || []).map((point) => (
                <li key={point} className="flex items-start gap-3 text-sm leading-relaxed text-ink/75">
                  <span className="mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full bg-brand/20 text-brand-dark">
                    <Check className="size-3" />
                  </span>
                  {point}
                </li>
              ))}
            </ul>
            {model.note && (
              <p className="mt-auto border-t border-ink/10 pt-5 text-sm font-semibold">{model.note}</p>
            )}
          </Reveal>
        ))}
      </div>
      {note && <p className="mt-8 text-sm text-ink/60">{note}</p>}
    </Section>
  );
};

export default ModelsBlock;
