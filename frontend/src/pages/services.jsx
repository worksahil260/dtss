import ArrowLink from "@/components/common/arrow-link";
import CtaBand from "@/components/common/cta-band";
import CtaButton from "@/components/common/cta-button";
import IconBadge from "@/components/common/icon-badge";
import PageHero from "@/components/common/page-hero";
import Reveal from "@/components/common/reveal";
import Section from "@/components/common/section";
import frontend_paths, { servicePath } from "@/config/frontend-route-paths";
import { serviceStats, services, servicesIndex } from "@/config/services-data";
import siteImage from "@/utils/site-image";

const ServicesPage = () => {
  return (
    <>
      <PageHero
        eyebrow={servicesIndex.eyebrow}
        title={servicesIndex.title}
        description={servicesIndex.description}
        breadcrumbs={[{ label: "Services" }]}
        image={siteImage("services/services-index.jpg")}
        imageAlt="DTSS service lines"
        stats={serviceStats}
      />
      <Section className="bg-neutral-50">
        <div className="grid gap-px overflow-hidden rounded-xl border border-ink/10 bg-ink/10 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((service, index) => (
            <Reveal key={service.slug} delay={index * 40} className="group flex flex-col gap-4 bg-white p-6 transition-colors hover:bg-brand/5">
              <IconBadge src={service.icon} />
              <h3 className="text-lg font-semibold">{service.name}</h3>
              <p className="text-sm leading-relaxed text-ink/70">{service.short}</p>
              <ArrowLink href={servicePath(service.slug)} className="mt-auto pt-2" />
            </Reveal>
          ))}
          <div className="flex flex-col gap-3 bg-brand p-6 text-ink">
            <h3 className="text-lg font-semibold">Not sure where to start?</h3>
            <p className="text-sm leading-relaxed text-ink/80">
              Book a free facility audit. We walk your site and hand you a written gap report.
            </p>
            <CtaButton href={`${frontend_paths.CONTACT}#form`} label="Book a free facility audit" variant="dark" className="mt-auto" />
          </div>
        </div>
      </Section>
      <CtaBand />
    </>
  );
};

export default ServicesPage;
