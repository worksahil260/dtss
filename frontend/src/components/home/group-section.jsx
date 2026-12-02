import CtaButton from "@/components/common/cta-button";
import Reveal from "@/components/common/reveal";
import Section from "@/components/common/section";
import StatItem from "@/components/common/stat-item";
import { groupSection } from "@/config/home-data";
import { cn } from "@/lib/utils";
import { SIDE_IMAGE_ASPECT } from "@/lib/media";

const GroupSection = () => {
  const { eyebrow, title, description, image, imageAlt, stats, cta, secondaryCta } = groupSection;

  return (
    <Section id="about">
      <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
        <Reveal className="group overflow-hidden rounded-2xl">
          <img src={image} alt={imageAlt} loading="lazy" className={cn(SIDE_IMAGE_ASPECT, "w-full object-cover transition-transform duration-700 group-hover:scale-105")} />
        </Reveal>
        <Reveal delay={120}>
          <p className="mb-3 text-xs font-semibold tracking-[0.2em] uppercase text-brand">
            {eyebrow}
          </p>
          <h2 className="text-3xl font-semibold leading-tight tracking-tight md:text-5xl">
            {title}
          </h2>
          <p className="mt-5 text-base leading-relaxed text-ink/70 md:text-lg">{description}</p>
          <div className="mt-8 grid grid-cols-2 gap-6 border-t border-ink/10 pt-8">
            {stats.map((stat) => (
              <StatItem key={stat.label} {...stat} />
            ))}
          </div>
          <div className="mt-8 flex flex-wrap gap-3">
            <CtaButton {...cta} variant="outline" />
            {secondaryCta && <CtaButton {...secondaryCta} variant="outline" withIcon={false} />}
          </div>
        </Reveal>
      </div>
    </Section>
  );
};

export default GroupSection;
