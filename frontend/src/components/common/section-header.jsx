import { cn } from "@/lib/utils";
import Reveal from "./reveal";

const SectionHeader = ({
  eyebrow,
  title,
  description,
  action,
  align = "left",
  className,
}) => {
  const isCenter = align === "center";

  return (
    <Reveal
      className={cn(
        "mb-10 flex flex-col gap-6 md:mb-14 md:flex-row md:items-end md:justify-between",
        isCenter && "md:flex-col md:items-center md:text-center",
        className
      )}
    >
      <div className={cn("max-w-3xl", isCenter && "mx-auto")}>
        {eyebrow && (
          <p className="mb-3 text-xs font-semibold tracking-[0.2em] uppercase text-brand">
            {eyebrow}
          </p>
        )}
        <h2 className="text-3xl font-semibold leading-tight tracking-tight md:text-5xl">
          {title}
        </h2>
        {description && (
          <p className="mt-4 max-w-2xl text-base leading-relaxed opacity-70 md:text-lg">
            {description}
          </p>
        )}
      </div>
      {action && <div className="shrink-0">{action}</div>}
    </Reveal>
  );
};

export default SectionHeader;
