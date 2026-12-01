import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";
import SmartLink from "./smart-link";

const variantStyles = {
  brand: "bg-brand text-ink hover:bg-brand-dark",
  dark: "bg-ink text-white hover:bg-ink-muted",
  outline: "border border-ink/20 text-ink hover:border-ink hover:bg-ink hover:text-white",
  "outline-light": "border border-white/30 text-white hover:bg-white hover:text-ink",
};

// site-wide call-to-action: renders a link when `href` is given, otherwise a button
const CtaButton = ({
  href,
  label,
  variant = "brand",
  withIcon = true,
  type = "button",
  className,
  ...props
}) => {
  const classes = cn(
    "group/cta inline-flex h-12 cursor-pointer items-center justify-center gap-2 rounded-md px-6 text-sm font-semibold transition-all hover:-translate-y-0.5",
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
      <SmartLink href={href} className={classes} {...props}>
        {content}
      </SmartLink>
    );
  }

  return (
    <button type={type} className={classes} {...props}>
      {content}
    </button>
  );
};

export default CtaButton;
