import Reveal from "@/components/common/reveal";
import Section from "@/components/common/section";
import SectionHeader from "@/components/common/section-header";
import SmartLink from "@/components/common/smart-link";
import { sectorsSection } from "@/config/home-data";

const SectorsSection = () => {
  const { eyebrow, title, items } = sectorsSection;

  return (
    <Section id="sectors">
      <SectionHeader eyebrow={eyebrow} title={title} align="center" />
      <div className="grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-ink/10 bg-ink/10 md:grid-cols-4">
        {items.map(({ icon: Icon, name, href }, index) => (
          <Reveal key={name} delay={index * 40}>
            <SmartLink
              href={href || "#"}
              className="group flex h-full flex-col items-center gap-3 bg-white px-4 py-8 text-center transition-colors hover:bg-brand/10"
            >
              <Icon
                className="size-7 text-ink/70 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:text-brand-dark"
                strokeWidth={1.5}
              />
              <span className="text-sm font-medium">{name}</span>
            </SmartLink>
          </Reveal>
        ))}
      </div>
    </Section>
  );
};

export default SectorsSection;
