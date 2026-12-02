import ContentList, { publishedColumn, statusColumn, titleColumn } from "@/admin/components/content-list";
import ContentForm from "@/admin/components/content-form";
import { ImageUrlField, RepeaterField, TextAreaField, TextField } from "@/admin/components/form-fields";
import { blogsApi } from "@/services";
import frontend_paths from "@/config/frontend-route-paths";

const BASE = frontend_paths.ADMIN_BLOGS;

export const BlogsList = () => (
  <ContentList
    title="Blogs"
    description="Articles published on the website."
    api={blogsApi}
    basePath={BASE}
    newLabel="New article"
    emptyTitle="No articles yet"
    emptyDescription="Write your first article to publish it on the website."
    columns={[
      titleColumn("tag"),
      { key: "readTime", header: "Read time", hideOnMobile: true, render: (row) => row.readTime || "—" },
      statusColumn,
      publishedColumn,
    ]}
  />
);

// Defaults matter: every field an input binds to must start defined, or React
// switches the input from uncontrolled to controlled and warns.
const initialValues = {
  title: "",
  slug: "",
  tag: "",
  readTime: "",
  excerpt: "",
  sections: [],
  coverImageUrl: "",
  metaTitle: "",
  metaDescription: "",
  status: "draft",
  publishedAt: null,
  sortOrder: 0,
};

export const BlogForm = () => (
  <ContentForm
    title="Blogs"
    basePath={BASE}
    api={blogsApi}
    initialValues={initialValues}
    renderFields={({ values, setValue }) => (
      <>
        <TextField
          label="Title"
          name="title"
          required
          value={values.title}
          onChange={(value) => setValue("title", value)}
          placeholder="The headline readers see"
        />
        <div className="grid gap-5 sm:grid-cols-2">
          <TextField
            label="Tag"
            name="tag"
            value={values.tag}
            onChange={(value) => setValue("tag", value)}
            placeholder="Integrated FM"
            hint="Shown on the card and used for filtering."
          />
          <TextField
            label="Read time"
            name="readTime"
            value={values.readTime}
            onChange={(value) => setValue("readTime", value)}
            placeholder="6 min read"
          />
        </div>
        <TextAreaField
          label="Excerpt"
          name="excerpt"
          value={values.excerpt}
          onChange={(value) => setValue("excerpt", value)}
          hint="The summary on the listing card. Two sentences is usually right."
        />
        <ImageUrlField
          label="Cover image"
          name="coverImageUrl"
          value={values.coverImageUrl}
          onChange={(value) => setValue("coverImageUrl", value)}
        />
        <RepeaterField
          label="Article body"
          value={values.sections}
          onChange={(value) => setValue("sections", value)}
          addLabel="Add section"
          hint="Each section is an optional heading followed by paragraphs."
          fields={[
            { key: "heading", label: "Heading", type: "text", placeholder: "Optional section heading" },
            { key: "paragraphs", label: "Paragraphs", type: "list", placeholder: "One paragraph" },
          ]}
        />
        <div className="grid gap-5 border-t border-ink/10 pt-5 sm:grid-cols-2">
          <TextField
            label="SEO title"
            name="metaTitle"
            value={values.metaTitle}
            onChange={(value) => setValue("metaTitle", value)}
            hint="Falls back to the title."
          />
          <TextField
            label="SEO description"
            name="metaDescription"
            value={values.metaDescription}
            onChange={(value) => setValue("metaDescription", value)}
            hint="Falls back to the excerpt."
          />
        </div>
      </>
    )}
  />
);
