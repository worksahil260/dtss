import { useState } from "react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import CtaButton from "@/components/common/cta-button";

const buildInitialState = (fields) =>
  Object.fromEntries(fields.map((field) => [field.name, ""]));

const fieldClassName = "h-11 rounded-md border-ink/15 bg-white";

// static contact form — no api, just local state
const ContactForm = ({ fields, submitLabel, onSubmit }) => {
  const [formData, setFormData] = useState(() => buildInitialState(fields));

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((current) => ({ ...current, [name]: value }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    onSubmit?.(formData);
  };

  const renderField = (field) => {
    const commonProps = {
      id: field.name,
      name: field.name,
      value: formData[field.name],
      onChange: handleChange,
      placeholder: field.placeholder,
      required: true,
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
    <form onSubmit={handleSubmit} className="grid gap-5 sm:grid-cols-2">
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
      <div className="sm:col-span-2">
        <CtaButton type="submit" label={submitLabel} className="w-full sm:w-auto" />
      </div>
    </form>
  );
};

export default ContactForm;
