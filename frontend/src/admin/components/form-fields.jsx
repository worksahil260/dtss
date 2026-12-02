import { GripVertical, Plus, Trash2 } from "lucide-react";
import { cn } from "@/lib/utils";

// Form controls shared by every content editor. Each takes `value` / `onChange`
// so a page composes a form from these rather than repeating label + input +
// error markup a dozen times.

const baseInput =
  "w-full rounded-md border border-ink/15 px-3 py-2 text-sm outline-none transition-colors focus-visible:border-ink disabled:bg-neutral-50 disabled:text-ink/50";

export const Field = ({ label, htmlFor, hint, error, required, children, className }) => (
  <div className={cn("flex flex-col gap-1.5", className)}>
    {label && (
      <label htmlFor={htmlFor} className="text-sm font-medium">
        {label}
        {required && <span className="ml-0.5 text-red-600">*</span>}
      </label>
    )}
    {children}
    {hint && !error && <p className="text-xs text-ink/50">{hint}</p>}
    {/* role="alert" so the failure is announced, not just coloured */}
    {error && (
      <p role="alert" className="text-xs text-red-700">
        {error}
      </p>
    )}
  </div>
);

export const TextField = ({ label, name, value, onChange, hint, error, required, ...props }) => (
  <Field label={label} htmlFor={name} hint={hint} error={error} required={required}>
    <input
      id={name}
      name={name}
      value={value ?? ""}
      onChange={(event) => onChange(event.target.value)}
      className={cn(baseInput, error && "border-red-400")}
      {...props}
    />
  </Field>
);

export const TextAreaField = ({ label, name, value, onChange, rows = 4, hint, error, ...props }) => (
  <Field label={label} htmlFor={name} hint={hint} error={error}>
    <textarea
      id={name}
      name={name}
      rows={rows}
      value={value ?? ""}
      onChange={(event) => onChange(event.target.value)}
      className={cn(baseInput, error && "border-red-400")}
      {...props}
    />
  </Field>
);

export const SelectField = ({ label, name, value, onChange, options = [], hint, error }) => (
  <Field label={label} htmlFor={name} hint={hint} error={error}>
    <select
      id={name}
      name={name}
      value={value ?? ""}
      onChange={(event) => onChange(event.target.value)}
      className={cn(baseInput, "cursor-pointer", error && "border-red-400")}
    >
      {options.map((option) => (
        <option key={option.value} value={option.value}>
          {option.label}
        </option>
      ))}
    </select>
  </Field>
);

// datetime-local needs "YYYY-MM-DDTHH:mm"; the API returns ISO with a Z, which
// the input silently rejects
export const DateTimeField = ({ label, name, value, onChange, hint, error }) => {
  const toLocalInput = (iso) => {
    if (!iso) return "";
    const date = new Date(iso);
    const pad = (n) => String(n).padStart(2, "0");
    return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}T${pad(date.getHours())}:${pad(date.getMinutes())}`;
  };

  return (
    <Field label={label} htmlFor={name} hint={hint} error={error}>
      <input
        id={name}
        name={name}
        type="datetime-local"
        value={toLocalInput(value)}
        onChange={(event) =>
          onChange(event.target.value ? new Date(event.target.value).toISOString() : null)
        }
        className={cn(baseInput, "cursor-pointer", error && "border-red-400")}
      />
    </Field>
  );
};

// A list of plain strings — responsibilities, requirements, bullet lists.
export const StringListField = ({ label, value = [], onChange, placeholder, hint }) => {
  const items = Array.isArray(value) ? value : [];

  const update = (index, next) =>
    onChange(items.map((item, i) => (i === index ? next : item)));

  return (
    <Field label={label} hint={hint}>
      <div className="flex flex-col gap-2">
        {items.map((item, index) => (
          <div key={index} className="flex gap-2">
            <input
              value={item}
              onChange={(event) => update(index, event.target.value)}
              placeholder={placeholder}
              className={baseInput}
            />
            <button
              type="button"
              onClick={() => onChange(items.filter((_, i) => i !== index))}
              className="shrink-0 cursor-pointer rounded-md border border-ink/15 px-2.5 transition-colors hover:border-red-400 hover:text-red-600"
              aria-label={`Remove item ${index + 1}`}
            >
              <Trash2 className="size-4" />
            </button>
          </div>
        ))}
        <button
          type="button"
          onClick={() => onChange([...items, ""])}
          className="flex w-fit cursor-pointer items-center gap-1.5 rounded-md border border-dashed border-ink/25 px-3 py-2 text-sm font-medium transition-colors hover:border-ink"
        >
          <Plus className="size-4" /> Add item
        </button>
      </div>
    </Field>
  );
};

// A repeating group of fields — case study key details, scope, blog sections.
//
// `fields` describes one entry: [{ key, label, type, placeholder }]
// where type is "text" | "textarea" | "list".
//
// This is what makes the JSON columns editable without a bespoke editor per
// content type: the shape is declared, and the component renders it.
export const RepeaterField = ({ label, value = [], onChange, fields = [], addLabel = "Add entry", hint }) => {
  const entries = Array.isArray(value) ? value : [];

  const updateEntry = (index, key, next) =>
    onChange(entries.map((entry, i) => (i === index ? { ...entry, [key]: next } : entry)));

  const blank = Object.fromEntries(
    fields.map((field) => [field.key, field.type === "list" ? [] : ""])
  );

  // reordering matters: these render in sequence on the public page
  const move = (index, direction) => {
    const target = index + direction;
    if (target < 0 || target >= entries.length) return;
    const next = [...entries];
    [next[index], next[target]] = [next[target], next[index]];
    onChange(next);
  };

  return (
    <Field label={label} hint={hint}>
      <div className="flex flex-col gap-3">
        {entries.map((entry, index) => (
          <div key={index} className="rounded-lg border border-ink/15 bg-neutral-50 p-4">
            <div className="mb-3 flex items-center justify-between gap-2">
              <span className="flex items-center gap-1.5 text-xs font-semibold tracking-wide text-ink/45 uppercase">
                <GripVertical className="size-3.5" />
                Entry {index + 1}
              </span>
              <div className="flex gap-1">
                <button
                  type="button"
                  onClick={() => move(index, -1)}
                  disabled={index === 0}
                  className="cursor-pointer rounded px-2 py-1 text-xs font-medium transition-colors hover:bg-white disabled:cursor-not-allowed disabled:opacity-30"
                >
                  ↑
                </button>
                <button
                  type="button"
                  onClick={() => move(index, 1)}
                  disabled={index === entries.length - 1}
                  className="cursor-pointer rounded px-2 py-1 text-xs font-medium transition-colors hover:bg-white disabled:cursor-not-allowed disabled:opacity-30"
                >
                  ↓
                </button>
                <button
                  type="button"
                  onClick={() => onChange(entries.filter((_, i) => i !== index))}
                  className="cursor-pointer rounded px-2 py-1 text-xs font-medium text-red-600 transition-colors hover:bg-white"
                >
                  Remove
                </button>
              </div>
            </div>

            <div className="flex flex-col gap-3">
              {fields.map((field) => {
                if (field.type === "list") {
                  return (
                    <StringListField
                      key={field.key}
                      label={field.label}
                      value={entry[field.key] || []}
                      onChange={(next) => updateEntry(index, field.key, next)}
                      placeholder={field.placeholder}
                    />
                  );
                }

                if (field.type === "textarea") {
                  return (
                    <TextAreaField
                      key={field.key}
                      label={field.label}
                      name={`${field.key}-${index}`}
                      value={entry[field.key]}
                      onChange={(next) => updateEntry(index, field.key, next)}
                      placeholder={field.placeholder}
                      rows={3}
                    />
                  );
                }

                return (
                  <TextField
                    key={field.key}
                    label={field.label}
                    name={`${field.key}-${index}`}
                    value={entry[field.key]}
                    onChange={(next) => updateEntry(index, field.key, next)}
                    placeholder={field.placeholder}
                  />
                );
              })}
            </div>
          </div>
        ))}

        <button
          type="button"
          onClick={() => onChange([...entries, blank])}
          className="flex w-fit cursor-pointer items-center gap-1.5 rounded-md border border-dashed border-ink/25 px-3 py-2 text-sm font-medium transition-colors hover:border-ink"
        >
          <Plus className="size-4" /> {addLabel}
        </button>
      </div>
    </Field>
  );
};

// Image attachment: a URL now, an upload later.
//
// Images are deliberately still URL-based. Final artwork is being swapped in
// first; uploads move to Cloudinary afterwards, and the API already accepts
// either an uploaded file id or an absolute URL in the same field.
export const ImageUrlField = ({ label, name, value, onChange, hint }) => (
  <Field
    label={label}
    htmlFor={name}
    hint={hint || "Paste an image URL. Upload support is added with the media library."}
  >
    <div className="flex flex-col gap-3">
      <input
        id={name}
        name={name}
        type="url"
        value={value ?? ""}
        onChange={(event) => onChange(event.target.value)}
        placeholder="https://..."
        className={baseInput}
      />
      {value && (
        <div className="overflow-hidden rounded-md border border-ink/10 bg-neutral-50">
          <img
            src={value}
            alt=""
            className="max-h-40 w-full object-contain"
            // a broken URL should look broken, not blank
            onError={(event) => {
              event.currentTarget.style.display = "none";
            }}
          />
        </div>
      )}
    </div>
  </Field>
);
