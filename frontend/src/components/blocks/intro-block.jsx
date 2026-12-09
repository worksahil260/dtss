import { useState } from "react";
import { Play } from "lucide-react";
import CheckList from "@/components/common/check-list";
import Reveal from "@/components/common/reveal";
import Section from "@/components/common/section";
import VideoModal from "@/components/common/video-modal";
import { cn } from "@/lib/utils";
import { SIDE_GRAPHIC_FRAME, SIDE_IMAGE_ASPECT } from "@/lib/media";

// two-column copy + image block, optionally with a check list under the paragraphs
// and a play overlay that opens `videoUrl` in a modal
const IntroBlock = ({
  eyebrow,
  title,
  paragraphs = [],
  listTitle,
  list = [],
  image,
  imageAlt,
  videoUrl,
  videoLabel = "Watch the video",
  reverse = false,
  // the image is a diagram/infographic rather than a photo, so it must not be
  // cropped — see SIDE_GRAPHIC_FRAME
  graphic = false,
  className,
  children,
}) => {
  const [isVideoOpen, setIsVideoOpen] = useState(false);
  const hasVideo = Boolean(videoUrl);

  return (
    <Section className={className}>
      <div className={cn("grid items-center gap-12 lg:grid-cols-2 lg:gap-20", !image && "lg:grid-cols-1")}>
        <Reveal className={cn(reverse && image && "lg:order-2")}>
          {eyebrow && (
            <p className="mb-3 text-xs font-semibold tracking-[0.2em] uppercase text-brand">{eyebrow}</p>
          )}
          <h2 className="text-3xl font-semibold leading-tight tracking-tight md:text-5xl">{title}</h2>
          <div className="mt-5 flex flex-col gap-4 text-base leading-relaxed text-ink/70 md:text-lg">
            {paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
          {list.length > 0 && (
            <div className="mt-8 border-t border-ink/10 pt-8">
              {listTitle && <h3 className="mb-4 text-lg font-semibold">{listTitle}</h3>}
              <CheckList items={list} columns={list.length > 5 ? 2 : 1} />
            </div>
          )}
          {children}
        </Reveal>

        {image && (
          <Reveal delay={150} className={cn(reverse && "lg:order-1")}>
            <div
              role={hasVideo ? "button" : undefined}
              tabIndex={hasVideo ? 0 : undefined}
              onClick={hasVideo ? () => setIsVideoOpen(true) : undefined}
              onKeyDown={hasVideo ? (event) => event.key === "Enter" && setIsVideoOpen(true) : undefined}
              className={cn("group relative overflow-hidden rounded-2xl", hasVideo && "cursor-pointer")}
            >
              <img
                src={image}
                alt={imageAlt || title}
                loading="lazy"
                className={cn(
                  graphic
                    ? SIDE_GRAPHIC_FRAME
                    : [SIDE_IMAGE_ASPECT, "w-full object-contain transition-transform duration-700 group-hover:scale-105"],
                )}
              />
              {hasVideo && (
                <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 bg-ink/40 text-white transition-colors group-hover:bg-ink/50">
                  <span className="flex size-16 items-center justify-center rounded-full bg-brand text-ink shadow-lg transition-transform group-hover:scale-110">
                    <Play className="ml-1 size-6" />
                  </span>
                  <span className="text-xs font-semibold tracking-[0.2em] uppercase">{videoLabel}</span>
                </div>
              )}
            </div>
          </Reveal>
        )}
      </div>

      {isVideoOpen && <VideoModal url={videoUrl} title={videoLabel} onClose={() => setIsVideoOpen(false)} />}
    </Section>
  );
};

export default IntroBlock;
