import { Check } from "lucide-react";
import { cn } from "@/lib/utils";

// bullet list with brand check marks, used for "what's included" style content
const CheckList = ({ items = [], columns = 1, light = false, className }) => {
  return (
    <ul
      className={cn(
        "grid gap-3",
        columns === 2 && "sm:grid-cols-2",
        columns === 3 && "sm:grid-cols-2 lg:grid-cols-3",
        className
      )}
    >
      {items.map((item) => (
        <li key={item} className="flex items-start gap-3 text-sm font-medium leading-relaxed md:text-base">
          <span
            className={cn(
              "mt-0.5 flex size-6 shrink-0 items-center justify-center rounded-full",
              light ? "bg-brand text-ink" : "bg-brand/20 text-brand-dark"
            )}
          >
            <Check className="size-3.5" />
          </span>
          <span className={light ? "text-white/85" : "text-ink/80"}>{item}</span>
        </li>
      ))}
    </ul>
  );
};

export default CheckList;
