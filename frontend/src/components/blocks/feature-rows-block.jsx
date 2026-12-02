import { useState } from "react";
import { Play } from "lucide-react";
import CheckList from "@/components/common/check-list";
import Reveal from "@/components/common/reveal";
import Section from "@/components/common/section";
import SectionHeader from "@/components/common/section-header";
import VideoModal from "@/components/common/video-modal";
import { cn } from "@/lib/utils";
import { SIDE_IMAGE_ASPECT } from "@/lib/media";

// alternating image / copy rows, each with its own check list (used for automation machines)
const FeatureRowsBlock = ({ eyebrow, title, description, items = [] }) => {
  const [activeVideo, setActiveVideo] = useState(null);

  return (
    <Section>
      <SectionHeader eyebrow={eyebrow} title={title} description={description} />
      <div className="flex flex-col gap-16 md:gap-24">
        {items.map((item, index) => {
          const reverse = index % 2 === 1;
          const hasVideo = Boolean(item.video);
          return (
            <div key={item.title} className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
              <Reveal className={cn(reverse && "lg:order-2")}>
                <div
                  role={hasVideo ? "button" : undefined}
                  tabIndex={hasVideo ? 0 : undefined}
                  onClick={hasVideo ? () => setActiveVideo(item) : undefined}
                  onKeyDown={hasVideo ? (event) => event.key === "Enter" && setActiveVideo(item) : undefined}
                  className={cn("group relative overflow-hidden rounded-2xl bg-neutral-50", hasVideo && "cursor-pointer")}
                >
                  <img
                    src={item.image}
                    alt={item.title}
                    loading="lazy"
                    className={cn(SIDE_IMAGE_ASPECT, "w-full object-cover transition-transform duration-700 group-hover:scale-105")}
                  />
                  {hasVideo && (
                    <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 bg-ink/40 p-6 text-center text-white transition-colors group-hover:bg-ink/50">
                      <span className="flex size-16 items-center justify-center rounded-full bg-brand text-ink shadow-lg transition-transform group-hover:scale-110">
                        <Play className="ml-1 size-6" />
                      </span>
                      <span className="text-xs font-semibold tracking-[0.2em] uppercase">{item.videoLabel || "Watch the video"}</span>
                    </div>
                  )}
                </div>
              </Reveal>
              <Reveal delay={120} className={cn(reverse && "lg:order-1")}>
                <span className="text-xs font-semibold text-ink/40">{String(index + 1).padStart(2, "0")}</span>
                <h3 className="mt-2 text-2xl font-semibold tracking-tight md:text-3xl">{item.title}</h3>
                <p className="mt-4 text-base leading-relaxed text-ink/70 md:text-lg">{item.description}</p>
                {item.list?.length > 0 && (
                  <div className="mt-6 border-t border-ink/10 pt-6">
                    {item.listTitle && <h4 className="mb-4 text-sm font-semibold tracking-wide uppercase">{item.listTitle}</h4>}
                    <CheckList items={item.list} columns={item.list.length > 5 ? 2 : 1} />
                  </div>
                )}
              </Reveal>
            </div>
          );
        })}
      </div>

      {activeVideo && (
        <VideoModal url={activeVideo.video} title={activeVideo.videoLabel || activeVideo.title} onClose={() => setActiveVideo(null)} />
      )}
    </Section>
  );
};

export default FeatureRowsBlock;
