import { ChevronLeft, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { EmptyState, ErrorBlock, LoadingBlock } from "./ui";

// The table every admin list screen uses.
//
// Deliberately generic: it knows nothing about enquiries or blog posts, only
// about columns, rows and pages. Each screen supplies its own column
// definitions, so adding a new list is a config object rather than new markup.
//
//   columns: [{ key, header, render?, className?, hideOnMobile? }]
//
// `render` receives the whole row, so a column can show a badge, a link or a
// combination of fields rather than a single value.
const DataTable = ({
  columns = [],
  rows = [],
  isLoading,
  error,
  onRetry,
  onRowClick,
  emptyTitle = "Nothing here yet",
  emptyDescription,
  emptyAction,
  pagination,
  onPageChange,
}) => {
  if (isLoading) return <LoadingBlock />;
  if (error) return <ErrorBlock message={error} onRetry={onRetry} />;
  if (!rows.length) {
    return <EmptyState title={emptyTitle} description={emptyDescription} action={emptyAction} />;
  }

  const { currentPage = 1, totalPages = 1, totalCount = 0 } = pagination || {};

  return (
    <div>
      {/* the wrapper scrolls, not the page — a wide table must never push the
          whole layout sideways on mobile */}
      <div className="overflow-x-auto">
        <table className="w-full min-w-[640px] border-collapse text-sm">
          <thead>
            <tr className="border-b border-ink/10 text-left">
              {columns.map((column) => (
                <th
                  key={column.key}
                  scope="col"
                  className={cn(
                    "px-4 py-3 text-xs font-semibold tracking-wide text-ink/50 uppercase",
                    column.hideOnMobile && "hidden md:table-cell",
                    column.className
                  )}
                >
                  {column.header}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-ink/8">
            {rows.map((row) => (
              <tr
                key={row.id}
                onClick={onRowClick ? () => onRowClick(row) : undefined}
                className={cn(
                  "transition-colors",
                  onRowClick && "cursor-pointer hover:bg-neutral-50"
                )}
              >
                {columns.map((column) => (
                  <td
                    key={column.key}
                    className={cn(
                      "px-4 py-3 align-middle",
                      column.hideOnMobile && "hidden md:table-cell",
                      column.className
                    )}
                  >
                    {column.render ? column.render(row) : row[column.key] ?? "—"}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {totalPages > 1 && (
        <div className="flex items-center justify-between gap-4 border-t border-ink/10 px-4 py-3 text-sm">
          <p className="text-ink/60">
            Page {currentPage} of {totalPages}
            <span className="hidden sm:inline"> · {totalCount} total</span>
          </p>
          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => onPageChange?.(currentPage - 1)}
              disabled={currentPage <= 1}
              className="flex cursor-pointer items-center gap-1 rounded-md border border-ink/15 px-3 py-1.5 font-medium transition-colors hover:border-ink disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:border-ink/15"
            >
              <ChevronLeft className="size-4" /> Previous
            </button>
            <button
              type="button"
              onClick={() => onPageChange?.(currentPage + 1)}
              disabled={currentPage >= totalPages}
              className="flex cursor-pointer items-center gap-1 rounded-md border border-ink/15 px-3 py-1.5 font-medium transition-colors hover:border-ink disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:border-ink/15"
            >
              Next <ChevronRight className="size-4" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default DataTable;
