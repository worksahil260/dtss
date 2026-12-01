import CheckList from "@/components/common/check-list";
import Reveal from "@/components/common/reveal";
import Section from "@/components/common/section";
import SectionHeader from "@/components/common/section-header";
import { cn } from "@/lib/utils";

// columns of themed bullet lists (used for the esg focus areas: environmental, social, governance)
const PillarsBlock = ({ eyebrow, title, description, items = [], className }) => {
  return (
    <Section className={cn("bg-neutral-50", className)}>
      <SectionHeader eyebrow={eyebrow} title={title} description={description} />
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {items.map((item, index) => (
          <Reveal
            as="article"
            key={item.title}
            delay={index * 80}
            className="flex flex-col gap-5 rounded-xl border border-ink/10 bg-white p-8 transition-all duration-300 hover:-translate-y-1 hover:border-brand"
          >
            <div>
              <span className="text-xs font-semibold text-ink/40">{String(index + 1).padStart(2, "0")}</span>
              <h3 className="mt-2 text-xl font-semibold">{item.title}</h3>
              {item.subtitle && <p className="mt-1 text-sm font-medium text-brand-dark">{item.subtitle}</p>}
            </div>
            <CheckList items={item.list} className="border-t border-ink/10 pt-5" />
          </Reveal>
        ))}
      </div>
    </Section>
  );
};

export default PillarsBlock;
