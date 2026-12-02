import ContentList, { publishedColumn, statusColumn, titleColumn } from "@/admin/components/content-list";
import ContentForm from "@/admin/components/content-form";
import { ImageUrlField, TextAreaField, TextField } from "@/admin/components/form-fields";
import { samparkApi } from "@/services";
import frontend_paths from "@/config/frontend-route-paths";

const BASE = frontend_paths.ADMIN_SAMPARK;

export const SamparkList = () => (
  <ContentList
    title="Sampark"
    description="Quarterly newsletter issues."
    api={samparkApi}
    basePath={BASE}
    newLabel="New issue"
    emptyTitle="No issues yet"
    emptyDescription="Add a newsletter issue to publish it on the website."
    columns={[
      titleColumn("year"),
      { key: "quarter", header: "Quarter", hideOnMobile: true, render: (row) => row.quarter || "—" },
      statusColumn,
      publishedColumn,
    ]}
  />
);

const initialValues = {
  title: "",
  slug: "",
  year: "",
  quarter: "",
  description: "",
  coverImageUrl: "",
  pdfUrl: "",
  status: "draft",
  publishedAt: null,
  sortOrder: 0,
};

export const SamparkForm = () => (
  <ContentForm
    title="Sampark"
    basePath={BASE}
    api={samparkApi}
    initialValues={initialValues}
    renderFields={({ values, setValue }) => (
      <>
        <TextField
          label="Issue title"
          name="title"
          required
          value={values.title}
          onChange={(value) => setValue("title", value)}
          placeholder="Sampark Q1 26-27"
        />
        <div className="grid gap-5 sm:grid-cols-2">
          <TextField
            label="Financial year"
            name="year"
            value={values.year}
            onChange={(value) => setValue("year", value)}
            placeholder="2026-27"
          />
          <TextField
            label="Quarter"
            name="quarter"
            value={values.quarter}
            onChange={(value) => setValue("quarter", value)}
            placeholder="Q1"
          />
        </div>
        <TextAreaField
          label="Description"
          name="description"
          value={values.description}
          onChange={(value) => setValue("description", value)}
          rows={3}
        />
        <ImageUrlField
          label="Cover image"
          name="coverImageUrl"
          value={values.coverImageUrl}
          onChange={(value) => setValue("coverImageUrl", value)}
        />
        <TextField
          label="PDF URL"
          name="pdfUrl"
          type="url"
          value={values.pdfUrl}
          onChange={(value) => setValue("pdfUrl", value)}
          placeholder="https://..."
          hint="The issue readers download. PDF upload arrives with the media library."
        />
      </>
    )}
  />
);
