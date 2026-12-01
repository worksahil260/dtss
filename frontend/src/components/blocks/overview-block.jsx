import CheckList from "@/components/common/check-list";
import IconBadge from "@/components/common/icon-badge";
import Reveal from "@/components/common/reveal";
import Section from "@/components/common/section";
import { cn } from "@/lib/utils";

// editorial overview: heading on the left, body copy on the right (used for the
// "overview" section that opens every ifm 2.0 and service page)
const OverviewBlock = ({
  eyebrow,
  title,
  paragraphs = [],
  listTitle,
  list = [],
  icon,
  className,
}) => {
  return (
    <Section className={className}>
      <div className="grid gap-10 lg:grid-cols-[1fr_1.3fr] lg:gap-20">
        <Reveal className="group">
          {icon && <IconBadge src={icon} size="lg" className="mb-5" />}
          {eyebrow && (
            <p className="mb-3 text-xs font-semibold tracking-[0.2em] uppercase text-brand">{eyebrow}</p>
          )}
          <h2 className="text-3xl font-semibold leading-tight tracking-tight md:text-4xl">{title}</h2>
        </Reveal>
        <Reveal delay={120}>
          <div className="flex flex-col gap-4 text-base leading-relaxed text-ink/70 md:text-lg">
            {paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
          {list.length > 0 && (
            <div className={cn("mt-8 border-t border-ink/10 pt-8")}>
              {listTitle && <h3 className="mb-4 text-lg font-semibold">{listTitle}</h3>}
              <CheckList items={list} columns={list.length > 5 ? 2 : 1} />
            </div>
          )}
        </Reveal>
      </div>
    </Section>
  );
};

export default OverviewBlock;
