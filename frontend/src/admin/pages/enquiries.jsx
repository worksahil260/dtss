import { useCallback, useEffect, useState } from "react";
import { Search, X } from "lucide-react";
import { toast } from "react-toastify";
import { Card, PageHeader, StatusBadge } from "@/admin/components/ui";
import DataTable from "@/admin/components/data-table";
import { getEnquiry, listEnquiries, updateEnquiry } from "@/services";
import { cn } from "@/lib/utils";

const STATUSES = ["new", "contacted", "qualified", "closed", "spam"];

const formatDate = (value) =>
  value
    ? new Date(value).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" })
    : "—";

// Slide-over detail panel. A separate route would lose the list's scroll
// position and filters every time someone opens an enquiry — working an inbox
// means opening many in a row.
const EnquiryDetail = ({ enquiry, onClose, onUpdated }) => {
  const [notes, setNotes] = useState(enquiry.adminNotes || "");
  const [isSaving, setIsSaving] = useState(false);

  const save = async (payload) => {
    setIsSaving(true);
    try {
      const { enquiry: updated } = await updateEnquiry(enquiry.id, payload);
      onUpdated(updated);
      toast.success("Enquiry updated");
    } catch (error) {
      toast.error(error.response?.data?.message || "Could not update the enquiry");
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
        aria-label="Enquiry details"
        className="fixed inset-y-0 right-0 z-50 flex w-full max-w-md flex-col border-l border-ink/10 bg-white"
      >
        <header className="flex shrink-0 items-start justify-between gap-4 border-b border-ink/10 p-5">
          <div>
            <h2 className="text-lg font-semibold">{enquiry.name}</h2>
            <p className="text-sm text-ink/55">{formatDate(enquiry.createdAt)}</p>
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
              <a href={`mailto:${enquiry.email}`} className="text-brand-dark hover:underline">
                {enquiry.email}
              </a>
            </Field>
            <Field label="Phone">
              <a href={`tel:${enquiry.phone}`} className="text-brand-dark hover:underline">
                {enquiry.phone}
              </a>
            </Field>
            <Field label="Company">{enquiry.company}</Field>
            <Field label="Sector">{enquiry.sector}</Field>
            <Field label="City">{enquiry.city}</Field>
            <Field label="Came from">{enquiry.sourcePage}</Field>
          </dl>

          {enquiry.message && (
            <div className="mt-5 border-t border-ink/10 pt-5">
              <p className="text-xs font-semibold tracking-wide text-ink/45 uppercase">Message</p>
              <p className="mt-2 text-sm leading-relaxed whitespace-pre-wrap">{enquiry.message}</p>
            </div>
          )}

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
                    enquiry.status === status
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
              htmlFor="admin-notes"
              className="mb-2 block text-xs font-semibold tracking-wide text-ink/45 uppercase"
            >
              Internal notes
            </label>
            <textarea
              id="admin-notes"
              value={notes}
              onChange={(event) => setNotes(event.target.value)}
              rows={4}
              placeholder="Not shown to the enquirer."
              className="w-full rounded-md border border-ink/15 p-3 text-sm outline-none focus-visible:border-ink"
            />
            <button
              type="button"
              disabled={isSaving || notes === (enquiry.adminNotes || "")}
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

const Enquiries = () => {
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
      setResult(await listEnquiries({ page, limit: 20, status: status || undefined, search: query || undefined }));
    } catch (requestError) {
      setError(requestError.response?.data?.message || "Could not load enquiries");
    } finally {
      setIsLoading(false);
    }
  }, [page, status, query]);

  useEffect(() => {
    load();
  }, [load]);

  // debounced so typing does not fire a request per keystroke
  useEffect(() => {
    const timer = setTimeout(() => {
      setQuery(search);
      setPage(1);
    }, 350);
    return () => clearTimeout(timer);
  }, [search]);

  const openEnquiry = async (row) => {
    try {
      const { enquiry } = await getEnquiry(row.id);
      setSelected(enquiry);
    } catch {
      // the list row already holds everything the panel needs, so a failed
      // detail fetch should not block the user
      setSelected(row);
    }
  };

  const handleUpdated = (updated) => {
    setSelected(updated);
    setResult((current) => ({
      ...current,
      data: current.data.map((row) => (row.id === updated.id ? { ...row, ...updated } : row)),
    }));
  };

  const columns = [
    {
      key: "name",
      header: "Name",
      render: (row) => (
        <div>
          <p className="font-medium">{row.name}</p>
          <p className="text-xs text-ink/55">{row.email}</p>
        </div>
      ),
    },
    { key: "company", header: "Company", hideOnMobile: true, render: (row) => row.company || "—" },
    { key: "sector", header: "Sector", hideOnMobile: true, render: (row) => row.sector || "—" },
    { key: "status", header: "Status", render: (row) => <StatusBadge status={row.status} /> },
    {
      key: "createdAt",
      header: "Received",
      hideOnMobile: true,
      render: (row) => <span className="text-ink/60">{formatDate(row.createdAt)}</span>,
    },
  ];

  return (
    <>
      <PageHeader
        title="Enquiries"
        description={`${result.totalCount} ${result.totalCount === 1 ? "enquiry" : "enquiries"} received through the website.`}
      />

      <Card>
        <div className="flex flex-col gap-3 border-b border-ink/10 p-4 sm:flex-row sm:items-center">
          <div className="relative flex-1">
            <Search className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-ink/40" />
            <input
              type="search"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Search name, email, company or phone"
              aria-label="Search enquiries"
              className="h-10 w-full rounded-md border border-ink/15 pl-9 pr-3 text-sm outline-none focus-visible:border-ink"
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
          onRowClick={openEnquiry}
          pagination={result}
          onPageChange={setPage}
          emptyTitle={status || query ? "No matching enquiries" : "No enquiries yet"}
          emptyDescription={
            status || query
              ? "Try clearing the filters or searching for something else."
              : "Enquiries submitted through the website contact form will appear here."
          }
        />
      </Card>

      {selected && (
        <EnquiryDetail
          enquiry={selected}
          onClose={() => setSelected(null)}
          onUpdated={handleUpdated}
        />
      )}
    </>
  );
};

export default Enquiries;
