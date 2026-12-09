import IntroBlock from "@/components/blocks/intro-block";
import CtaBand from "@/components/common/cta-band";
import CtaButton from "@/components/common/cta-button";
import PageHero from "@/components/common/page-hero";
import Reveal from "@/components/common/reveal";
import Section from "@/components/common/section";
import SectionHeader from "@/components/common/section-header";
import StatItem from "@/components/common/stat-item";
import { sisGroup } from "@/config/about-data";
import frontend_paths from "@/config/frontend-route-paths";

const SisGroupPage = () => {
  const { hero, intro, achievements, cta } = sisGroup;

  return (
    <>
      <PageHero
        eyebrow={hero.eyebrow}
        title={hero.title}
        description={hero.description}
        breadcrumbs={[{ label: "About us", href: frontend_paths.ABOUT }, { label: "SIS Group overview" }]}
        image={hero.image}
        imageAlt={hero.imageAlt}
        secondaryCta={{ label: "DTSS overview", href: frontend_paths.ABOUT }}
      />

      <IntroBlock eyebrow={intro.eyebrow} title={intro.title} paragraphs={intro.paragraphs} image={intro.image} imageAlt="SIS Group at a glance" graphic>
        <div className="mt-8 flex flex-wrap items-center gap-6">
          <img src={intro.logo} alt="SIS Group" className="h-14 w-auto rounded-md border border-ink/10 bg-white object-contain p-2" loading="lazy" />
          <CtaButton {...cta} variant="outline" />
        </div>
      </IntroBlock>

      <Section dark>
        <SectionHeader eyebrow={achievements.eyebrow} title={achievements.title} />
        <div className="grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-white/10 bg-white/10 md:grid-cols-4">
          {achievements.items.map((stat, index) => (
            <Reveal key={stat.label} delay={index * 50}>
              <StatItem {...stat} light className="h-full bg-ink p-6" />
            </Reveal>
          ))}
        </div>
      </Section>

      <CtaBand
        eyebrow="Part of SIS Group"
        title="Institutional strength. Site-level ownership."
        description="Group-level compliance, balance-sheet strength and a bench of trained people no standalone operator can match — delivered by one accountable DTSS team on your site."
      />
    </>
  );
};

export default SisGroupPage;
