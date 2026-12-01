import { cn } from "@/lib/utils";

// dtss.in service / model icons are white (or brand yellow) on transparent, so they sit on a dark tile
const IconBadge = ({ src, alt = "", size = "md", className }) => {
  return (
    <span
      className={cn(
        "flex shrink-0 items-center justify-center rounded-lg bg-ink transition-transform duration-300 group-hover:scale-105",
        size === "sm" && "size-10 p-2",
        size === "md" && "size-14 p-3",
        size === "lg" && "size-16 p-3.5",
        className
      )}
    >
      <img src={src} alt={alt} loading="lazy" className="h-full w-full object-contain" />
    </span>
  );
};

export default IconBadge;
