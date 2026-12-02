import ContentList, { publishedColumn, statusColumn, titleColumn } from "@/admin/components/content-list";
import ContentForm from "@/admin/components/content-form";
import { ImageUrlField, RepeaterField, TextAreaField, TextField } from "@/admin/components/form-fields";
import { caseStudiesApi } from "@/services";
import frontend_paths from "@/config/frontend-route-paths";

const BASE = frontend_paths.ADMIN_CASE_STUDIES;

export const CaseStudiesList = () => (
  <ContentList
    title="Case studies"
    description="Client transformations published on the website."
    api={caseStudiesApi}
    basePath={BASE}
    newLabel="New case study"
    emptyTitle="No case studies yet"
    emptyDescription="Add a case study to showcase a client outcome."
    columns={[
      titleColumn("sector"),
      statusColumn,
      publishedColumn,
    ]}
  />
);

const initialValues = {
  title: "",
  slug: "",
  sector: "",
  summary: "",
  keyDetails: [],
  scope: [],
  transformations: [],
  coverImageUrl: "",
  metaTitle: "",
  metaDescription: "",
  status: "draft",
  publishedAt: null,
  sortOrder: 0,
};

export const CaseStudyForm = () => (
  <ContentForm
    title="Case studies"
    basePath={BASE}
    api={caseStudiesApi}
    initialValues={initialValues}
    renderFields={({ values, setValue }) => (
      <>
        <TextField
          label="Title"
          name="title"
          required
          value={values.title}
          onChange={(value) => setValue("title", value)}
          placeholder="Transforming IFM services in…"
        />
        <TextField
          label="Sector"
          name="sector"
          value={values.sector}
          onChange={(value) => setValue("sector", value)}
          placeholder="Pharmaceutical"
          hint="Must match an industry name to filter correctly."
        />
        <TextAreaField
          label="Summary"
          name="summary"
          value={values.summary}
          onChange={(value) => setValue("summary", value)}
          hint="The short version shown on the listing card."
        />
        <ImageUrlField
          label="Cover image"
          name="coverImageUrl"
          value={values.coverImageUrl}
          onChange={(value) => setValue("coverImageUrl", value)}
        />
        <RepeaterField
          label="Key details"
          value={values.keyDetails}
          onChange={(value) => setValue("keyDetails", value)}
          addLabel="Add detail"
          hint="The figures strip — area, manpower, serving since."
          fields={[
            { key: "label", label: "Label", type: "text", placeholder: "Total area" },
            { key: "value", label: "Value", type: "text", placeholder: "0.4 mn sq. ft." },
          ]}
        />
        <RepeaterField
          label="Scope of services"
          value={values.scope}
          onChange={(value) => setValue("scope", value)}
          addLabel="Add service"
          fields={[
            { key: "title", label: "Service", type: "text", placeholder: "Soft Services" },
            { key: "description", label: "Description", type: "textarea", placeholder: "What was delivered" },
          ]}
        />
        <RepeaterField
          label="Transformations"
          value={values.transformations}
          onChange={(value) => setValue("transformations", value)}
          addLabel="Add transformation"
          hint="The challenge, what DTSS did, and the value delivered."
          fields={[
            { key: "challenge", label: "Challenge", type: "text", placeholder: "Multiple vendors for multiple services" },
            { key: "solution", label: "Solution", type: "text", placeholder: "Integrated under DTSS" },
            { key: "value", label: "Value delivered", type: "list", placeholder: "One outcome" },
          ]}
        />
      </>
    )}
  />
);
