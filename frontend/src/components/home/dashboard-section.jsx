import CtaButton from "@/components/common/cta-button";
import Reveal from "@/components/common/reveal";
import Section from "@/components/common/section";
import { dashboardSection } from "@/config/home-data";

const formatIndex = (index) => String(index + 1).padStart(2, "0");

const DashboardSection = () => {
  const { eyebrow, title, description, cta, items } = dashboardSection;

  return (
    <Section id="digital-stack">
      <div className="grid gap-12 lg:grid-cols-[1fr_1.4fr] lg:gap-20">
        <Reveal>
          <p className="mb-3 text-xs font-semibold tracking-[0.2em] uppercase text-brand">
            {eyebrow}
          </p>
          <h2 className="text-3xl font-semibold leading-tight tracking-tight md:text-5xl">
            {title}
          </h2>
          <p className="mt-4 text-base leading-relaxed text-ink/70 md:text-lg">{description}</p>
          <CtaButton {...cta} variant="dark" className="mt-8" />
        </Reveal>

        <ol className="grid gap-x-10 sm:grid-cols-2">
          {items.map((item, index) => (
            <Reveal as="li" key={item.title} delay={index * 50} className="flex gap-4 border-b border-ink/10 py-5">
              <span className="text-sm font-semibold text-brand-dark">{formatIndex(index)}</span>
              <div>
                <h3 className="font-semibold">{item.title}</h3>
                <p className="mt-1 text-sm leading-relaxed text-ink/70">{item.description}</p>
              </div>
            </Reveal>
          ))}
        </ol>
      </div>
    </Section>
  );
};

export default DashboardSection;
