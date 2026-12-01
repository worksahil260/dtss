import { ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";
import SmartLink from "./smart-link";

// small inline "Explore ↗" style link used inside cards
const ArrowLink = ({ href = "#", label = "Explore", className }) => {
  return (
    <SmartLink
      href={href}
      className={cn(
        "group/arrow inline-flex items-center gap-1 text-sm font-semibold text-ink transition-colors hover:text-brand-dark",
        className
      )}
    >
      {label}
      <ArrowUpRight className="size-4 transition-transform group-hover/arrow:-translate-y-0.5 group-hover/arrow:translate-x-0.5" />
    </SmartLink>
  );
};

export default ArrowLink;
