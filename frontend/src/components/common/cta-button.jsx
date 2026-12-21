import { ArrowRight } from "lucide-react";
import { useLocation } from "react-router-dom";
import { cn } from "@/lib/utils";
import { trackCtaClick } from "@/utils/gtm";
import SmartLink from "./smart-link";

const variantStyles = {
  brand: "bg-brand text-ink hover:bg-brand-dark",
  dark: "bg-ink text-white hover:bg-ink-muted",
  outline: "border border-ink/20 text-ink hover:border-ink hover:bg-ink hover:text-white",
  "outline-light": "border border-white/30 text-white hover:bg-white hover:text-ink",
};

// site-wide call-to-action: renders a link when `href` is given, otherwise a button
//
// ANALYTICS: clicks are reported as a `cta_click` event from here rather than
// from each of the ~60 call sites, so adding a CTA anywhere is tracked without
// the author having to remember. `track={false}` opts a button out — used for
// navigational buttons that carry no commercial meaning.
const CtaButton = ({
  href,
  label,
  variant = "brand",
  withIcon = true,
  type = "button",
  className,
  track = true,
  onClick,
  ...props
}) => {
  const { pathname } = useLocation();

  const handleClick = (event) => {
    // The caller's own handler runs first and is never swallowed — a tracking
    // failure must not be able to stop a form submitting or a modal opening.
    onClick?.(event);
    if (track && label) trackCtaClick(label, pathname, href);
  };
  const classes = cn(
    "group/cta inline-flex h-12 cursor-pointer items-center justify-center gap-2 rounded-md px-6 text-sm font-semibold transition-all hover:-translate-y-0.5",
    // Submitting state for the form buttons. The lift has to be cancelled too,
    // or a disabled button still rises under the cursor as if it were live.
    "disabled:cursor-not-allowed disabled:opacity-60 disabled:hover:translate-y-0",
    variantStyles[variant],
    className
  );

  const content = (
    <>
      {label}
      {withIcon && (
        <ArrowRight className="size-4 transition-transform group-hover/cta:translate-x-0.5" />
      )}
    </>
  );

  if (href) {
    return (
      <SmartLink href={href} className={classes} onClick={handleClick} {...props}>
        {content}
      </SmartLink>
    );
  }

  return (
    <button type={type} className={classes} onClick={handleClick} {...props}>
      {content}
    </button>
  );
};

export default CtaButton;
