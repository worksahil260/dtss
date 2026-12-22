import { Download } from "lucide-react";
import CtaBand from "@/components/common/cta-band";
import PageHero from "@/components/common/page-hero";
import Reveal from "@/components/common/reveal";
import Section from "@/components/common/section";
import SectionHeader from "@/components/common/section-header";
import { samparkIssues as staticIssues, samparkPage } from "@/config/media-data";
import usePublicContent from "@/hooks/use-public-content";
import { toList, toSamparkIssue } from "@/lib/content-shape";
import { samparkApi } from "@/services";

const SamparkPage = () => {
  const { data: issues } = usePublicContent(
    async () => toList(await samparkApi.publicList({ limit: 100 }), toSamparkIssue),
    staticIssues
  );

  // The hero shows the newest issue's cover. Guarded because the API could
  // return an empty list — a page with no issues should still render.
  const latest = issues[0];

  return (
    <>
      <PageHero
        eyebrow={samparkPage.eyebrow}
        title={samparkPage.title}
        description={samparkPage.description}
        breadcrumbs={[{ label: "Media" }, { label: "Sampark" }]}
        image={latest?.cover}
        imageAlt="Latest Sampark issue"
      />
      <Section className="bg-neutral-50">
        <SectionHeader eyebrow="All issues" title="Read every edition." description="Click an issue to open the PDF." />
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {issues.map((issue, index) => (
            <Reveal key={issue.slug || issue.title} delay={index * 60}>
              <a
                href={issue.file}
                target="_blank"
                rel="noreferrer"
                className="group flex h-full flex-col overflow-hidden rounded-xl border border-ink/10 bg-white transition-all duration-300 hover:-translate-y-1 hover:border-brand hover:shadow-[0_20px_50px_-30px_rgba(11,17,32,0.45)]"
              >
                <div className="aspect-[3/4] overflow-hidden bg-neutral-100">
                  <img
                    src={issue.cover}
                    alt={issue.title}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="flex items-center justify-between gap-3 p-5">
                  <div>
                    <p className="text-xs font-semibold tracking-[0.15em] uppercase text-brand-dark">{issue.year}</p>
                    <h3 className="mt-1 text-base font-semibold">{issue.title}</h3>
                  </div>
                  <Download className="size-5 shrink-0 text-ink/40 transition-colors group-hover:text-brand-dark" />
                </div>
              </a>
            </Reveal>
          ))}
        </div>
      </Section>
      <CtaBand />
    </>
  );
};

export default SamparkPage;
