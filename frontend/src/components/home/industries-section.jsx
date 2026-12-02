import CtaButton from "@/components/common/cta-button";
import ImageCard from "@/components/common/image-card";
import Reveal from "@/components/common/reveal";
import Section from "@/components/common/section";
import SectionHeader from "@/components/common/section-header";
import { industriesSection } from "@/config/home-data";

const IndustriesSection = () => {
  const { eyebrow, title, description, items, cta } = industriesSection;

  return (
    <Section id="industries" className="bg-neutral-50">
      <SectionHeader
        eyebrow={eyebrow}
        title={title}
        description={description}
        action={cta && <CtaButton {...cta} variant="outline" />}
      />
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {items.map((industry, index) => (
          <Reveal key={industry.title} delay={index * 60} className="h-full">
            <ImageCard {...industry} linkLabel="Explore practice" />
          </Reveal>
        ))}
      </div>
    </Section>
  );
};

export default IndustriesSection;
