import { useState } from "react";
import { AlertCircle } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import CtaButton from "@/components/common/cta-button";
import getErrorMessage from "@/utils/get-error-message";

const buildInitialState = (fields) =>
  Object.fromEntries(fields.map((field) => [field.name, ""]));

const fieldClassName = "h-11 rounded-md border-ink/15 bg-white";

// Shared form for the contact section and the gated report download.
//
// IT DOES NOT KNOW WHICH API IT TALKS TO. `onSubmit` receives the field values
// and is expected to be async: the form awaits it, shows a pending state while
// it runs, and renders whatever it throws. Each caller maps the values to its
// own endpoint — the contact section to /enquiries, the download block to
// /report-downloads, whose field names differ — and decides what "sent" looks
// like. Keeping the request out of here is what lets one form serve both
// without a `variant` prop.
const ContactForm = ({ fields, submitLabel, onSubmit }) => {
  const [formData, setFormData] = useState(() => buildInitialState(fields));
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((current) => ({ ...current, [name]: value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    // The button is disabled while a request is in flight, but Enter in a text
    // input submits the form directly and never touches the button — so the
    // guard belongs here, not only on the disabled attribute. Two taps on a
    // slow connection would otherwise file the same enquiry twice.
    if (isSubmitting) return;

    setErrorMessage("");
    setIsSubmitting(true);

    try {
      await onSubmit?.(formData);
      // No success state here on purpose: the caller swaps this form out for
      // its own confirmation, which differs between the two (one says "we have
      // your details", the other reveals the download links).
    } catch (error) {
      setErrorMessage(getErrorMessage(error, "We could not send your details. Please try again."));
    } finally {
      // Runs after the caller has unmounted this form on success. That is a
      // no-op in React 19, and it is what keeps the button usable when a
      // caller handles success without unmounting.
      setIsSubmitting(false);
    }
  };

  const renderField = (field) => {
    const commonProps = {
      id: field.name,
      name: field.name,
      value: formData[field.name],
      onChange: handleChange,
      placeholder: field.placeholder,
      required: true,
      disabled: isSubmitting,
    };

    switch (field.componentType) {
      case "textarea":
        return <Textarea {...commonProps} className="min-h-28 rounded-md border-ink/15 bg-white" />;
      case "select":
        return (
          <select
            {...commonProps}
            className={`${fieldClassName} w-full border px-2.5 text-sm outline-none focus-visible:border-ring`}
          >
            <option value="" disabled>
              {field.placeholder}
            </option>
            {field.options.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
        );
      default:
        return <Input {...commonProps} type={field.type} className={fieldClassName} />;
    }
  };

  return (
    <form onSubmit={handleSubmit} aria-busy={isSubmitting} className="grid gap-5 sm:grid-cols-2">
      {fields.map((field) => (
        <div
          key={field.name}
          className={`flex flex-col gap-2 ${field.componentType === "textarea" ? "sm:col-span-2" : ""}`}
        >
          <Label htmlFor={field.name} className="text-sm font-medium">
            {field.label}
          </Label>
          {renderField(field)}
        </div>
      ))}
      {errorMessage && (
        // role="alert" so a screen reader announces the failure instead of the
        // visitor pressing send again into silence.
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
          label={isSubmitting ? "Sending…" : submitLabel}
          className="w-full sm:w-auto"
          disabled={isSubmitting}
          // The label changes while sending, and cta_click is keyed off the
          // label — tracking it would split one button across two labels and
          // double-count every submit alongside generate_lead.
          track={!isSubmitting}
        />
      </div>
    </form>
  );
};

export default ContactForm;
