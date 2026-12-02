import { useCallback, useEffect, useState } from "react";
import { Search } from "lucide-react";
import { Card, PageHeader } from "@/admin/components/ui";
import DataTable from "@/admin/components/data-table";
import { listReportDownloads } from "@/services";

const formatDateTime = (value) =>
  value
    ? new Date(value).toLocaleString("en-IN", {
        day: "numeric",
        month: "short",
        year: "numeric",
        hour: "2-digit",
        minute: "2-digit",
      })
    : "—";

// Read-only by design. These are marketing leads captured at the point of a
// download — there is no workflow to run on them, so adding status buttons
// would be inventing a process nobody asked for. Export is the useful action.
const ReportDownloads = () => {
  const [result, setResult] = useState({ data: [], currentPage: 1, totalPages: 1, totalCount: 0 });
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);
  const [page, setPage] = useState(1);
  const [search, setSearch] = useState("");
  const [query, setQuery] = useState("");

  const load = useCallback(async () => {
    setIsLoading(true);
    setError(null);
    try {
      setResult(await listReportDownloads({ page, limit: 20, search: query || undefined }));
    } catch (requestError) {
      setError(requestError.response?.data?.message || "Could not load report downloads");
    } finally {
      setIsLoading(false);
    }
  }, [page, query]);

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

  // Builds a CSV from the current page and triggers a download. Done in the
  // browser rather than adding an export endpoint — the sales team wants these
  // in a spreadsheet, and a page of leads is small enough to assemble here.
  const exportCsv = () => {
    const header = ["Name", "Contact number", "Work email", "Report", "Downloaded"];
    const rows = result.data.map((row) => [
      row.name,
      row.contactNumber,
      row.workEmail,
      row.reportKey,
      formatDateTime(row.createdAt),
    ]);

    // quotes doubled and fields wrapped, so a comma or quote in a name cannot
    // break the column alignment
    const escape = (value) => `"${String(value ?? "").replace(/"/g, '""')}"`;
    const csv = [header, ...rows].map((row) => row.map(escape).join(",")).join("\n");

    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `report-downloads-page-${result.currentPage}.csv`;
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
  };

  const columns = [
    {
      key: "name",
      header: "Name",
      render: (row) => (
        <div>
          <p className="font-medium">{row.name}</p>
          <p className="text-xs text-ink/55">{row.workEmail}</p>
        </div>
      ),
    },
    { key: "contactNumber", header: "Contact", hideOnMobile: true },
    { key: "reportKey", header: "Report", hideOnMobile: true },
    {
      key: "createdAt",
      header: "Downloaded",
      render: (row) => <span className="text-ink/60">{formatDateTime(row.createdAt)}</span>,
    },
  ];

  return (
    <>
      <PageHeader
        title="Report downloads"
        description={`${result.totalCount} ${result.totalCount === 1 ? "lead" : "leads"} captured through gated report downloads.`}
        action={
          result.data.length > 0 && (
            <button
              type="button"
              onClick={exportCsv}
              className="cursor-pointer rounded-md border border-ink/15 px-4 py-2 text-sm font-semibold transition-colors hover:border-ink"
            >
              Export this page (CSV)
            </button>
          )
        }
      />

      <Card>
        <div className="border-b border-ink/10 p-4">
          <div className="relative">
            <Search className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-ink/40" />
            <input
              type="search"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Search name, email or contact number"
              aria-label="Search report downloads"
              className="h-10 w-full rounded-md border border-ink/15 pr-3 pl-9 text-sm outline-none focus-visible:border-ink"
            />
          </div>
        </div>

        <DataTable
          columns={columns}
          rows={result.data}
          isLoading={isLoading}
          error={error}
          onRetry={load}
          pagination={result}
          onPageChange={setPage}
          emptyTitle={query ? "No matching leads" : "No downloads yet"}
          emptyDescription={
            query
              ? "Try a different search term."
              : "Details submitted to download a gated report will appear here."
          }
        />
      </Card>
    </>
  );
};

export default ReportDownloads;
