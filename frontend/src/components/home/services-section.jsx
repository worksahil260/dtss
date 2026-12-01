import ArrowLink from "@/components/common/arrow-link";
import CtaButton from "@/components/common/cta-button";
import IconBadge from "@/components/common/icon-badge";
import Reveal from "@/components/common/reveal";
import Section from "@/components/common/section";
import SectionHeader from "@/components/common/section-header";
import { servicesSection } from "@/config/home-data";

const ServicesSection = () => {
  const { eyebrow, title, description, items, cta } = servicesSection;

  return (
    <Section id="services" className="bg-neutral-50">
      <SectionHeader eyebrow={eyebrow} title={title} description={description} />
      <div className="grid gap-px overflow-hidden rounded-xl border border-ink/10 bg-ink/10 sm:grid-cols-2 lg:grid-cols-4">
        {items.map((service, index) => (
          <Reveal
            key={service.title}
            delay={index * 40}
            className="group flex flex-col gap-3 bg-white p-6 transition-colors hover:bg-brand/5"
          >
            <IconBadge src={service.icon} size="sm" />
            <h3 className="text-lg font-semibold">{service.title}</h3>
            <p className="text-sm leading-relaxed text-ink/70">{service.description}</p>
            <ArrowLink href={service.href} className="mt-auto pt-2" />
          </Reveal>
        ))}

        {/* last tile: audit call-to-action */}
        <Reveal delay={items.length * 40} className="flex flex-col gap-3 bg-brand p-6 text-ink">
          <h3 className="text-lg font-semibold">{cta.title}</h3>
          <p className="text-sm leading-relaxed text-ink/80">{cta.description}</p>
          <CtaButton href={cta.href} label={cta.label} variant="dark" className="mt-auto" />
        </Reveal>
      </div>
    </Section>
  );
};

export default ServicesSection;
