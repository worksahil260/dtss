import { Navigate, useParams } from "react-router-dom";
import BlockRenderer from "@/components/blocks/block-renderer";
import CtaBand from "@/components/common/cta-band";
import IconBadge from "@/components/common/icon-badge";
import ImageCard from "@/components/common/image-card";
import PageHero from "@/components/common/page-hero";
import Reveal from "@/components/common/reveal";
import Section from "@/components/common/section";
import SectionHeader from "@/components/common/section-header";
import SmartLink from "@/components/common/smart-link";
import frontend_paths, { industryPath, servicePath } from "@/config/frontend-route-paths";
import { industries } from "@/config/industries-data";
import { getService, serviceStats, services } from "@/config/services-data";

const ServicePage = () => {
  const { slug } = useParams();
  const service = getService(slug);

  if (!service) return <Navigate to={frontend_paths.SERVICES} replace />;

  const { name, title, subcopy, banner, icon, heroCta, blocks, closing } = service;
  const otherServices = services.filter((item) => item.slug !== slug);

  // the service icon anchors the opening overview block
  const pageBlocks = blocks.map((block, index) =>
    index === 0 && block.type === "overview" ? { ...block, icon } : block
  );

  return (
    <>
      <PageHero
        eyebrow="Our solutions"
        title={title}
        description={subcopy}
        breadcrumbs={[{ label: "Services", href: frontend_paths.SERVICES }, { label: name }]}
        image={banner}
        imageAlt={`${name} by DTSS`}
        stats={serviceStats}
        primaryCta={heroCta}
      />

      <BlockRenderer blocks={pageBlocks} />

      <Section className="border-t border-ink/10">
        <SectionHeader
          eyebrow="Industries we serve"
          title={`${name} across seven sectors.`}
          description="The same service line, tuned to the SOPs, audits and risks of each industry."
        />
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {industries.map((industry, index) => (
            <Reveal key={industry.slug} delay={index * 50} className="h-full">
              <ImageCard
                image={industry.cardImage}
                tag={industry.name}
                title={industry.cardTitle}
                description={industry.cardDescription}
                href={industryPath(industry.slug)}
                linkLabel="Read more"
              />
            </Reveal>
          ))}
        </div>
      </Section>

      <Section className="border-t border-ink/10 bg-neutral-50">
        <SectionHeader eyebrow="Our solutions" title="Other service lines." />
        <div className="grid gap-px overflow-hidden rounded-xl border border-ink/10 bg-ink/10 sm:grid-cols-2 lg:grid-cols-5">
          {otherServices.map((item, index) => (
            <Reveal key={item.slug} delay={index * 40}>
              <SmartLink
                href={servicePath(item.slug)}
                className="group flex h-full flex-col items-start gap-3 bg-white p-6 transition-colors hover:bg-brand/10"
              >
                <IconBadge src={item.icon} size="sm" />
                <span className="text-sm font-semibold leading-snug">{item.name}</span>
              </SmartLink>
            </Reveal>
          ))}
        </div>
      </Section>

      <CtaBand {...(closing || {})} />
    </>
  );
};

export default ServicePage;
