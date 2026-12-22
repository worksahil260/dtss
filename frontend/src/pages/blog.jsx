import { Navigate, useParams } from "react-router-dom";
import Container from "@/components/common/container";
import CtaBand from "@/components/common/cta-band";
import ImageCard from "@/components/common/image-card";
import PageHero from "@/components/common/page-hero";
import Reveal from "@/components/common/reveal";
import Section from "@/components/common/section";
import SectionHeader from "@/components/common/section-header";
import frontend_paths, { blogPath } from "@/config/frontend-route-paths";
import { blogs as staticBlogs, getBlog } from "@/config/resources-data";
import usePublicContent from "@/hooks/use-public-content";
import { toBlog } from "@/lib/content-shape";
import { blogsApi } from "@/services";

const BlogPage = () => {
  const { slug } = useParams();

  // The prerendered copy, when this post was in the static config at build
  // time. A post written in the admin panel since then has no fallback and
  // arrives entirely from the API below.
  const staticPost = getBlog(slug);

  const { data, loading } = usePublicContent(
    async () => {
      const payload = await blogsApi.publicDetail(slug);
      // The endpoint answers { post, related }. Both are used: `related` is
      // the API's own "same tag" selection, which is better than listing every
      // other post, and it already excludes this one.
      return {
        post: toBlog(payload?.post) || null,
        related: Array.isArray(payload?.related) ? payload.related.map(toBlog) : null,
      };
    },
    staticPost ? { post: staticPost, related: null } : undefined,
    [slug]
  );

  const blog = data?.post;

  // ORDER MATTERS HERE. A post that exists only in the database has no static
  // fallback, so `blog` is undefined on first render — redirecting on that
  // would bounce every newly published article back to the index before its
  // request had a chance to answer. Wait for the fetch to settle first.
  if (!blog && loading) return null;

  // Settled with nothing: either the API returned no such post, or it was
  // unreachable and there was no prerendered copy to fall back on. Both mean
  // this URL has nothing to show.
  if (!blog) return <Navigate to={frontend_paths.BLOGS} replace />;

  // Prefer the API's related list; fall back to "every other static post" so
  // the section is never empty on a prerendered page or with the API down.
  const others =
    data?.related?.length > 0
      ? data.related
      : staticBlogs.filter((item) => item.slug !== slug);

  const sections = Array.isArray(blog.sections) ? blog.sections : [];

  return (
    <>
      <PageHero
        eyebrow={[blog.tag, blog.readTime].filter(Boolean).join(" · ")}
        title={blog.title}
        description={blog.excerpt}
        breadcrumbs={[{ label: "Blogs", href: frontend_paths.BLOGS }, { label: blog.tag }]}
        image={blog.image}
        imageAlt={blog.title}
      />

      <section className="py-16 md:py-24">
        <Container>
          <article className="mx-auto flex max-w-3xl flex-col gap-10">
            {sections.map((section, index) => (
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
                tag={[item.tag, item.readTime].filter(Boolean).join(" · ")}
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
