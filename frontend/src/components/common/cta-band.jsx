import CtaButton from "@/components/common/cta-button";
import Reveal from "@/components/common/reveal";
import Section from "@/components/common/section";
import frontend_paths from "@/config/frontend-route-paths";

// closing call-to-action strip reused at the bottom of internal pages
const CtaBand = ({
  eyebrow = "Free facility audit",
  title = "Book a free facility audit.",
  description = "We walk your site, benchmark it against DTSS SOPs and hand you a written gap report within seven days. No obligation.",
  primaryCta = { label: "Book a free facility audit", href: `${frontend_paths.CONTACT}#form` },
  secondaryCta = { label: "Talk to a practice lead", href: frontend_paths.CONTACT },
}) => {
  return (
    <Section className="bg-brand text-ink">
      <Reveal className="grid items-center gap-8 lg:grid-cols-[1.5fr_1fr]">
        <div>
          <p className="mb-3 text-xs font-semibold tracking-[0.2em] uppercase text-ink/60">{eyebrow}</p>
          <h2 className="text-3xl font-semibold leading-tight tracking-tight md:text-5xl">{title}</h2>
          <p className="mt-4 max-w-xl text-base leading-relaxed text-ink/80 md:text-lg">{description}</p>
        </div>
        <div className="flex flex-wrap gap-3 lg:justify-end">
          <CtaButton {...primaryCta} variant="dark" />
          <CtaButton {...secondaryCta} variant="outline" withIcon={false} />
        </div>
      </Reveal>
    </Section>
  );
};

export default CtaBand;
