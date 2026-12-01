import { ChevronRight } from "lucide-react";
import { Link } from "react-router-dom";
import Container from "@/components/common/container";
import CtaButton from "@/components/common/cta-button";
import StatItem from "@/components/common/stat-item";
import frontend_paths from "@/config/frontend-route-paths";
import { cn } from "@/lib/utils";

// breadcrumb trail rendered above the page title
const Breadcrumbs = ({ items = [] }) => (
  <nav aria-label="Breadcrumb" className="mb-6 flex flex-wrap items-center gap-1.5 text-xs text-white/60">
    <Link to={frontend_paths.HOME} className="transition-colors hover:text-white">
      Home
    </Link>
    {items.map((item, index) => (
      <span key={`${item.label}-${index}`} className="flex items-center gap-1.5">
        <ChevronRight className="size-3.5" />
        {item.href ? (
          <Link to={item.href} className="transition-colors hover:text-white">
            {item.label}
          </Link>
        ) : (
          <span className="text-white">{item.label}</span>
        )}
      </span>
    ))}
  </nav>
);

// dark banner used at the top of every internal page: breadcrumb, eyebrow, title,
// description, optional image on the right and an optional stats strip underneath
const PageHero = ({
  eyebrow,
  title,
  description,
  breadcrumbs,
  image,
  imageAlt,
  stats,
  primaryCta,
  secondaryCta,
  compact = false,
}) => {
  const hasImage = Boolean(image);

  return (
    <section className="relative overflow-hidden bg-ink text-white">
      {/* soft brand glow in the corner */}
      <div className="pointer-events-none absolute -top-40 -right-40 size-[520px] rounded-full bg-brand/15 blur-3xl" />

      <Container className={cn("relative py-14 md:py-20", compact && "md:py-16")}>
        <div className={cn("grid items-center gap-10", hasImage && "lg:grid-cols-[1.1fr_1fr] lg:gap-16")}>
          <div className="animate-in fade-in slide-in-from-bottom-4 duration-700">
            <Breadcrumbs items={breadcrumbs} />
            {eyebrow && (
              <p className="mb-3 text-xs font-semibold tracking-[0.2em] uppercase text-brand">{eyebrow}</p>
            )}
            <h1 className="text-4xl font-semibold leading-[1.05] tracking-tight md:text-6xl">{title}</h1>
            {description && (
              <p className="mt-6 max-w-2xl text-base leading-relaxed text-white/70 md:text-lg">{description}</p>
            )}
            {(primaryCta || secondaryCta) && (
              <div className="mt-8 flex flex-wrap gap-3">
                {primaryCta && <CtaButton {...primaryCta} />}
                {secondaryCta && <CtaButton {...secondaryCta} variant="outline-light" withIcon={false} />}
              </div>
            )}
          </div>

          {hasImage && (
            <div className="animate-in fade-in slide-in-from-right-6 overflow-hidden rounded-2xl border border-white/10 duration-700 delay-150">
              <img
                src={image}
                alt={imageAlt || title}
                className="aspect-[16/10] w-full object-cover transition-transform duration-[1200ms] hover:scale-105"
              />
            </div>
          )}
        </div>

        {stats?.length > 0 && (
          <div className="mt-14 grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-white/10 bg-white/10 md:grid-cols-4">
            {stats.map((stat) => (
              <StatItem key={stat.label} {...stat} light className="bg-ink p-6" />
            ))}
          </div>
        )}
      </Container>
    </section>
  );
};

export default PageHero;
