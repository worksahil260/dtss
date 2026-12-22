import { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import CtaBand from "@/components/common/cta-band";
import PageHero from "@/components/common/page-hero";
import Reveal from "@/components/common/reveal";
import Section from "@/components/common/section";
import { galleryPage, galleryYears } from "@/config/media-data";
import usePublicContent from "@/hooks/use-public-content";
import { toGalleryYear } from "@/lib/content-shape";
import { galleryApi } from "@/services";
import { cn } from "@/lib/utils";

// full-screen image viewer with keyboard navigation
const Lightbox = ({ images, index, onClose, onStep }) => {
  useEffect(() => {
    const onKey = (event) => {
      if (event.key === "Escape") onClose();
      if (event.key === "ArrowRight") onStep(1);
      if (event.key === "ArrowLeft") onStep(-1);
    };
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [onClose, onStep]);

  const image = images[index];

  return (
    <div
      role="dialog"
      aria-modal="true"
      onClick={onClose}
      className="animate-in fade-in fixed inset-0 z-[100] flex items-center justify-center bg-ink/95 p-4 duration-200"
    >
      <button type="button" aria-label="Close" onClick={onClose} className="absolute top-4 right-4 flex size-11 items-center justify-center rounded-full bg-white/10 text-white hover:bg-white/20">
        <X className="size-5" />
      </button>
      <button
        type="button"
        aria-label="Previous"
        onClick={(event) => {
          event.stopPropagation();
          onStep(-1);
        }}
        className="absolute left-4 flex size-11 items-center justify-center rounded-full bg-white/10 text-white hover:bg-white/20"
      >
        <ChevronLeft className="size-5" />
      </button>
      <img
        key={image.src}
        src={image.src}
        alt={image.alt}
        onClick={(event) => event.stopPropagation()}
        className="animate-in zoom-in-95 max-h-[85vh] max-w-full rounded-lg object-contain shadow-2xl duration-300"
      />
      <button
        type="button"
        aria-label="Next"
        onClick={(event) => {
          event.stopPropagation();
          onStep(1);
        }}
        className="absolute right-4 flex size-11 items-center justify-center rounded-full bg-white/10 text-white hover:bg-white/20"
      >
        <ChevronRight className="size-5" />
      </button>
      <p className="absolute bottom-5 text-xs text-white/60">
        {index + 1} / {images.length}
      </p>
    </div>
  );
};

const GalleryPage = () => {
  // The list endpoint already nests each album's images, so the whole gallery
  // arrives in one request rather than one per year.
  const { data: years } = usePublicContent(
    async () => {
      const albums = (await galleryApi.publicList({ limit: 100 }))?.data;
      if (!Array.isArray(albums)) return undefined;
      // An album with no photos yet would render a year tab that opens onto
      // an empty grid — worse than not offering the tab. It stays visible in
      // the admin panel, so nothing is hidden from whoever is filling it.
      return albums.map(toGalleryYear).filter((year) => year.images.length > 0);
    },
    galleryYears
  );

  const [activeYear, setActiveYear] = useState(galleryYears[0]?.year);
  const [lightboxIndex, setLightboxIndex] = useState(null);

  // Falls back to the first year rather than tracking the selection in an
  // effect: when the API's album list replaces the static one, the previously
  // selected year may no longer exist, and `active` must never be undefined.
  const active = years.find((item) => item.year === activeYear) || years[0];
  const images = active?.images || [];

  const step = (direction) =>
    setLightboxIndex((current) => (current + direction + images.length) % images.length);

  return (
    <>
      <PageHero
        eyebrow={galleryPage.eyebrow}
        title={galleryPage.title}
        description={galleryPage.description}
        breadcrumbs={[{ label: "Media" }, { label: "Gallery" }]}
        image={galleryPage.banner}
        imageAlt="DTSS gallery"
      />

      <Section className="bg-neutral-50">
        {/* year tabs */}
        <div className="mb-10 flex flex-wrap gap-2">
          {years.map((year) => (
            <button
              key={year.year}
              type="button"
              onClick={() => setActiveYear(year.year)}
              className={cn(
                "h-11 rounded-md border px-5 text-sm font-semibold transition-all",
                activeYear === year.year
                  ? "border-ink bg-ink text-white"
                  : "border-ink/15 bg-white text-ink/70 hover:border-ink hover:text-ink"
              )}
            >
              {year.label}
              <span className="ml-2 text-xs font-medium opacity-60">{year.images.length}</span>
            </button>
          ))}
        </div>

        <div key={activeYear} className="columns-2 gap-4 md:columns-3 lg:columns-4">
          {images.map((image, index) => (
            <Reveal key={image.src} delay={Math.min(index, 12) * 40} className="mb-4 break-inside-avoid">
              <button
                type="button"
                onClick={() => setLightboxIndex(index)}
                className="group block w-full overflow-hidden rounded-xl border border-ink/10 bg-white"
              >
                <img
                  src={image.src}
                  alt={image.alt}
                  loading="lazy"
                  className="w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </button>
            </Reveal>
          ))}
        </div>
      </Section>

      {lightboxIndex !== null && (
        <Lightbox images={images} index={lightboxIndex} onClose={() => setLightboxIndex(null)} onStep={step} />
      )}

      <CtaBand />
    </>
  );
};

export default GalleryPage;
