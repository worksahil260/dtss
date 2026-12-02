import { Navigate, useParams } from "react-router-dom";
import Container from "@/components/common/container";
import CtaBand from "@/components/common/cta-band";
import ImageCard from "@/components/common/image-card";
import PageHero from "@/components/common/page-hero";
import Reveal from "@/components/common/reveal";
import Section from "@/components/common/section";
import SectionHeader from "@/components/common/section-header";
import frontend_paths, { blogPath } from "@/config/frontend-route-paths";
import { blogs, getBlog } from "@/config/resources-data";

const BlogPage = () => {
  const { slug } = useParams();
  const blog = getBlog(slug);


  console.log("blog ", slug);
  console.log("1234")
  
  if (!blog) return <Navigate to={frontend_paths.BLOGS} replace />;

  const others = blogs.filter((item) => item.slug !== slug);

  return (
    <>
      <PageHero
        eyebrow={`${blog.tag} · ${blog.readTime}`}
        title={blog.title}
        description={blog.excerpt}
        breadcrumbs={[{ label: "Blogs", href: frontend_paths.BLOGS }, { label: blog.tag }]}
        image={blog.image}
        imageAlt={blog.title}
      />

      <section className="py-16 md:py-24">
        <Container>
          <article className="mx-auto flex max-w-3xl flex-col gap-10">
            {blog.sections.map((section, index) => (
              <Reveal key={section.heading || index} delay={40}>
                {section.heading && (
                  <h2 className="mb-4 text-2xl font-semibold leading-tight tracking-tight md:text-3xl">{section.heading}</h2>
                )}
                <div className="flex flex-col gap-4 text-base leading-relaxed text-ink/75 md:text-lg">
                  {section.paragraphs?.map((paragraph) => (
                    <p key={paragraph}>{paragraph}</p>
                  ))}
                  {section.bullets?.length > 0 && (
                    <ul className="flex flex-col gap-2 border-l-2 border-brand pl-5">
                      {section.bullets.map((bullet) => (
                        <li key={bullet}>{bullet}</li>
                      ))}
                    </ul>
                  )}
                  {section.after?.map((paragraph) => (
                    <p key={paragraph}>{paragraph}</p>
                  ))}
                </div>
              </Reveal>
            ))}
          </article>
        </Container>
      </section>

      <Section className="bg-neutral-50">
        <SectionHeader eyebrow="Keep reading" title="More from the blog." />
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {others.map((item, index) => (
            <Reveal key={item.slug} delay={index * 60} className="h-full">
              <ImageCard
                image={item.image}
                tag={`${item.tag} · ${item.readTime}`}
                title={item.title}
                description={item.excerpt}
                href={blogPath(item.slug)}
                linkLabel="Read more"
              />
            </Reveal>
          ))}
        </div>
      </Section>

      <CtaBand />
    </>
  );
};


export default BlogPage;
