import { useState } from "react";
import { useLocation } from "react-router-dom";
import { Check } from "lucide-react";
import Reveal from "@/components/common/reveal";
import Section from "@/components/common/section";
import ContactForm from "@/components/home/contact-form";
import { contactSection } from "@/config/home-data";
import { createEnquiry } from "@/services";
import { trackGenerateLead } from "@/utils/gtm";

const ContactSection = () => {
  const { eyebrow, title, description, highlights, form } = contactSection;
  const [isSubmitted, setIsSubmitted] = useState(false);
  // This section renders on both / and /contact, so the enquiry has to record
  // which one it came from — useLocation rather than window.location because
  // this component is also rendered during build-time prerendering.
  const { pathname } = useLocation();

  // The field names in contactSection.form.fields match createEnquirySchema
  // one for one (name, email, phone, company, sector, city, message), so the
  // values go straight through. sourcePage is the only thing added.
  //
  // Errors are deliberately NOT caught here: ContactForm awaits this and
  // renders the failure next to the button. Swallowing it would show "thanks,
  // we have your details" for an enquiry that was never stored.
  const handleSubmit = async (formData) => {
    await createEnquiry({ ...formData, sourcePage: pathname });
    setIsSubmitted(true);
    // After the API accepted it, never on submit — see utils/gtm.js.
    trackGenerateLead("contact_enquiry");
  };

  return (
    <Section id="contact">
      <div className="grid gap-12 lg:grid-cols-[1fr_1.2fr] lg:gap-20">
        <Reveal>
          <p className="mb-3 text-xs font-semibold tracking-[0.2em] uppercase text-brand">
            {eyebrow}
          </p>
          <h2 className="text-3xl font-semibold leading-tight tracking-tight md:text-5xl">
            {title}
          </h2>
          <p className="mt-4 text-base leading-relaxed text-ink/70 md:text-lg">{description}</p>
          <ul className="mt-8 flex flex-col gap-3">
            {highlights.map((highlight) => (
              <li key={highlight} className="flex items-center gap-3 text-sm font-medium">
                <span className="flex size-6 items-center justify-center rounded-full bg-brand/20 text-brand-dark">
                  <Check className="size-3.5" />
                </span>
                {highlight}
              </li>
            ))}
          </ul>
        </Reveal>

        <Reveal delay={120} className="rounded-2xl border border-ink/10 bg-neutral-50 p-6 md:p-10">
          {isSubmitted ? (
            <div className="flex h-full flex-col items-center justify-center gap-3 py-16 text-center">
              <span className="flex size-12 items-center justify-center rounded-full bg-brand text-ink">
                <Check className="size-6" />
              </span>
              <h3 className="text-xl font-semibold">Thanks, we have your details.</h3>
              <p className="text-sm text-ink/70">A practice lead will reach out within one working day.</p>
            </div>
          ) : (
            <ContactForm
              fields={form.fields}
              submitLabel={form.submitLabel}
              onSubmit={handleSubmit}
            />
          )}
        </Reveal>
      </div>
    </Section>
  );
};

export default ContactSection;
