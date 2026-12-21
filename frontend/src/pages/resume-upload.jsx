import { useState } from "react";
import { useSearchParams } from "react-router-dom";
import { AlertCircle, Check, UploadCloud } from "lucide-react";
import CtaBand from "@/components/common/cta-band";
import CtaButton from "@/components/common/cta-button";
import PageHero from "@/components/common/page-hero";
import Reveal from "@/components/common/reveal";
import Section from "@/components/common/section";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { resumePage } from "@/config/careers-data";
import frontend_paths from "@/config/frontend-route-paths";
import { createApplication } from "@/services";
import getErrorMessage from "@/utils/get-error-message";
import { trackGenerateLead } from "@/utils/gtm";

const fieldClassName = "h-11 rounded-md border-ink/15 bg-white";

// Matches MAX_UPLOAD_BYTES on the API and the "max 5 MB" already printed on
// the drop zone. Checked here as well so a 40 MB file is refused instantly
// instead of after a long upload that ends in a 400.
const MAX_RESUME_BYTES = 5 * 1024 * 1024;

// This form stays uncontrolled, unlike ContactForm: it carries a file input,
// whose value cannot be driven from state, and mixing a controlled text half
// with an uncontrolled file half is more code than reading the whole thing from
// the DOM on submit.
const ResumeUploadPage = () => {
  const [searchParams] = useSearchParams();
  const presetRole = searchParams.get("role") || "";
  const [fileName, setFileName] = useState("");
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (isSubmitting) return;

    const form = event.currentTarget;
    const entered = new FormData(form);
    const file = entered.get("resume");

    // `required` on the input already covers the empty case in every browser
    // that runs this, but FormData hands back a zero-byte File rather than
    // null when it is empty — which multer would accept as a real upload.
    if (!file || file.size === 0) {
      setErrorMessage("Please attach your resume.");
      return;
    }
    if (file.size > MAX_RESUME_BYTES) {
      setErrorMessage("That file is larger than 5 MB. Please attach a smaller PDF or Word file.");
      return;
    }

    // Built field by field rather than posting `entered` directly, because two
    // of the inputs are named for the visitor and the API names them for the
    // record: city -> location, message -> coverNote. Posting the form as-is
    // would not fail — the API strips unknown keys — it would silently drop
    // the preferred city and the covering note.
    const payload = new FormData();
    payload.append("name", entered.get("name") || "");
    payload.append("email", entered.get("email") || "");
    payload.append("phone", entered.get("phone") || "");
    payload.append("position", entered.get("position") || "");
    payload.append("location", entered.get("city") || "");
    payload.append("coverNote", entered.get("message") || "");
    payload.append("resume", file);

    setErrorMessage("");
    setIsSubmitting(true);

    try {
      await createApplication(payload);
      setIsSubmitted(true);
      // Only once the API has stored the application and the CV — see utils/gtm.js.
      trackGenerateLead("resume_application");
    } catch (error) {
      setErrorMessage(
        getErrorMessage(error, "We could not submit your application. Please try again.")
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <>
      <PageHero
        eyebrow={resumePage.eyebrow}
        title={resumePage.title}
        description={resumePage.description}
        breadcrumbs={[{ label: "Careers", href: frontend_paths.CAREERS }, { label: "Upload resume" }]}
        image={resumePage.banner}
        imageAlt="Upload your resume"
        compact
      />

      <Section>
        <div className="grid gap-12 lg:grid-cols-[1fr_1.3fr] lg:gap-20">
          <Reveal>
            <p className="mb-3 text-xs font-semibold tracking-[0.2em] uppercase text-brand">What happens next</p>
            <h2 className="text-3xl font-semibold leading-tight tracking-tight md:text-4xl">Three steps, one working week.</h2>
            <ol className="mt-8 flex flex-col gap-5">
              {[
                ["01", "We read every resume", "Our talent team screens applications against open and upcoming roles."],
                ["02", "A short call", "If there is a fit, a regional HR lead calls you within five working days."],
                ["03", "Site visit & offer", "Meet the team on site, then a written offer with a clear joining date."],
              ].map(([step, title, description]) => (
                <li key={step} className="flex gap-4">
                  <span className="text-xs font-semibold text-ink/40">{step}</span>
                  <div>
                    <h3 className="text-base font-semibold">{title}</h3>
                    <p className="text-sm leading-relaxed text-ink/70">{description}</p>
                  </div>
                </li>
              ))}
            </ol>
          </Reveal>

          <Reveal delay={120} className="rounded-2xl border border-ink/10 bg-neutral-50 p-6 md:p-10">
            {isSubmitted ? (
              <div className="flex h-full flex-col items-center justify-center gap-3 py-16 text-center">
                <span className="flex size-12 items-center justify-center rounded-full bg-brand text-ink">
                  <Check className="size-6" />
                </span>
                <h3 className="text-xl font-semibold">Thanks, we have your resume.</h3>
                <p className="text-sm text-ink/70">Our talent team will get back to you within five working days.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} aria-busy={isSubmitting} className="grid gap-5 sm:grid-cols-2">
                <div className="flex flex-col gap-2">
                  <Label htmlFor="name">Full name</Label>
                  <Input id="name" name="name" placeholder="Your name" required disabled={isSubmitting} className={fieldClassName} />
                </div>
                <div className="flex flex-col gap-2">
                  <Label htmlFor="email">Email</Label>
                  <Input id="email" name="email" type="email" placeholder="name@email.com" required disabled={isSubmitting} className={fieldClassName} />
                </div>
                <div className="flex flex-col gap-2">
                  <Label htmlFor="phone">Phone</Label>
                  <Input id="phone" name="phone" type="tel" placeholder="+91" required disabled={isSubmitting} className={fieldClassName} />
                </div>
                <div className="flex flex-col gap-2">
                  <Label htmlFor="city">Preferred city</Label>
                  <Input id="city" name="city" placeholder="City" required disabled={isSubmitting} className={fieldClassName} />
                </div>
                <div className="flex flex-col gap-2 sm:col-span-2">
                  <Label htmlFor="position">Position you are applying for</Label>
                  <select
                    id="position"
                    name="position"
                    defaultValue={presetRole}
                    required
                    disabled={isSubmitting}
                    className={`${fieldClassName} w-full border px-2.5 text-sm outline-none focus-visible:border-ring`}
                  >
                    <option value="" disabled>
                      Select a position
                    </option>
                    {resumePage.positions.map((position) => (
                      <option key={position} value={position}>
                        {position}
                      </option>
                    ))}
                    {presetRole && !resumePage.positions.includes(presetRole) && <option value={presetRole}>{presetRole}</option>}
                  </select>
                </div>
                <div className="flex flex-col gap-2 sm:col-span-2">
                  <Label htmlFor="resume">Resume (PDF / DOC)</Label>
                  <label
                    htmlFor="resume"
                    className="flex cursor-pointer flex-col items-center justify-center gap-2 rounded-md border border-dashed border-ink/25 bg-white px-6 py-8 text-center text-sm text-ink/60 transition-colors hover:border-brand hover:bg-brand/5"
                  >
                    <UploadCloud className="size-6 text-brand-dark" />
                    {fileName ? <span className="font-semibold text-ink">{fileName}</span> : <span>Click to choose a file, max 5 MB</span>}
                    <input
                      id="resume"
                      name="resume"
                      type="file"
                      accept=".pdf,.doc,.docx"
                      required
                      disabled={isSubmitting}
                      className="sr-only"
                      onChange={(event) => setFileName(event.target.files?.[0]?.name || "")}
                    />
                  </label>
                </div>
                <div className="flex flex-col gap-2 sm:col-span-2">
                  <Label htmlFor="message">Anything else</Label>
                  <Textarea id="message" name="message" placeholder="Current role, notice period, expected location…" disabled={isSubmitting} className="min-h-24 rounded-md border-ink/15 bg-white" />
                </div>
                {errorMessage && (
                  <p
                    role="alert"
                    className="flex items-start gap-2 rounded-md border border-red-200 bg-red-50 px-3 py-2.5 text-sm text-red-700 sm:col-span-2"
                  >
                    <AlertCircle className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
                    {errorMessage}
                  </p>
                )}
                <div className="sm:col-span-2">
                  <CtaButton
                    type="submit"
                    label={isSubmitting ? "Submitting…" : "Submit application"}
                    className="w-full sm:w-auto"
                    disabled={isSubmitting}
                    // cta_click is keyed off the label; tracking the pending
                    // label would split one button across two names.
                    track={!isSubmitting}
                  />
                </div>
              </form>
            )}
          </Reveal>
        </div>
      </Section>

      <CtaBand
        eyebrow="Open roles"
        title="See what we are hiring for right now."
        description="Business development and operations roles across Bangalore, Mumbai, Delhi, Chennai, Hyderabad and Pune."
        primaryCta={{ label: "Current vacancies", href: `${frontend_paths.CAREERS}#vacancies` }}
        secondaryCta={{ label: "About DTSS", href: frontend_paths.ABOUT }}
      />
    </>
  );
};

export default ResumeUploadPage;
