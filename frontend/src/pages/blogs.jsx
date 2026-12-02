import CtaBand from "@/components/common/cta-band";
import ImageCard from "@/components/common/image-card";
import PageHero from "@/components/common/page-hero";
import Reveal from "@/components/common/reveal";
import Section from "@/components/common/section";
import { blogPath } from "@/config/frontend-route-paths";
import { blogs, blogsIndex } from "@/config/resources-data";

const BlogsPage = () => {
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
          {blogs.map((blog, index) => (
            <Reveal key={blog.slug} delay={index * 60} className="h-full">
              <ImageCard
                image={blog.image}
                tag={`${blog.tag} · ${blog.readTime}`}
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
