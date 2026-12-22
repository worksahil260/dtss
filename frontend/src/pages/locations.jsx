import { ArrowUpRight, MapPin } from "lucide-react";
import { Link } from "react-router-dom";
import CtaBand from "@/components/common/cta-band";
import PageHero from "@/components/common/page-hero";
import Reveal from "@/components/common/reveal";
import Section from "@/components/common/section";
import { locationPath } from "@/config/frontend-route-paths";
import { locations, locationsIndex } from "@/config/locations-data";

// The index for the city pages.
//
// It exists mainly so the city pages are not orphans: a page nothing links to
// is a page a crawler has to be told about through the sitemap alone, and it
// carries no internal link equity. This gives each one a real link from a real
// page, and gives visitors a way to find their own city.
const LocationsPage = () => (
  <>
    <PageHero
      eyebrow={locationsIndex.eyebrow}
      title={locationsIndex.title}
      description={locationsIndex.description}
      breadcrumbs={[{ label: "Locations" }]}
      image={locationsIndex.banner}
      imageAlt="DTSS offices across India"
    />

    <Section className="bg-neutral-50">
      <div className="grid gap-5 md:grid-cols-2">
        {locations.map((location, index) => (
          <Reveal key={location.slug} delay={index * 70}>
            <Link
              to={locationPath(location.slug)}
              className="group flex h-full flex-col gap-4 rounded-xl border border-ink/10 bg-white p-6 transition-all duration-300 hover:-translate-y-1 hover:border-brand hover:shadow-[0_20px_50px_-30px_rgba(11,17,32,0.45)] md:p-8"
            >
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="flex items-center gap-1.5 text-xs font-semibold tracking-[0.15em] uppercase text-brand-dark">
                    <MapPin className="size-3.5" />
                    {location.state}
                  </p>
                  <h2 className="mt-2 text-2xl font-semibold tracking-tight">{location.name}</h2>
                </div>
                <ArrowUpRight className="size-5 shrink-0 text-ink/30 transition-transform group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-brand-dark" />
              </div>

              <p className="text-sm leading-relaxed text-ink/70">{location.intro}</p>

              <p className="mt-auto text-xs font-medium text-ink/50">
                {location.offices.length} {location.offices.length === 1 ? "office" : "offices"} ·{" "}
                {location.areas.length} areas covered
              </p>
            </Link>
          </Reveal>
        ))}
      </div>
    </Section>

    <CtaBand />
  </>
);

export default LocationsPage;
