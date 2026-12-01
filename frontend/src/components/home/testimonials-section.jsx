import { Quote } from "lucide-react";
import Reveal from "@/components/common/reveal";
import Section from "@/components/common/section";
import SectionHeader from "@/components/common/section-header";
import { testimonialsSection } from "@/config/home-data";

const TestimonialsSection = () => {
  const { eyebrow, title, description, items } = testimonialsSection;

  return (
    <Section id="testimonials">
      <SectionHeader eyebrow={eyebrow} title={title} description={description} />
      <div className="grid gap-6 lg:grid-cols-3">
        {items.map((testimonial, index) => (
          <Reveal
            as="blockquote"
            key={testimonial.company}
            delay={index * 80}
            className="flex flex-col gap-6 rounded-xl border border-ink/10 p-8 transition-all duration-300 hover:-translate-y-1 hover:border-brand"
          >
            <Quote className="size-6 text-brand" />
            <p className="text-base leading-relaxed">“{testimonial.quote}”</p>
            <footer className="mt-auto text-sm">
              <p className="font-semibold">{testimonial.name}</p>
              <p className="text-ink/60">{testimonial.company}</p>
            </footer>
          </Reveal>
        ))}
      </div>
    </Section>
  );
};

export default TestimonialsSection;
