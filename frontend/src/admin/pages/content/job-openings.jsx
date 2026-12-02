import ContentList, { formatDate, statusColumn, titleColumn } from "@/admin/components/content-list";
import ContentForm from "@/admin/components/content-form";
import {
  DateTimeField,
  SelectField,
  StringListField,
  TextAreaField,
  TextField,
} from "@/admin/components/form-fields";
import { jobOpeningsApi } from "@/services";
import frontend_paths from "@/config/frontend-route-paths";

const BASE = frontend_paths.ADMIN_JOB_OPENINGS;

const EMPLOYMENT_TYPES = [
  { value: "full_time", label: "Full time" },
  { value: "part_time", label: "Part time" },
  { value: "contract", label: "Contract" },
  { value: "internship", label: "Internship" },
];

export const JobOpeningsList = () => (
  <ContentList
    title="Job openings"
    description="Vacancies shown on the careers page."
    api={jobOpeningsApi}
    basePath={BASE}
    newLabel="New opening"
    emptyTitle="No openings yet"
    emptyDescription="Post a vacancy to list it on the careers page."
    columns={[
      titleColumn("location"),
      { key: "experience", header: "Experience", hideOnMobile: true, render: (row) => row.experience || "—" },
      statusColumn,
      {
        key: "closesAt",
        header: "Closes",
        hideOnMobile: true,
        // a role past its closing date drops off the public site automatically,
        // so the list flags it rather than leaving HR to wonder why
        render: (row) => {
          if (!row.closesAt) return <span className="text-ink/45">Open-ended</span>;
          const closed = new Date(row.closesAt) < new Date();
          return (
            <span className={closed ? "text-red-600" : "text-ink/60"}>
              {formatDate(row.closesAt)}
              {closed && " (closed)"}
            </span>
          );
        },
      },
    ]}
  />
);

const initialValues = {
  title: "",
  slug: "",
  industry: "",
  location: "",
  experience: "",
  employmentType: "full_time",
  description: "",
  responsibilities: [],
  requirements: [],
  closesAt: null,
  status: "draft",
  publishedAt: null,
  sortOrder: 0,
};

export const JobOpeningForm = () => (
  <ContentForm
    title="Job openings"
    basePath={BASE}
    api={jobOpeningsApi}
    initialValues={initialValues}
    renderFields={({ values, setValue }) => (
      <>
        <TextField
          label="Job title"
          name="title"
          required
          value={values.title}
          onChange={(value) => setValue("title", value)}
          placeholder="Manager — Operations"
        />
        <div className="grid gap-5 sm:grid-cols-2">
          <TextField
            label="Industry"
            name="industry"
            value={values.industry}
            onChange={(value) => setValue("industry", value)}
            placeholder="Facility management"
          />
          <SelectField
            label="Employment type"
            name="employmentType"
            value={values.employmentType}
            onChange={(value) => setValue("employmentType", value)}
            options={EMPLOYMENT_TYPES}
          />
        </div>
        <div className="grid gap-5 sm:grid-cols-2">
          <TextField
            label="Location"
            name="location"
            value={values.location}
            onChange={(value) => setValue("location", value)}
            placeholder="Bangalore, Mumbai, Delhi"
          />
          <TextField
            label="Experience"
            name="experience"
            value={values.experience}
            onChange={(value) => setValue("experience", value)}
            placeholder="5–8 years from a similar industry"
          />
        </div>
        <TextAreaField
          label="Description"
          name="description"
          value={values.description}
          onChange={(value) => setValue("description", value)}
          rows={5}
        />
        <StringListField
          label="Responsibilities"
          value={values.responsibilities}
          onChange={(value) => setValue("responsibilities", value)}
          placeholder="One responsibility"
        />
        <StringListField
          label="Requirements"
          value={values.requirements}
          onChange={(value) => setValue("requirements", value)}
          placeholder="One requirement"
        />
        <DateTimeField
          label="Closing date"
          name="closesAt"
          value={values.closesAt}
          onChange={(value) => setValue("closesAt", value)}
          hint="After this date the role disappears from the website automatically. Leave blank to keep it open."
        />
      </>
    )}
  />
);
