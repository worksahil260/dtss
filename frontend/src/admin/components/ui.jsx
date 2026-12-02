import { cn } from "@/lib/utils";

// Small presentational building blocks shared across every admin screen.
// Kept in one file because each is a handful of lines — splitting them into
// separate modules would be more imports than code.

export const Card = ({ className, children, ...props }) => (
  <div className={cn("rounded-xl border border-ink/10 bg-white", className)} {...props}>
    {children}
  </div>
);

export const PageHeader = ({ title, description, action }) => (
  <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
    <div>
      <h1 className="text-2xl font-semibold tracking-tight">{title}</h1>
      {description && <p className="mt-1 text-sm text-ink/60">{description}</p>}
    </div>
    {action && <div className="shrink-0">{action}</div>}
  </div>
);

// Colour carries meaning here, but never on its own — the label is always
// present, so the status is readable without relying on colour perception.
const toneStyles = {
  neutral: "bg-ink/8 text-ink/70",
  info: "bg-blue-50 text-blue-700",
  success: "bg-emerald-50 text-emerald-700",
  warning: "bg-amber-50 text-amber-700",
  danger: "bg-red-50 text-red-700",
  brand: "bg-brand/20 text-brand-dark",
};

export const Badge = ({ tone = "neutral", className, children }) => (
  <span
    className={cn(
      "inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold whitespace-nowrap",
      toneStyles[tone] || toneStyles.neutral,
      className
    )}
  >
    {children}
  </span>
);

// maps the backend's status enums onto a tone
export const STATUS_TONES = {
  // enquiries
  new: "info",
  contacted: "warning",
  qualified: "success",
  closed: "neutral",
  spam: "danger",
  // applications
  shortlisted: "success",
  interviewing: "warning",
  rejected: "danger",
  hired: "success",
  // content
  draft: "neutral",
  published: "success",
  archived: "warning",
};

export const StatusBadge = ({ status }) => (
  <Badge tone={STATUS_TONES[status] || "neutral"}>{String(status || "").replace(/_/g, " ")}</Badge>
);

export const EmptyState = ({ title, description, action }) => (
  <div className="flex flex-col items-center justify-center gap-3 px-6 py-16 text-center">
    <h3 className="text-base font-semibold">{title}</h3>
    {description && <p className="max-w-sm text-sm text-ink/60">{description}</p>}
    {action}
  </div>
);

export const Spinner = ({ className }) => (
  <span
    role="status"
    aria-label="Loading"
    className={cn(
      "inline-block size-4 animate-spin rounded-full border-2 border-current border-t-transparent",
      className
    )}
  />
);

// Full-area loading state for a panel that has not loaded yet
export const LoadingBlock = ({ label = "Loading" }) => (
  <div className="flex items-center justify-center gap-3 py-16 text-sm text-ink/50">
    <Spinner />
    {label}
  </div>
);

export const ErrorBlock = ({ message, onRetry }) => (
  <div className="flex flex-col items-center justify-center gap-3 px-6 py-16 text-center">
    <p className="text-sm font-medium text-red-700">{message || "Something went wrong"}</p>
    {onRetry && (
      <button
        type="button"
        onClick={onRetry}
        className="cursor-pointer rounded-md border border-ink/15 px-4 py-2 text-sm font-semibold transition-colors hover:border-ink"
      >
        Try again
      </button>
    )}
  </div>
);
