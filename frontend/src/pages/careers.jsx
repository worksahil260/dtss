import { Briefcase, MapPin } from "lucide-react";
import CardsBlock from "@/components/blocks/cards-block";
import CtaBand from "@/components/common/cta-band";
import CtaButton from "@/components/common/cta-button";
import PageHero from "@/components/common/page-hero";
import Reveal from "@/components/common/reveal";
import Section from "@/components/common/section";
import SectionHeader from "@/components/common/section-header";
import { careersPage, vacancies, whyDtss } from "@/config/careers-data";
import usePublicContent from "@/hooks/use-public-content";
import { toList, toVacancy } from "@/lib/content-shape";
import { jobOpeningsApi } from "@/services";
import frontend_paths from "@/config/frontend-route-paths";

const CareersPage = () => {
  // Only the role list comes from the API; the section's eyebrow, title and
  // description are page copy and stay in careers-data.js. The API's own
  // `published` scope drops roles past their closing date, which the static
  // list cannot do.
  const { data: roles } = usePublicContent(
    async () => toList(await jobOpeningsApi.publicList({ limit: 100 }), toVacancy),
    vacancies.items
  );

  return (
    <>
      <PageHero
        eyebrow={careersPage.eyebrow}
        title={careersPage.title}
        description={careersPage.description}
        breadcrumbs={[{ label: "Careers" }]}
        image={careersPage.banner}
        imageAlt="We are hiring at DTSS"
        stats={careersPage.stats}
        primaryCta={careersPage.primaryCta}
      />

      <Section id="vacancies" className="bg-neutral-50">
        <SectionHeader eyebrow={vacancies.eyebrow} title={vacancies.title} description={vacancies.description} />
        <div className="flex flex-col gap-4">
          {roles.map((job, index) => (
            <Reveal
              key={job.title}
              delay={index * 60}
              className="grid gap-5 rounded-xl border border-ink/10 bg-white p-6 transition-colors hover:border-brand md:grid-cols-[1.2fr_1fr_1fr_auto] md:items-center md:p-8"
            >
              <div>
                <h3 className="text-xl font-semibold">{job.title}</h3>
                <p className="mt-1 flex items-center gap-1.5 text-sm text-ink/60">
                  <Briefcase className="size-3.5" /> {job.industry}
                </p>
              </div>
              <div className="text-sm">
                <p className="text-xs font-semibold tracking-wide uppercase text-ink/45">Location</p>
                <p className="mt-1 flex items-start gap-1.5 text-ink/80">
                  <MapPin className="mt-0.5 size-3.5 shrink-0" /> {job.location}
                </p>
              </div>
              <div className="text-sm">
                <p className="text-xs font-semibold tracking-wide uppercase text-ink/45">Experience</p>
                <p className="mt-1 text-ink/80">{job.experience}</p>
              </div>
              <CtaButton href={`${frontend_paths.RESUME_UPLOAD}?role=${encodeURIComponent(job.title)}`} label="Apply now" variant="dark" className="md:justify-self-end" />
            </Reveal>
          ))}
        </div>
      </Section>

      <CardsBlock eyebrow={whyDtss.eyebrow} title={whyDtss.title} items={whyDtss.items} columns={4} />

      <CtaBand
        eyebrow="Join us"
        title="Don't see your role? Send us your resume."
        description="We hire supervisors, engineers, site leads and practice heads across India every month."
        primaryCta={{ label: "Upload your resume", href: frontend_paths.RESUME_UPLOAD }}
        secondaryCta={{ label: "Life at DTSS", href: frontend_paths.GALLERY }}
      />
    </>
  );
};

export default CareersPage;
