import CtaBand from "@/components/common/cta-band";
import ImageCard from "@/components/common/image-card";
import PageHero from "@/components/common/page-hero";
import Reveal from "@/components/common/reveal";
import Section from "@/components/common/section";
import { industryPath } from "@/config/frontend-route-paths";
import { industries, industriesIndex } from "@/config/industries-data";
import siteImage from "@/utils/site-image";

const IndustriesPage = () => {
  return (
    <>
      <PageHero
        eyebrow={industriesIndex.eyebrow}
        title={industriesIndex.title}
        description={industriesIndex.description}
        breadcrumbs={[{ label: "Industries" }]}
        image={siteImage("industries/industries-index.jpg")}
        imageAlt="DTSS on site"
      />
      <Section className="bg-neutral-50">
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {industries.map((industry, index) => (
            <Reveal key={industry.slug} delay={index * 60} className="h-full">
              <ImageCard
                image={industry.cardImage}
                tag={industry.name}
                title={industry.cardTitle}
                description={industry.cardDescription}
                href={industryPath(industry.slug)}
                linkLabel="Explore practice"
              />
            </Reveal>
          ))}
        </div>
      </Section>
      <CtaBand />
    </>
  );
};

export default IndustriesPage;
