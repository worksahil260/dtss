import ArrowLink from "@/components/common/arrow-link";
import IconBadge from "@/components/common/icon-badge";
import Reveal from "@/components/common/reveal";
import Section from "@/components/common/section";
import SectionHeader from "@/components/common/section-header";
import { cn } from "@/lib/utils";

// bordered card grid (icon / image optional), mirrors the home programmes section
const CardsBlock = ({ eyebrow, title, description, items = [], columns = 3, className, action }) => {
  return (
    <Section className={className}>
      <SectionHeader eyebrow={eyebrow} title={title} description={description} action={action} />
      <div
        className={cn(
          "grid gap-6 md:grid-cols-2",
          columns === 3 && "lg:grid-cols-3",
          columns === 4 && "lg:grid-cols-4"
        )}
      >
        {items.map((item, index) => (
          <Reveal
            as="article"
            key={item.title}
            delay={index * 60}
            className="group flex flex-col gap-4 rounded-xl border border-ink/10 bg-white p-7 transition-all duration-300 hover:-translate-y-1 hover:border-brand hover:shadow-[0_20px_50px_-30px_rgba(11,17,32,0.45)]"
          >
            {item.icon && <IconBadge src={item.icon} />}
            {!item.icon && (
              <span className="text-xs font-semibold text-ink/40">{String(index + 1).padStart(2, "0")}</span>
            )}
            <h3 className="text-xl font-semibold">{item.title}</h3>
            <p className="text-sm leading-relaxed text-ink/70">{item.description}</p>
            {item.href && <ArrowLink href={item.href} label={item.linkLabel || "Explore"} className="mt-auto pt-2" />}
          </Reveal>
        ))}
      </div>
    </Section>
  );
};

export default CardsBlock;
