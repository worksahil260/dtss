import { useState } from "react";
import IntroBlock from "@/components/blocks/intro-block";
import CtaBand from "@/components/common/cta-band";
import IconBadge from "@/components/common/icon-badge";
import PageHero from "@/components/common/page-hero";
import Reveal from "@/components/common/reveal";
import Section from "@/components/common/section";
import SectionHeader from "@/components/common/section-header";
import SmartLink from "@/components/common/smart-link";
import { aboutHero, aboutIntro, certifications, journey, values } from "@/config/about-data";
import frontend_paths, { servicePath } from "@/config/frontend-route-paths";
import { services } from "@/config/services-data";
import { cn } from "@/lib/utils";

// horizontal year picker + detail card for the "our journey" timeline
const JourneyTimeline = ({ items }) => {
  const [activeIndex, setActiveIndex] = useState(items.length - 1);
  const active = items[activeIndex];

  return (
    <div className="grid gap-8 lg:grid-cols-[1fr_1.2fr] lg:gap-16">
      <div className="relative">
        <div className="absolute top-0 bottom-0 left-[11px] w-px bg-ink/10" />
        <ul className="flex flex-col">
          {items.map((item, index) => {
            const isActive = index === activeIndex;
            return (
              <li key={item.year}>
                <button
                  type="button"
                  onClick={() => setActiveIndex(index)}
                  className="group flex w-full items-center gap-4 py-2 text-left"
                >
                  <span
                    className={cn(
                      "relative z-10 flex size-6 items-center justify-center rounded-full border-2 bg-white transition-all",
                      isActive ? "scale-110 border-brand bg-brand" : "border-ink/20 group-hover:border-brand"
                    )}
                  />
                  <span className={cn("text-sm font-semibold transition-colors", isActive ? "text-ink" : "text-ink/50 group-hover:text-ink")}>
                    {item.year}
                  </span>
                  {item.milestone && (
                    <span className="hidden truncate text-xs text-ink/45 sm:inline">{item.milestone}</span>
                  )}
                </button>
              </li>
            );
          })}
        </ul>
      </div>

      <div key={active.year} className="animate-in fade-in slide-in-from-bottom-2 rounded-2xl border border-ink/10 bg-white p-8 duration-300 md:p-10">
        <p className="text-xs font-semibold tracking-[0.2em] uppercase text-brand-dark">{active.year}</p>
        {active.milestone && <h3 className="mt-2 text-2xl font-semibold leading-snug tracking-tight">{active.milestone}</h3>}
        <div className="mt-6 grid grid-cols-3 gap-6 border-t border-ink/10 pt-6">
          <div>
            <p className="text-2xl font-semibold tracking-tight md:text-3xl">{active.employees}</p>
            <p className="text-sm text-ink/60">Employees</p>
          </div>
          <div>
            <p className="text-2xl font-semibold tracking-tight md:text-3xl">{active.revenue}</p>
            <p className="text-sm text-ink/60">Revenue</p>
          </div>
          <div>
            <p className="text-2xl font-semibold tracking-tight md:text-3xl">{active.sbus}</p>
            <p className="text-sm text-ink/60">SBUs</p>
          </div>
        </div>
        <div className="mt-6 border-t border-ink/10 pt-6">
          <p className="mb-2 text-xs font-semibold tracking-wide uppercase text-ink/50">Services</p>
          <p className="text-sm leading-relaxed text-ink/75">{active.services}</p>
        </div>
      </div>
    </div>
  );
};

const AboutPage = () => {
  return (
    <>
      <PageHero
        eyebrow={aboutHero.eyebrow}
        title={aboutHero.title}
        description={aboutHero.description}
        breadcrumbs={[{ label: "About us" }, { label: "DTSS overview" }]}
        image={aboutHero.image}
        imageAlt={aboutHero.imageAlt}
        stats={aboutHero.stats}
        secondaryCta={{ label: "SIS Group overview", href: frontend_paths.SIS_GROUP }}
      />

      <IntroBlock
        eyebrow={aboutIntro.eyebrow}
        title={aboutIntro.title}
        paragraphs={aboutIntro.paragraphs}
        image={aboutIntro.image}
        imageAlt={aboutIntro.imageAlt}
        videoUrl={aboutIntro.video}
        videoLabel={aboutIntro.videoLabel}
      />

      <Section id="values" className="bg-neutral-50">
        <SectionHeader eyebrow={values.eyebrow} title={values.title} />
        <div className="grid gap-10 lg:grid-cols-[1fr_1.3fr] lg:gap-16">
          <Reveal className="overflow-hidden rounded-2xl bg-white p-4">
            <img src={values.image} alt="DTSS values tree" loading="lazy" className="h-full w-full object-contain" />
          </Reveal>
          <div className="grid gap-px overflow-hidden rounded-xl border border-ink/10 bg-ink/10 sm:grid-cols-2">
            {values.items.map((value, index) => (
              <Reveal key={value.title} delay={index * 60} className="flex flex-col gap-3 bg-white p-6 transition-colors hover:bg-brand/5">
                <img src={value.icon} alt="" loading="lazy" className="size-12 object-contain" />
                <h3 className="text-lg font-semibold">{value.title}</h3>
                <p className="text-sm leading-relaxed text-ink/70">{value.description}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </Section>

      <Section id="certifications">
        <SectionHeader eyebrow={certifications.eyebrow} title={certifications.title} />
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {certifications.items.map((item, index) => (
            <Reveal
              key={item.title}
              delay={index * 60}
              className="group flex flex-col items-center gap-4 rounded-xl border border-ink/10 bg-white p-6 text-center transition-all hover:-translate-y-1 hover:border-brand"
            >
              <div className="aspect-square w-full overflow-hidden rounded-lg bg-neutral-50">
                <img src={item.image} alt={item.title} loading="lazy" className="h-full w-full object-contain p-4 transition-transform duration-500 group-hover:scale-105" />
              </div>
              <h3 className="text-base font-semibold">{item.title}</h3>
            </Reveal>
          ))}
        </div>
      </Section>

      <Section id="solutions" className="bg-neutral-50">
        <SectionHeader eyebrow="Our solutions" title="Eleven service lines." action={<SmartLink href={frontend_paths.SERVICES} className="text-sm font-semibold hover:text-brand-dark">View all services →</SmartLink>} />
        <div className="grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-ink/10 bg-ink/10 sm:grid-cols-3 lg:grid-cols-6">
          {services.map((service, index) => (
            <Reveal key={service.slug} delay={index * 40}>
              <SmartLink href={servicePath(service.slug)} className="group flex h-full flex-col items-center gap-3 bg-white p-5 text-center transition-colors hover:bg-brand/10">
                <IconBadge src={service.icon} size="sm" />
                <span className="text-xs font-semibold leading-snug">{service.name}</span>
              </SmartLink>
            </Reveal>
          ))}
        </div>
      </Section>

      <Section id="journey">
        <SectionHeader eyebrow={journey.eyebrow} title={journey.title} description={journey.description} />
        <Reveal>
          <JourneyTimeline items={journey.items} />
        </Reveal>
      </Section>

      <CtaBand />
    </>
  );
};

export default AboutPage;
