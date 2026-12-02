import { useCallback, useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import { toast } from "react-toastify";
import { Card, ErrorBlock, LoadingBlock, PageHeader, Spinner, StatusBadge } from "@/admin/components/ui";
import { DateTimeField, SelectField, TextField } from "@/admin/components/form-fields";

const STATUS_OPTIONS = [
  { value: "draft", label: "Draft — not visible on the website" },
  { value: "published", label: "Published — live on the website" },
  { value: "archived", label: "Archived — hidden, kept for reference" },
];

// The create/edit screen every content type shares.
//
// The caller supplies `initialValues` and a `renderFields` function; everything
// around it — loading an existing record, saving, slug handling, the publishing
// sidebar, unsaved-change warnings — is identical across all six types and
// lives here.
const ContentForm = ({
  title,
  basePath,
  api,
  initialValues,
  renderFields,
  // lets a type exclude fields it does not have (document groups have no slug)
  showSlug = true,
  showPublishing = true,
}) => {
  const { id } = useParams();
  const navigate = useNavigate();
  const isNew = id === "new";

  const [values, setValues] = useState(initialValues);
  const [isLoading, setIsLoading] = useState(!isNew);
  const [isSaving, setIsSaving] = useState(false);
  const [error, setError] = useState(null);
  const [isDirty, setIsDirty] = useState(false);

  const load = useCallback(async () => {
    if (isNew) return;
    setIsLoading(true);
    setError(null);
    try {
      const { item } = await api.get(id);
      // merge over the defaults, so a field the API omits still has a usable
      // empty value rather than becoming undefined and uncontrolling its input
      setValues({ ...initialValues, ...item });
    } catch (requestError) {
      setError(requestError.response?.data?.message || "Could not load this record");
    } finally {
      setIsLoading(false);
    }
    // initialValues is a fresh object each render; depending on it would loop
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [api, id, isNew]);

  useEffect(() => {
    load();
  }, [load]);

  // Warn before a reload or tab close with unsaved work. Does not cover
  // in-app navigation — React Router v7 would need a blocker for that — but it
  // catches the common case of closing the tab mid-edit.
  useEffect(() => {
    if (!isDirty) return undefined;
    const warn = (event) => {
      event.preventDefault();
      event.returnValue = "";
    };
    window.addEventListener("beforeunload", warn);
    return () => window.removeEventListener("beforeunload", warn);
  }, [isDirty]);

  const setValue = (key, value) => {
    setValues((current) => ({ ...current, [key]: value }));
    setIsDirty(true);
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setIsSaving(true);

    try {
      // Strip empty strings so the API's `.allow("", null)` rules are not
      // relied on for every optional field, and so an untouched optional field
      // is sent as absent rather than blank.
      const payload = Object.fromEntries(
        Object.entries(values).filter(([, value]) => value !== "" && value !== undefined)
      );

      if (isNew) {
        const { item } = await api.create(payload);
        toast.success("Created");
        setIsDirty(false);
        // replace, not push: going "back" to an empty create form after
        // creating something is confusing
        navigate(`${basePath}/${item.id}`, { replace: true });
      } else {
        const { item } = await api.update(id, payload);
        setValues({ ...initialValues, ...item });
        setIsDirty(false);
        toast.success("Saved");
      }
    } catch (requestError) {
      toast.error(requestError.response?.data?.message || "Could not save");
    } finally {
      setIsSaving(false);
    }
  };

  if (isLoading) return <LoadingBlock label="Loading" />;
  if (error) return <ErrorBlock message={error} onRetry={load} />;

  return (
    <form onSubmit={handleSubmit}>
      <Link
        to={basePath}
        className="mb-4 inline-flex items-center gap-1.5 text-sm font-medium text-ink/60 transition-colors hover:text-ink"
      >
        <ArrowLeft className="size-4" /> Back to {title.toLowerCase()}
      </Link>

      <PageHeader
        title={isNew ? `New ${title.replace(/s$/, "").toLowerCase()}` : values.title || "Edit"}
        description={
          isNew ? "It will be saved as a draft until you publish it." : undefined
        }
        action={
          <div className="flex items-center gap-3">
            {!isNew && values.status && <StatusBadge status={values.status} />}
            <button
              type="submit"
              disabled={isSaving}
              className="flex cursor-pointer items-center gap-2 rounded-md bg-ink px-5 py-2 text-sm font-semibold text-white transition-colors hover:bg-ink-muted disabled:cursor-not-allowed disabled:opacity-60"
            >
              {isSaving && <Spinner />}
              {isSaving ? "Saving" : "Save"}
            </button>
          </div>
        }
      />

      <div className="grid gap-6 lg:grid-cols-[1fr_20rem] lg:items-start">
        <Card className="p-6">
          <div className="flex flex-col gap-5">{renderFields({ values, setValue })}</div>
        </Card>

        <div className="flex flex-col gap-6">
          {showPublishing && (
            <Card className="p-6">
              <h2 className="mb-4 text-sm font-semibold tracking-wide text-ink/50 uppercase">
                Publishing
              </h2>
              <div className="flex flex-col gap-4">
                <SelectField
                  label="Status"
                  name="status"
                  value={values.status}
                  onChange={(value) => setValue("status", value)}
                  options={STATUS_OPTIONS}
                />
                <DateTimeField
                  label="Publish date"
                  name="publishedAt"
                  value={values.publishedAt}
                  onChange={(value) => setValue("publishedAt", value)}
                  hint="Set a future date to schedule it. It stays hidden until then."
                />
                <TextField
                  label="Sort order"
                  name="sortOrder"
                  type="number"
                  min="0"
                  value={values.sortOrder ?? 0}
                  onChange={(value) => setValue("sortOrder", Number(value) || 0)}
                  hint="Lower numbers appear first."
                />
              </div>
            </Card>
          )}

          {showSlug && (
            <Card className="p-6">
              <h2 className="mb-4 text-sm font-semibold tracking-wide text-ink/50 uppercase">
                URL
              </h2>
              <TextField
                label="Slug"
                name="slug"
                value={values.slug}
                onChange={(value) => setValue("slug", value)}
                placeholder="generated-from-the-title"
                hint="Leave blank and it is generated from the title. Changing it after publishing breaks existing links."
              />
            </Card>
          )}
        </div>
      </div>
    </form>
  );
};

export default ContentForm;
