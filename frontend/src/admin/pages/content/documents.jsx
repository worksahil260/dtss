import { useCallback, useEffect, useRef, useState } from "react";
import { useParams } from "react-router-dom";
import { ExternalLink, Trash2, Upload } from "lucide-react";
import { toast } from "react-toastify";
import ContentList, { statusColumn } from "@/admin/components/content-list";
import ContentForm from "@/admin/components/content-form";
import { SelectField, TextAreaField, TextField } from "@/admin/components/form-fields";
import { Badge, Card, EmptyState, LoadingBlock, Spinner } from "@/admin/components/ui";
import {
  addGroupDocument,
  deleteGroupDocument,
  documentsApi,
  listGroupDocuments,
} from "@/services";
import frontend_paths from "@/config/frontend-route-paths";

const BASE = frontend_paths.ADMIN_DOCUMENTS;

// Fixed by the compliance page layout, not by an editor — a fifth category
// would be a design change, so these are not user-editable.
const CATEGORIES = [
  { value: "csr", label: "Corporate Social Responsibility" },
  { value: "annual_reports", label: "Annual Reports" },
  { value: "client_statutory", label: "Client Statutory Compliance" },
  { value: "policies", label: "Policies" },
];

const categoryLabel = (value) =>
  CATEGORIES.find((category) => category.value === value)?.label || value;

export const DocumentsList = () => (
  <ContentList
    title="Documents"
    description="The compliance library — CSR, annual reports, statutory filings and policies."
    api={documentsApi}
    basePath={BASE}
    newLabel="New group"
    emptyTitle="No document groups yet"
    emptyDescription="Create a group — a financial year or a month — then add files to it."
    columns={[
      {
        key: "title",
        header: "Group",
        render: (row) => (
          <div>
            <p className="font-medium">{row.title}</p>
            {row.clientName && <p className="text-xs text-ink/55">{row.clientName}</p>}
          </div>
        ),
      },
      {
        key: "category",
        header: "Category",
        hideOnMobile: true,
        render: (row) => <Badge tone="neutral">{categoryLabel(row.category)}</Badge>,
      },
      {
        key: "documents",
        header: "Files",
        hideOnMobile: true,
        render: (row) => `${row.documents?.length ?? 0}`,
      },
      statusColumn,
    ]}
  />
);

// Files inside one group. Same reasoning as gallery photos — adding a PDF is
// the point of opening a group, so it sits on the same screen.
const GroupDocuments = ({ groupId }) => {
  const [documents, setDocuments] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isUploading, setIsUploading] = useState(false);
  const [label, setLabel] = useState("");
  const [busyId, setBusyId] = useState(null);
  const fileInputRef = useRef(null);

  const load = useCallback(async () => {
    setIsLoading(true);
    try {
      const { documents: list } = await listGroupDocuments(groupId);
      setDocuments(list || []);
    } catch {
      toast.error("Could not load this group's files");
    } finally {
      setIsLoading(false);
    }
  }, [groupId]);

  useEffect(() => {
    load();
  }, [load]);

  const handleUpload = async (event) => {
    const file = event.target.files?.[0];
    if (!file) return;

    // The label is the link text on the public page, so it must be meaningful —
    // "Annual Return FY 25", not "scan_001.pdf". Defaulting to the filename
    // without its extension gives a usable starting point.
    const documentLabel = label.trim() || file.name.replace(/\.[^.]+$/, "");

    setIsUploading(true);
    const formData = new FormData();
    formData.append("file", file);
    formData.append("label", documentLabel);

    try {
      await addGroupDocument(groupId, formData);
      toast.success("File added");
      setLabel("");
      load();
    } catch (error) {
      toast.error(error.response?.data?.message || "Could not upload the file");
    } finally {
      setIsUploading(false);
      if (fileInputRef.current) fileInputRef.current.value = "";
    }
  };

  const remove = async (document) => {
    if (!window.confirm(`Delete "${document.label}"? This cannot be undone.`)) return;
    setBusyId(document.id);
    try {
      await deleteGroupDocument(document.id);
      setDocuments((current) => current.filter((item) => item.id !== document.id));
      toast.success("File deleted");
    } catch (error) {
      toast.error(error.response?.data?.message || "Could not delete the file");
    } finally {
      setBusyId(null);
    }
  };

  return (
    <Card className="mt-6 p-6">
      <h2 className="text-sm font-semibold tracking-wide text-ink/50 uppercase">Files</h2>
      <p className="mt-1 mb-5 text-sm text-ink/60">
        {documents.length} {documents.length === 1 ? "file" : "files"} in this group
      </p>

      <div className="mb-5 flex flex-col gap-3 rounded-lg border border-dashed border-ink/25 p-4 sm:flex-row sm:items-end">
        <div className="flex-1">
          <label htmlFor="document-label" className="mb-1.5 block text-sm font-medium">
            Link text
          </label>
          <input
            id="document-label"
            value={label}
            onChange={(event) => setLabel(event.target.value)}
            placeholder="Annual Return FY 25"
            className="w-full rounded-md border border-ink/15 px-3 py-2 text-sm outline-none focus-visible:border-ink"
          />
          <p className="mt-1 text-xs text-ink/50">
            What visitors see. Leave blank to use the filename.
          </p>
        </div>

        <label className="flex shrink-0 cursor-pointer items-center justify-center gap-2 rounded-md bg-ink px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-ink-muted">
          {isUploading ? <Spinner /> : <Upload className="size-4" />}
          {isUploading ? "Uploading" : "Choose file"}
          <input
            ref={fileInputRef}
            type="file"
            accept=".pdf,.doc,.docx,.xls,.xlsx,.zip"
            onChange={handleUpload}
            disabled={isUploading}
            className="hidden"
          />
        </label>
      </div>

      {isLoading ? (
        <LoadingBlock label="Loading files" />
      ) : documents.length === 0 ? (
        <EmptyState
          title="No files yet"
          description="Upload a PDF, Word, Excel or ZIP file. Up to 25 MB each."
        />
      ) : (
        <ul className="divide-y divide-ink/8 rounded-lg border border-ink/10">
          {documents.map((document) => (
            <li key={document.id} className="flex items-center justify-between gap-3 px-4 py-3">
              <a
                href={document.href}
                target="_blank"
                rel="noreferrer"
                className="flex min-w-0 items-center gap-2 text-sm font-medium hover:text-brand-dark"
              >
                <span className="truncate">{document.label}</span>
                <ExternalLink className="size-3.5 shrink-0 opacity-50" />
              </a>
              <button
                type="button"
                onClick={() => remove(document)}
                disabled={busyId === document.id}
                aria-label={`Delete ${document.label}`}
                className="shrink-0 cursor-pointer rounded p-1.5 text-red-600 transition-colors hover:bg-red-50 disabled:opacity-40"
              >
                <Trash2 className="size-4" />
              </button>
            </li>
          ))}
        </ul>
      )}
    </Card>
  );
};

const initialValues = {
  category: "csr",
  title: "",
  description: "",
  clientName: "",
  status: "draft",
  publishedAt: null,
  sortOrder: 0,
};

export const DocumentGroupForm = () => {
  const { id } = useParams();
  const isNew = id === "new";

  return (
    <>
      <ContentForm
        title="Documents"
        basePath={BASE}
        api={documentsApi}
        initialValues={initialValues}
        // document groups are identified by category + title, not a slug
        showSlug={false}
        renderFields={({ values, setValue }) => (
          <>
            <SelectField
              label="Category"
              name="category"
              value={values.category}
              onChange={(value) => setValue("category", value)}
              options={CATEGORIES}
              hint="Which section of the compliance page this group appears under."
            />
            <TextField
              label="Group title"
              name="title"
              required
              value={values.title}
              onChange={(value) => setValue("title", value)}
              placeholder="FY 2024-25"
              hint="The accordion heading — usually a financial year or a month."
            />
            {values.category === "client_statutory" && (
              <TextField
                label="Client name"
                name="clientName"
                value={values.clientName}
                onChange={(value) => setValue("clientName", value)}
                placeholder="Indraprastha Medical Corporation, Delhi"
              />
            )}
            <TextAreaField
              label="Description"
              name="description"
              value={values.description}
              onChange={(value) => setValue("description", value)}
              rows={3}
            />
          </>
        )}
      />

      {!isNew && <GroupDocuments groupId={id} />}
    </>
  );
};
