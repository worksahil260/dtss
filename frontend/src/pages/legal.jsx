import Container from "@/components/common/container";
import PageHero from "@/components/common/page-hero";
import Reveal from "@/components/common/reveal";
import { cookiePolicy, privacyPolicy } from "@/config/legal-data";

const documents = { privacy: privacyPolicy, cookie: cookiePolicy };

// shared template for privacy / cookie policy pages
const LegalPage = ({ type = "privacy" }) => {
  const doc = documents[type];

  return (
    <>
      <PageHero eyebrow="Legal" title={doc.title} description={doc.updated} breadcrumbs={[{ label: doc.title }]} compact />
      <section className="py-16 md:py-24">
        <Container>
          <article className="mx-auto flex max-w-3xl flex-col gap-10">
            <Reveal>
              <p className="text-base leading-relaxed text-ink/75 md:text-lg">{doc.intro}</p>
            </Reveal>
            {doc.sections.map((section) => (
              <Reveal key={section.heading}>
                <h2 className="mb-4 text-2xl font-semibold leading-tight tracking-tight">{section.heading}</h2>
                <div className="flex flex-col gap-4 text-base leading-relaxed text-ink/75">
                  {section.paragraphs?.map((paragraph) => (
                    <p key={paragraph}>{paragraph}</p>
                  ))}
                  {section.bullets?.length > 0 && (
                    <ul className="flex list-disc flex-col gap-2 pl-5">
                      {section.bullets.map((bullet) => (
                        <li key={bullet}>{bullet}</li>
                      ))}
                    </ul>
                  )}
                  {section.after && <p>{section.after}</p>}
                </div>
              </Reveal>
            ))}
          </article>
        </Container>
      </section>
    </>
  );
};

export default LegalPage;
