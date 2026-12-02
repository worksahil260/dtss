import { useCallback, useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Plus, Search } from "lucide-react";
import { toast } from "react-toastify";
import { Card, PageHeader, StatusBadge } from "@/admin/components/ui";
import DataTable from "@/admin/components/data-table";
import { cn } from "@/lib/utils";

const STATUSES = ["draft", "published", "archived"];

export const formatDate = (value) =>
  value
    ? new Date(value).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" })
    : "—";

// The list screen every content type shares.
//
// All six behave identically — paginated, searchable, filterable by status,
// with publish/unpublish and delete — so this is configured rather than copied.
// A new content type is a column array and an api object, not a new page.
const ContentList = ({
  title,
  description,
  api,
  basePath,
  columns,
  newLabel = "New",
  emptyTitle,
  emptyDescription,
  canCreate = true,
}) => {
  const navigate = useNavigate();
  const [result, setResult] = useState({ data: [], currentPage: 1, totalPages: 1, totalCount: 0 });
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);
  const [page, setPage] = useState(1);
  const [status, setStatus] = useState("");
  const [search, setSearch] = useState("");
  const [query, setQuery] = useState("");
  const [busyId, setBusyId] = useState(null);

  const load = useCallback(async () => {
    setIsLoading(true);
    setError(null);
    try {
      setResult(
        await api.list({ page, limit: 20, status: status || undefined, search: query || undefined })
      );
    } catch (requestError) {
      setError(requestError.response?.data?.message || `Could not load ${title.toLowerCase()}`);
    } finally {
      setIsLoading(false);
    }
  }, [api, page, status, query, title]);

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

  const togglePublish = async (row) => {
    setBusyId(row.id);
    try {
      const isPublished = row.status === "published";
      await (isPublished ? api.unpublish(row.id) : api.publish(row.id));
      toast.success(isPublished ? "Unpublished" : "Published");
      load();
    } catch (requestError) {
      toast.error(requestError.response?.data?.message || "Could not change the status");
    } finally {
      setBusyId(null);
    }
  };

  const remove = async (row) => {
    // Deletion is soft on the server, so this warns rather than terrifies —
    // but it is still a confirmation, because an accidental click on a list
    // row is easy.
    if (!window.confirm(`Delete "${row.title || row.label}"? You can restore it later.`)) return;

    setBusyId(row.id);
    try {
      await api.remove(row.id);
      toast.success("Deleted");
      load();
    } catch (requestError) {
      toast.error(requestError.response?.data?.message || "Could not delete");
    } finally {
      setBusyId(null);
    }
  };

  // actions are appended to whatever columns the caller supplied
  const allColumns = [
    ...columns,
    {
      key: "actions",
      header: "",
      className: "text-right",
      render: (row) => (
        <div className="flex justify-end gap-1.5">
          <button
            type="button"
            disabled={busyId === row.id}
            onClick={(event) => {
              // the row itself navigates to the editor, so action buttons must
              // not bubble up to it
              event.stopPropagation();
              togglePublish(row);
            }}
            className="cursor-pointer rounded-md border border-ink/15 px-2.5 py-1.5 text-xs font-semibold whitespace-nowrap transition-colors hover:border-ink disabled:opacity-40"
          >
            {row.status === "published" ? "Unpublish" : "Publish"}
          </button>
          <button
            type="button"
            disabled={busyId === row.id}
            onClick={(event) => {
              event.stopPropagation();
              remove(row);
            }}
            className="cursor-pointer rounded-md border border-ink/15 px-2.5 py-1.5 text-xs font-semibold transition-colors hover:border-red-400 hover:text-red-600 disabled:opacity-40"
          >
            Delete
          </button>
        </div>
      ),
    },
  ];

  return (
    <>
      <PageHeader
        title={title}
        description={description}
        action={
          canCreate && (
            <Link
              to={`${basePath}/new`}
              className="flex cursor-pointer items-center gap-2 rounded-md bg-ink px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-ink-muted"
            >
              <Plus className="size-4" /> {newLabel}
            </Link>
          )
        }
      />

      <Card>
        <div className="flex flex-col gap-3 border-b border-ink/10 p-4 sm:flex-row sm:items-center">
          <div className="relative flex-1">
            <Search className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-ink/40" />
            <input
              type="search"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Search"
              aria-label={`Search ${title.toLowerCase()}`}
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
          columns={allColumns}
          rows={result.data}
          isLoading={isLoading}
          error={error}
          onRetry={load}
          onRowClick={(row) => navigate(`${basePath}/${row.id}`)}
          pagination={result}
          onPageChange={setPage}
          emptyTitle={status || query ? "Nothing matches those filters" : emptyTitle}
          emptyDescription={
            status || query ? "Try clearing the filters." : emptyDescription
          }
        />
      </Card>
    </>
  );
};

// the title + status columns almost every content list starts with
export const titleColumn = (subtitleKey) => ({
  key: "title",
  header: "Title",
  render: (row) => (
    <div>
      <p className="font-medium">{row.title}</p>
      {subtitleKey && row[subtitleKey] && (
        <p className="text-xs text-ink/55">{row[subtitleKey]}</p>
      )}
    </div>
  ),
});

export const statusColumn = {
  key: "status",
  header: "Status",
  render: (row) => <StatusBadge status={row.status} />,
};

export const publishedColumn = {
  key: "publishedAt",
  header: "Published",
  hideOnMobile: true,
  render: (row) => <span className="text-ink/60">{formatDate(row.publishedAt)}</span>,
};

export default ContentList;
