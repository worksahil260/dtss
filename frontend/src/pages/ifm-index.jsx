import CtaBand from "@/components/common/cta-band";
import ImageCard from "@/components/common/image-card";
import PageHero from "@/components/common/page-hero";
import Reveal from "@/components/common/reveal";
import Section from "@/components/common/section";
import { ifmPath } from "@/config/frontend-route-paths";
import { ifmPages } from "@/config/ifm-data";
import siteImage from "@/utils/site-image";

const IfmIndexPage = () => {
  return (
    <>
      <PageHero
        eyebrow="IFM 2.0"
        title="How Does DTSS Reduce Costs and Improve Operational Control?"
        description="Mechanisation lowers cost and variance. Digitisation makes it visible. ESG, compliance and flexible commercial models come standard with every DTSS contract."
        breadcrumbs={[{ label: "IFM 2.0" }]}
        image={siteImage("ifm-2-0/ifm-index.jpg")}
        imageAlt="Robotic cleaning by DTSS"
      />
      <Section className="bg-neutral-50">
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {ifmPages.map((page, index) => (
            <Reveal key={page.slug} delay={index * 60} className="h-full">
              <ImageCard
                image={page.banner}
                tag={page.eyebrow}
                title={page.name}
                description={page.description}
                href={ifmPath(page.slug)}
              />
            </Reveal>
          ))}
        </div>
      </Section>
      <CtaBand />
    </>
  );
};

export default IfmIndexPage;
