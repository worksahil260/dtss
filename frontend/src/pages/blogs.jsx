import CtaBand from "@/components/common/cta-band";
import ImageCard from "@/components/common/image-card";
import PageHero from "@/components/common/page-hero";
import Reveal from "@/components/common/reveal";
import Section from "@/components/common/section";
import { blogPath } from "@/config/frontend-route-paths";
import { blogs as staticBlogs, blogsIndex } from "@/config/resources-data";
import usePublicContent from "@/hooks/use-public-content";
import { toList } from "@/lib/content-shape";
import { blogsApi } from "@/services";

// The listing is prerendered from the static copy and then refreshed from the
// API, so an article published in the admin panel appears without a rebuild
// while crawlers still get real HTML. See use-public-content.js for why it
// starts from the static copy rather than from empty.
//
// limit 100 because the index has no pagination UI; at three posts that is
// academic, and it keeps one published article from falling off the page.
const BlogsPage = () => {
  const { data: posts } = usePublicContent(
    async () => toList(await blogsApi.publicList({ limit: 100 })),
    staticBlogs
  );

  return (
    <>
      <PageHero
        eyebrow={blogsIndex.eyebrow}
        title={blogsIndex.title}
        description={blogsIndex.description}
        breadcrumbs={[{ label: "Blogs" }]}
        image={blogsIndex.banner}
        imageAlt="DTSS blog"
      />
      <Section className="bg-neutral-50">
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {posts.map((blog, index) => (
            <Reveal key={blog.slug} delay={index * 60} className="h-full">
              <ImageCard
                image={blog.image}
                // A post saved without one of these would otherwise render a
                // stray "·" between two blanks.
                tag={[blog.tag, blog.readTime].filter(Boolean).join(" · ")}
                title={blog.title}
                description={blog.excerpt}
                href={blogPath(blog.slug)}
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

export default BlogsPage;
