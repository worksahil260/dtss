import CtaButton from "@/components/common/cta-button";
import ImageCard from "@/components/common/image-card";
import Reveal from "@/components/common/reveal";
import Section from "@/components/common/section";
import SectionHeader from "@/components/common/section-header";
import { resourcesSection } from "@/config/home-data";

const ResourcesSection = () => {
  const { eyebrow, title, description, items, cta } = resourcesSection;

  return (
    <Section id="resources" className="bg-neutral-50">
      <SectionHeader
        eyebrow={eyebrow}
        title={title}
        description={description}
        action={cta && <CtaButton {...cta} variant="outline" />}
      />
      <div className="grid gap-6 md:grid-cols-3">
        {items.map((resource, index) => (
          <Reveal key={resource.title} delay={index * 60} className="h-full">
            <ImageCard
              image={resource.image}
              tag={resource.type}
              title={resource.title}
              description={resource.description}
              linkLabel={resource.action}
              href={resource.href}
            />
          </Reveal>
        ))}
      </div>
    </Section>
  );
};

export default ResourcesSection;
