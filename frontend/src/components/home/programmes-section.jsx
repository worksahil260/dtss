import ArrowLink from "@/components/common/arrow-link";
import CtaButton from "@/components/common/cta-button";
import Reveal from "@/components/common/reveal";
import Section from "@/components/common/section";
import SectionHeader from "@/components/common/section-header";
import { programmesSection } from "@/config/home-data";

const ProgrammesSection = () => {
  const { eyebrow, title, description, items, cta } = programmesSection;

  return (
    <Section id="solutions">
      <SectionHeader
        eyebrow={eyebrow}
        title={title}
        description={description}
        action={cta && <CtaButton {...cta} variant="outline" />}
      />
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {items.map(({ icon: Icon, ...programme }, index) => (
          <Reveal
            as="article"
            key={programme.title}
            delay={index * 60}
            className="group flex flex-col gap-4 rounded-xl border border-ink/10 p-7 transition-all duration-300 hover:-translate-y-1 hover:border-brand hover:shadow-[0_20px_50px_-30px_rgba(11,17,32,0.45)]"
          >
            <span className="flex size-11 items-center justify-center rounded-lg bg-brand/15 text-brand-dark transition-transform duration-300 group-hover:scale-110">
              <Icon className="size-5" />
            </span>
            <h3 className="text-xl font-semibold">{programme.title}</h3>
            <p className="text-sm leading-relaxed text-ink/70">{programme.description}</p>
            <div className="mt-auto flex items-center justify-between pt-2">
              <span className="text-xs font-medium text-ink/50">{programme.tag}</span>
              <ArrowLink href={programme.href} label="Details" />
            </div>
          </Reveal>
        ))}
      </div>
    </Section>
  );
};

export default ProgrammesSection;
