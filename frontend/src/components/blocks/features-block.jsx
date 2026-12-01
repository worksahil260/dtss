import Reveal from "@/components/common/reveal";
import Section from "@/components/common/section";
import SectionHeader from "@/components/common/section-header";
import { cn } from "@/lib/utils";

const formatIndex = (index) => String(index + 1).padStart(2, "0");

// grid of feature tiles (numbered, optional image per tile); with `image` set the grid sits beside a photo
const FeaturesBlock = ({ eyebrow, title, description, items = [], image, imageAlt, className, dark = false }) => {
  const hasSideImage = Boolean(image);

  return (
    <Section dark={dark} className={cn(!dark && "bg-neutral-50", className)}>
      <SectionHeader eyebrow={eyebrow} title={title} description={description} />
      <div className={cn("grid gap-10", hasSideImage && "lg:grid-cols-[1fr_1.4fr] lg:gap-16")}>
        {hasSideImage && (
          <Reveal className="overflow-hidden rounded-2xl">
            <img src={image} alt={imageAlt || title} loading="lazy" className="h-full min-h-72 w-full object-cover" />
          </Reveal>
        )}
        <div
          className={cn(
            "grid gap-px overflow-hidden rounded-xl border sm:grid-cols-2",
            dark ? "border-white/10 bg-white/10" : "border-ink/10 bg-ink/10",
            !hasSideImage && "lg:grid-cols-3"
          )}
        >
          {items.map((item, index) => (
            <Reveal
              key={item.title}
              delay={index * 60}
              className={cn(
                "group flex flex-col gap-3 p-6 transition-colors",
                dark ? "bg-ink hover:bg-ink-muted" : "bg-white hover:bg-brand/5"
              )}
            >
              {item.image ? (
                <div className="mb-1 aspect-[16/10] overflow-hidden rounded-lg">
                  <img
                    src={item.image}
                    alt={item.title}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
              ) : (
                <span className={cn("text-xs font-semibold", dark ? "text-brand" : "text-ink/40")}>{formatIndex(index)}</span>
              )}
              <h3 className="text-lg font-semibold">{item.title}</h3>
              <p className={cn("text-sm leading-relaxed", dark ? "text-white/65" : "text-ink/70")}>{item.description}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </Section>
  );
};

export default FeaturesBlock;
