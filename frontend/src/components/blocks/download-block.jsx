import { useState } from "react";
import { Check, Download } from "lucide-react";
import ContactForm from "@/components/home/contact-form";
import Reveal from "@/components/common/reveal";
import Section from "@/components/common/section";
import { createReportDownload } from "@/services";
import { trackGenerateLead } from "@/utils/gtm";

const downloadFields = [
  { name: "name", label: "Name", placeholder: "Your name", type: "text", componentType: "input" },
  { name: "phone", label: "Contact number", placeholder: "+91", type: "tel", componentType: "input" },
  { name: "email", label: "Work email", placeholder: "name@company.com", type: "email", componentType: "input" },
];

// Gated download: the details are recorded, then the file links appear.
//
// `reportKey` must match a key in AVAILABLE_REPORTS on the API, which is an
// allow-list — a typo comes back as "Unknown report requested" rather than a
// lead filed against a report that does not exist.
const DownloadBlock = ({
  eyebrow,
  title,
  description,
  files = [],
  ctaLabel = "Get the report",
  reportKey,
}) => {
  const [isSubmitted, setIsSubmitted] = useState(false);

  // No fallback key. createReportDownloadSchema requires one, so a block added
  // without it would fail on submit with a message aimed at the visitor — this
  // puts the same mistake in front of the developer who made it instead.
  if (import.meta.env.DEV && !reportKey) {
    console.warn(`[download-block] "${title}" has no reportKey — submissions will be rejected`);
  }

  // THE FIELD NAMES DIFFER FROM THE FORM'S. The API calls these contactNumber
  // and workEmail, the form calls them phone and email, and the mapping lives
  // here rather than in downloadFields so the labels can stay plain English.
  const handleSubmit = async ({ name, phone, email }) => {
    await createReportDownload({
      name,
      contactNumber: phone,
      workEmail: email,
      reportKey,
    });
    setIsSubmitted(true);
    trackGenerateLead("report_download");
  };

  return (
    <Section dark id="download">
      <div className="grid gap-12 lg:grid-cols-[1fr_1.2fr] lg:gap-20">
        <Reveal>
          <p className="mb-3 text-xs font-semibold tracking-[0.2em] uppercase text-brand">{eyebrow}</p>
          <h2 className="text-3xl font-semibold leading-tight tracking-tight md:text-5xl">{title}</h2>
          <p className="mt-4 text-base leading-relaxed text-white/70 md:text-lg">{description}</p>
        </Reveal>
        <Reveal delay={120} className="rounded-2xl border border-white/10 bg-white p-6 text-ink md:p-10">
          {isSubmitted ? (
            <div className="flex flex-col gap-4">
              <span className="flex size-12 items-center justify-center rounded-full bg-brand text-ink">
                <Check className="size-6" />
              </span>
              <h3 className="text-xl font-semibold">Thank you for providing your details.</h3>
              <p className="text-sm text-ink/70">Click a link below to download the report.</p>
              <ul className="mt-2 flex flex-col gap-2">
                {files.map((file) => (
                  <li key={file.label}>
                    <a
                      href={file.href}
                      className="flex items-center justify-between gap-3 rounded-lg border border-ink/10 bg-neutral-50 px-4 py-3 text-sm font-semibold transition-colors hover:border-brand hover:bg-brand/10"
                    >
                      {file.label}
                      <Download className="size-4 text-brand-dark" />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ) : (
            <>
              <h3 className="mb-6 text-lg font-semibold">Fill in your details to download</h3>
              <ContactForm fields={downloadFields} submitLabel={ctaLabel} onSubmit={handleSubmit} />
            </>
          )}
        </Reveal>
      </div>
    </Section>
  );
};

export default DownloadBlock;
