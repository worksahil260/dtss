import CtaButton from "@/components/common/cta-button";
import Reveal from "@/components/common/reveal";
import Section from "@/components/common/section";
import { aboutSection } from "@/config/home-data";
import { cn } from "@/lib/utils";
import { SIDE_IMAGE_ASPECT } from "@/lib/media";

const AboutSection = () => {
  const { eyebrow, title, paragraphs, image, imageAlt, cta } = aboutSection;

  return (
    <Section id="about" className="bg-neutral-50">
      <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
        <Reveal className="group overflow-hidden rounded-2xl">
          <img
            src={image}
            alt={imageAlt}
            loading="lazy"
            className={cn(SIDE_IMAGE_ASPECT, "w-full object-contain transition-transform duration-700 group-hover:scale-105")}
          />
        </Reveal>
        <Reveal delay={120}>
          <p className="mb-3 text-xs font-semibold tracking-[0.2em] uppercase text-brand">{eyebrow}</p>
          <h2 className="text-3xl font-semibold leading-tight tracking-tight md:text-5xl">{title}</h2>
          <div className="mt-5 flex flex-col gap-4 text-base leading-relaxed text-ink/70 md:text-lg">
            {paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
          {cta && (
            <div className="mt-8">
              <CtaButton {...cta} />
            </div>
          )}
        </Reveal>
      </div>
    </Section>
  );
};

export default AboutSection;
