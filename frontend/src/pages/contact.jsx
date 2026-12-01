import { useMemo, useState } from "react";
import { Building2, Mail, MapPin, Phone, Search } from "lucide-react";
import CtaBand from "@/components/common/cta-band";
import PageHero from "@/components/common/page-hero";
import Reveal from "@/components/common/reveal";
import Section from "@/components/common/section";
import SectionHeader from "@/components/common/section-header";
import ContactSection from "@/components/home/contact-section";
import { branchStates, branches, contactPage } from "@/config/contact-data";
import frontend_paths from "@/config/frontend-route-paths";
import { siteInfo } from "@/config/site-data";
import { cn } from "@/lib/utils";

const ContactPage = () => {
  const [state, setState] = useState("All");
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    const term = query.trim().toLowerCase();
    return branches.filter(
      (branch) =>
        (state === "All" || branch.state === state) &&
        (!term || `${branch.name} ${branch.city} ${branch.address} ${branch.landmark}`.toLowerCase().includes(term))
    );
  }, [state, query]);

  return (
    <>
      <PageHero
        eyebrow={contactPage.eyebrow}
        title={contactPage.title}
        description={contactPage.description}
        breadcrumbs={[{ label: "Contact" }]}
        image={contactPage.banner}
        imageAlt="Contact DTSS"
        primaryCta={{ label: "Request a call back", href: "#form" }}
        secondaryCta={{ label: "Find a branch", href: "#branches" }}
      />

      {/* quick contact strip */}
      <Section className="border-b border-ink/10 py-10 md:py-12">
        <div className="grid gap-px overflow-hidden rounded-xl border border-ink/10 bg-ink/10 md:grid-cols-3">
          {[
            { icon: Phone, label: "Call us", value: siteInfo.phone, href: `tel:${siteInfo.phone.replace(/\s/g, "")}`, extra: siteInfo.phoneAlt },
            { icon: Mail, label: "Email us", value: siteInfo.email, href: `mailto:${siteInfo.email}` },
            { icon: Building2, label: "Corporate office", value: siteInfo.address },
          ].map(({ icon: Icon, label, value, href, extra }, index) => (
            <Reveal key={label} delay={index * 60} className="flex items-start gap-4 bg-white p-6">
              <span className="flex size-11 shrink-0 items-center justify-center rounded-lg bg-brand/15 text-brand-dark">
                <Icon className="size-5" />
              </span>
              <div>
                <p className="text-xs font-semibold tracking-wide uppercase text-ink/50">{label}</p>
                {href ? (
                  <a href={href} className="mt-1 block text-base font-semibold hover:text-brand-dark">
                    {value}
                  </a>
                ) : (
                  <p className="mt-1 text-sm leading-relaxed text-ink/80">{value}</p>
                )}
                {extra && <p className="text-sm text-ink/60">{extra}</p>}
              </div>
            </Reveal>
          ))}
        </div>
      </Section>

      <div id="form">
        <ContactSection />
      </div>

      <Section id="branches" className="bg-neutral-50">
        <SectionHeader
          eyebrow="Branch locator"
          title="Pan-India offices."
          description={`${branches.length} offices across ${branchStates.length} states and union territories. Filter by state or search a city.`}
        />

        <div className="mb-8 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div className="flex flex-wrap gap-2">
            {["All", ...branchStates].map((item) => (
              <button
                key={item}
                type="button"
                onClick={() => setState(item)}
                className={cn(
                  "h-9 rounded-md border px-3.5 text-xs font-semibold transition-all",
                  state === item ? "border-ink bg-ink text-white" : "border-ink/15 bg-white text-ink/70 hover:border-ink hover:text-ink"
                )}
              >
                {item}
              </button>
            ))}
          </div>
          <label className="relative block md:w-72">
            <Search className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-ink/40" />
            <input
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search city or landmark"
              className="h-11 w-full rounded-md border border-ink/15 bg-white pr-3 pl-9 text-sm outline-none focus-visible:border-ink"
            />
          </label>
        </div>

        {filtered.length === 0 ? (
          <p className="rounded-xl border border-dashed border-ink/20 bg-white p-10 text-center text-sm text-ink/60">
            No office matches that search. Call {siteInfo.phone} and we will point you to the nearest team.
          </p>
        ) : (
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {filtered.map((branch, index) => (
              <Reveal
                key={branch.name}
                delay={Math.min(index, 8) * 50}
                className={cn(
                  "flex flex-col gap-3 rounded-xl border bg-white p-6 transition-all duration-300 hover:-translate-y-1 hover:border-brand",
                  branch.isHeadOffice ? "border-brand" : "border-ink/10"
                )}
              >
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="text-xs font-semibold tracking-[0.15em] uppercase text-brand-dark">
                      {branch.city} · {branch.state}
                    </p>
                    <h3 className="mt-1 text-lg font-semibold leading-snug">{branch.name}</h3>
                  </div>
                  {branch.isHeadOffice && (
                    <span className="rounded-full bg-brand px-2.5 py-1 text-[10px] font-semibold tracking-wide uppercase">Head office</span>
                  )}
                </div>
                <p className="flex items-start gap-2 text-sm leading-relaxed text-ink/75">
                  <MapPin className="mt-0.5 size-4 shrink-0 text-ink/40" />
                  {branch.address}
                </p>
                <p className="text-xs text-ink/55">Landmark: {branch.landmark}</p>
                <a
                  href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${branch.company} ${branch.address}`)}`}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-auto pt-2 text-sm font-semibold hover:text-brand-dark"
                >
                  Open in Google Maps →
                </a>
              </Reveal>
            ))}
          </div>
        )}
      </Section>

      <CtaBand
        eyebrow="Careers"
        title="Looking for a job instead?"
        description="Supervisors, engineers, site leads and practice heads — see our open roles or upload your resume."
        primaryCta={{ label: "Current vacancies", href: frontend_paths.CAREERS }}
        secondaryCta={{ label: "Upload resume", href: frontend_paths.RESUME_UPLOAD }}
      />
    </>
  );
};

export default ContactPage;
