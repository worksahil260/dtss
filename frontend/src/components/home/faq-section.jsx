import { useState } from "react";
import AccordionItem from "@/components/common/accordion-item";
import Reveal from "@/components/common/reveal";
import Section from "@/components/common/section";
import { faqSection } from "@/config/home-data";
import { cn } from "@/lib/utils";
import { SIDE_IMAGE_ASPECT } from "@/lib/media";

const FaqSection = () => {
  const { eyebrow, title, description, image, imageAlt, items } = faqSection;
  const [openIndex, setOpenIndex] = useState(0);

  const handleToggle = (index) => setOpenIndex(openIndex === index ? null : index);

  return (
    <Section id="faq" className="bg-neutral-50">
      <div className="grid gap-12 lg:grid-cols-[1fr_1.5fr] lg:gap-20">
        <Reveal>
          <p className="mb-3 text-xs font-semibold tracking-[0.2em] uppercase text-brand">
            {eyebrow}
          </p>
          <h2 className="text-3xl font-semibold leading-tight tracking-tight md:text-5xl">
            {title}
          </h2>
          <p className="mt-4 text-base leading-relaxed text-ink/70 md:text-lg">{description}</p>
          <div className="group mt-8 overflow-hidden rounded-2xl">
            <img src={image} alt={imageAlt} loading="lazy" className={cn(SIDE_IMAGE_ASPECT, "w-full object-cover transition-transform duration-700 group-hover:scale-105")} />
          </div>
        </Reveal>

        <Reveal delay={120} className="border-t border-ink/10">
          {items.map((faq, index) => (
            <AccordionItem
              key={faq.question}
              {...faq}
              isOpen={openIndex === index}
              onToggle={() => handleToggle(index)}
            />
          ))}
        </Reveal>
      </div>
    </Section>
  );
};

export default FaqSection;
