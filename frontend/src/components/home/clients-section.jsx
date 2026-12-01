import { useState } from "react";
import Reveal from "@/components/common/reveal";
import Section from "@/components/common/section";
import SectionHeader from "@/components/common/section-header";
import SmartLink from "@/components/common/smart-link";
import { clientsSection } from "@/config/home-data";
import { cn } from "@/lib/utils";

// client logos grouped by industry — pick an industry to see the logo strip for it
const ClientsSection = () => {
  const { eyebrow, title, description, items } = clientsSection;
  const [activeIndex, setActiveIndex] = useState(0);
  const active = items[activeIndex];

  if (!active) return null;

  return (
    <Section id="clients">
      <SectionHeader eyebrow={eyebrow} title={title} description={description} />

      <Reveal className="flex flex-wrap gap-2">
        {items.map((item, index) => (
          <button
            key={item.name}
            type="button"
            onClick={() => setActiveIndex(index)}
            aria-pressed={index === activeIndex}
            className={cn(
              "cursor-pointer rounded-md border px-4 py-2 text-sm font-semibold transition-colors",
              index === activeIndex
                ? "border-brand bg-brand text-ink"
                : "border-ink/15 text-ink/70 hover:border-ink hover:text-ink"
            )}
          >
            {item.name}
          </button>
        ))}
      </Reveal>

      <Reveal className="mt-8 overflow-hidden rounded-xl border border-ink/10 bg-white p-6 md:p-10">
        <img
          key={active.logo}
          src={active.logo}
          alt={`${active.name} clients of DTSS`}
          loading="lazy"
          className="animate-in fade-in mx-auto w-full max-w-5xl object-contain duration-500"
        />
        <p className="mt-6 text-center text-sm">
          <SmartLink href={active.href} className="font-semibold hover:text-brand-dark">
            See our {active.name.toLowerCase()} practice →
          </SmartLink>
        </p>
      </Reveal>
    </Section>
  );
};

export default ClientsSection;
