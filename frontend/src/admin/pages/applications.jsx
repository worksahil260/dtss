import { useCallback, useEffect, useState } from "react";
import { Download, Search, X } from "lucide-react";
import { toast } from "react-toastify";
import { Badge, Card, PageHeader, Spinner, StatusBadge } from "@/admin/components/ui";
import DataTable from "@/admin/components/data-table";
import { downloadResume, getApplication, listApplications, updateApplication } from "@/services";
import { cn } from "@/lib/utils";

const STATUSES = ["new", "shortlisted", "interviewing", "rejected", "hired"];

const formatDate = (value) =>
  value
    ? new Date(value).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" })
    : "—";

const formatSize = (bytes) => {
  if (!bytes) return "";
  const kb = bytes / 1024;
  return kb < 1024 ? `${Math.round(kb)} KB` : `${(kb / 1024).toFixed(1)} MB`;
};

// Resumes sit behind `authenticate` on the API, so they cannot be a plain
// <a href> — the browser would send no Authorization header and get a 401.
// This fetches the file as a blob with the token attached, then hands the
// browser a temporary object URL to save.
const ResumeButton = ({ application }) => {
  const [isDownloading, setIsDownloading] = useState(false);

  if (!application.resume) {
    return <span className="text-sm text-ink/45">No CV attached</span>;
  }

  const handleDownload = async () => {
    setIsDownloading(true);
    try {
      await downloadResume(application.resume.id, application.resume.originalName);
    } catch (error) {
      toast.error(error.response?.data?.message || "Could not download the CV");
    } finally {
      setIsDownloading(false);
    }
  };

  return (
    <button
      type="button"
      onClick={handleDownload}
      disabled={isDownloading}
      className="flex cursor-pointer items-center gap-2 rounded-md border border-ink/15 px-3 py-2 text-sm font-semibold transition-colors hover:border-ink disabled:cursor-not-allowed disabled:opacity-50"
    >
      {isDownloading ? <Spinner /> : <Download className="size-4" />}
      <span className="max-w-[14rem] truncate">{application.resume.originalName}</span>
      <span className="shrink-0 text-xs font-normal text-ink/50">
        {formatSize(application.resume.sizeBytes)}
      </span>
    </button>
  );
};

const ApplicationDetail = ({ application, onClose, onUpdated }) => {
  const [notes, setNotes] = useState(application.adminNotes || "");
  const [isSaving, setIsSaving] = useState(false);

  const save = async (payload) => {
    setIsSaving(true);
    try {
      const { application: updated } = await updateApplication(application.id, payload);
      onUpdated(updated);
      toast.success("Application updated");
    } catch (error) {
      toast.error(error.response?.data?.message || "Could not update the application");
    } finally {
      setIsSaving(false);
    }
  };

  const Field = ({ label, children }) =>
    children ? (
      <div>
        <dt className="text-xs font-semibold tracking-wide text-ink/45 uppercase">{label}</dt>
        <dd className="mt-1 text-sm">{children}</dd>
      </div>
    ) : null;

  return (
    <>
      <div className="fixed inset-0 z-40 bg-ink/40" onClick={onClose} aria-hidden="true" />
      <aside
        role="dialog"
        aria-label="Application details"
        className="fixed inset-y-0 right-0 z-50 flex w-full max-w-md flex-col border-l border-ink/10 bg-white"
      >
        <header className="flex shrink-0 items-start justify-between gap-4 border-b border-ink/10 p-5">
          <div>
            <h2 className="text-lg font-semibold">{application.name}</h2>
            <p className="text-sm text-ink/55">{application.position}</p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="cursor-pointer rounded-md p-1.5 transition-colors hover:bg-neutral-100"
            aria-label="Close"
          >
            <X className="size-5" />
          </button>
        </header>

        <div className="flex-1 overflow-y-auto p-5">
          <dl className="grid gap-4 sm:grid-cols-2">
            <Field label="Email">
              <a href={`mailto:${application.email}`} className="text-brand-dark hover:underline">
                {application.email}
              </a>
            </Field>
            <Field label="Phone">
              <a href={`tel:${application.phone}`} className="text-brand-dark hover:underline">
                {application.phone}
              </a>
            </Field>
            <Field label="Experience">{application.experience}</Field>
            <Field label="Location">{application.location}</Field>
            <Field label="Applied">{formatDate(application.createdAt)}</Field>
          </dl>

          {application.coverNote && (
            <div className="mt-5 border-t border-ink/10 pt-5">
              <p className="text-xs font-semibold tracking-wide text-ink/45 uppercase">Cover note</p>
              <p className="mt-2 text-sm leading-relaxed whitespace-pre-wrap">
                {application.coverNote}
              </p>
            </div>
          )}

          <div className="mt-5 border-t border-ink/10 pt-5">
            <p className="mb-2 text-xs font-semibold tracking-wide text-ink/45 uppercase">Resume</p>
            <ResumeButton application={application} />
          </div>

          <div className="mt-5 border-t border-ink/10 pt-5">
            <p className="mb-2 text-xs font-semibold tracking-wide text-ink/45 uppercase">Status</p>
            <div className="flex flex-wrap gap-2">
              {STATUSES.map((status) => (
                <button
                  key={status}
                  type="button"
                  disabled={isSaving}
                  onClick={() => save({ status })}
                  className={cn(
                    "cursor-pointer rounded-md border px-3 py-1.5 text-sm font-medium capitalize transition-colors disabled:cursor-not-allowed disabled:opacity-50",
                    application.status === status
                      ? "border-ink bg-ink text-white"
                      : "border-ink/15 hover:border-ink"
                  )}
                >
                  {status}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-5 border-t border-ink/10 pt-5">
            <label
              htmlFor="application-notes"
              className="mb-2 block text-xs font-semibold tracking-wide text-ink/45 uppercase"
            >
              Internal notes
            </label>
            <textarea
              id="application-notes"
              value={notes}
              onChange={(event) => setNotes(event.target.value)}
              rows={4}
              placeholder="Not shown to the applicant."
              className="w-full rounded-md border border-ink/15 p-3 text-sm outline-none focus-visible:border-ink"
            />
            <button
              type="button"
              disabled={isSaving || notes === (application.adminNotes || "")}
              onClick={() => save({ adminNotes: notes })}
              className="mt-2 cursor-pointer rounded-md bg-ink px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-ink-muted disabled:cursor-not-allowed disabled:opacity-40"
            >
              Save notes
            </button>
          </div>
        </div>
      </aside>
    </>
  );
};

const Applications = () => {
  const [result, setResult] = useState({ data: [], currentPage: 1, totalPages: 1, totalCount: 0 });
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);
  const [page, setPage] = useState(1);
  const [status, setStatus] = useState("");
  const [search, setSearch] = useState("");
  const [query, setQuery] = useState("");
  const [selected, setSelected] = useState(null);

  const load = useCallback(async () => {
    setIsLoading(true);
    setError(null);
    try {
      setResult(
        await listApplications({
          page,
          limit: 20,
          status: status || undefined,
          search: query || undefined,
        })
      );
    } catch (requestError) {
      setError(requestError.response?.data?.message || "Could not load applications");
    } finally {
      setIsLoading(false);
    }
  }, [page, status, query]);

  useEffect(() => {
    load();
  }, [load]);

  useEffect(() => {
    const timer = setTimeout(() => {
      setQuery(search);
      setPage(1);
    }, 350);
    return () => clearTimeout(timer);
  }, [search]);

  const openApplication = async (row) => {
    try {
      const { application } = await getApplication(row.id);
      setSelected(application);
    } catch {
      setSelected(row);
    }
  };

  const handleUpdated = (updated) => {
    setSelected((current) => ({ ...current, ...updated }));
    setResult((current) => ({
      ...current,
      data: current.data.map((row) => (row.id === updated.id ? { ...row, ...updated } : row)),
    }));
  };

  const columns = [
    {
      key: "name",
      header: "Applicant",
      render: (row) => (
        <div>
          <p className="font-medium">{row.name}</p>
          <p className="text-xs text-ink/55">{row.email}</p>
        </div>
      ),
    },
    { key: "position", header: "Position", hideOnMobile: true },
    {
      key: "resume",
      header: "CV",
      hideOnMobile: true,
      render: (row) =>
        row.resume ? (
          <Badge tone="success">Attached</Badge>
        ) : (
          <span className="text-xs text-ink/45">None</span>
        ),
    },
    { key: "status", header: "Status", render: (row) => <StatusBadge status={row.status} /> },
    {
      key: "createdAt",
      header: "Applied",
      hideOnMobile: true,
      render: (row) => <span className="text-ink/60">{formatDate(row.createdAt)}</span>,
    },
  ];

  return (
    <>
      <PageHeader
        title="Job applications"
        description={`${result.totalCount} ${result.totalCount === 1 ? "application" : "applications"} received.`}
      />

      <Card>
        <div className="flex flex-col gap-3 border-b border-ink/10 p-4 sm:flex-row sm:items-center">
          <div className="relative flex-1">
            <Search className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-ink/40" />
            <input
              type="search"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Search name, email or phone"
              aria-label="Search applications"
              className="h-10 w-full rounded-md border border-ink/15 pr-3 pl-9 text-sm outline-none focus-visible:border-ink"
            />
          </div>

          <div className="flex flex-wrap gap-1.5">
            <button
              type="button"
              onClick={() => {
                setStatus("");
                setPage(1);
              }}
              className={cn(
                "cursor-pointer rounded-md border px-3 py-1.5 text-sm font-medium transition-colors",
                status === "" ? "border-ink bg-ink text-white" : "border-ink/15 hover:border-ink"
              )}
            >
              All
            </button>
            {STATUSES.map((value) => (
              <button
                key={value}
                type="button"
                onClick={() => {
                  setStatus(value);
                  setPage(1);
                }}
                className={cn(
                  "cursor-pointer rounded-md border px-3 py-1.5 text-sm font-medium capitalize transition-colors",
                  status === value ? "border-ink bg-ink text-white" : "border-ink/15 hover:border-ink"
                )}
              >
                {value}
              </button>
            ))}
          </div>
        </div>

        <DataTable
          columns={columns}
          rows={result.data}
          isLoading={isLoading}
          error={error}
          onRetry={load}
          onRowClick={openApplication}
          pagination={result}
          onPageChange={setPage}
          emptyTitle={status || query ? "No matching applications" : "No applications yet"}
          emptyDescription={
            status || query
              ? "Try clearing the filters or searching for something else."
              : "Applications submitted through the careers page will appear here."
          }
        />
      </Card>

      {selected && (
        <ApplicationDetail
          application={selected}
          onClose={() => setSelected(null)}
          onUpdated={handleUpdated}
        />
      )}
    </>
  );
};

export default Applications;
