import { useState } from "react";
import AccordionItem from "@/components/common/accordion-item";
import Reveal from "@/components/common/reveal";
import Section from "@/components/common/section";
import SectionHeader from "@/components/common/section-header";

// FAQ accordion, used as a `faq` block on service and industry pages.
//
// The questions also become FAQPage structured data — see buildJsonLd() in
// seo-data.js, which reads the SAME array this renders.
//
// That shared source is not a tidiness nicety, it is a requirement: Google
// asks that every Q&A in FAQPage markup be visible on the page, and treats
// schema describing content a visitor cannot see as spam. Deriving both from
// one array makes the two physically unable to drift.
//
// The first item is open by default so the section reads as content rather
// than a row of closed bars, and so there is always some answer text on the
// page for a crawler that ignores collapsed regions.
const FaqBlock = ({ eyebrow = "FAQ", title = "Common questions.", description, items = [], className }) => {
  const [openIndex, setOpenIndex] = useState(0);

  if (!items.length) return null;

  return (
    <Section id="faq" className={className}>
      <SectionHeader eyebrow={eyebrow} title={title} description={description} />
      <div className="mx-auto max-w-3xl">
        {items.map((item, index) => (
          <Reveal key={item.question} delay={index * 50}>
            <AccordionItem
              question={item.question}
              answer={item.answer}
              isOpen={openIndex === index}
              onToggle={() => setOpenIndex(openIndex === index ? null : index)}
            />
          </Reveal>
        ))}
      </div>
    </Section>
  );
};

export default FaqBlock;
