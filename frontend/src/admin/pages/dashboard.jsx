import { useCallback, useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Briefcase, Download, Mail } from "lucide-react";
import frontend_paths from "@/config/frontend-route-paths";
import { getDashboardSummary } from "@/services";
import { Badge, Card, ErrorBlock, LoadingBlock, PageHeader } from "@/admin/components/ui";

const StatCard = ({ icon: Icon, label, value, href, breakdown }) => (
  <Card className="p-5 transition-colors hover:border-brand">
    <Link to={href} className="block">
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-sm font-medium text-ink/60">{label}</p>
          <p className="mt-2 text-3xl font-semibold tracking-tight tabular-nums">{value ?? 0}</p>
        </div>
        <span className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-brand/15 text-brand-dark">
          <Icon className="size-5" strokeWidth={1.75} />
        </span>
      </div>

      {breakdown?.length > 0 && (
        <div className="mt-4 flex flex-wrap gap-1.5 border-t border-ink/8 pt-4">
          {breakdown.map(({ label: itemLabel, count, tone }) => (
            <Badge key={itemLabel} tone={tone}>
              {itemLabel}: {count}
            </Badge>
          ))}
        </div>
      )}
    </Link>
  </Card>
);

const Dashboard = () => {
  const [summary, setSummary] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  const load = useCallback(async () => {
    setIsLoading(true);
    setError(null);
    try {
      setSummary(await getDashboardSummary());
    } catch (requestError) {
      setError(requestError.response?.data?.message || "Could not load the dashboard");
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  if (isLoading) return <LoadingBlock label="Loading dashboard" />;
  if (error) return <ErrorBlock message={error} onRetry={load} />;

  const { enquiries, applications, reports } = summary || {};

  // Only the statuses that need attention are surfaced. Showing all five would
  // turn a glanceable tile into a table.
  const enquiryBreakdown = [
    { label: "New", count: enquiries?.byStatus?.new || 0, tone: "info" },
    { label: "Contacted", count: enquiries?.byStatus?.contacted || 0, tone: "warning" },
    { label: "Qualified", count: enquiries?.byStatus?.qualified || 0, tone: "success" },
  ].filter((item) => item.count > 0);

  const applicationBreakdown = [
    { label: "New", count: applications?.new || 0, tone: "info" },
    { label: "Shortlisted", count: applications?.shortlisted || 0, tone: "success" },
  ].filter((item) => item.count > 0);

  return (
    <>
      <PageHeader
        title="Dashboard"
        description="Everything received through the website, at a glance."
      />

      <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
        <StatCard
          icon={Mail}
          label="Enquiries"
          value={enquiries?.total}
          href={frontend_paths.ADMIN_ENQUIRIES}
          breakdown={enquiryBreakdown}
        />
        <StatCard
          icon={Briefcase}
          label="Job applications"
          value={applications?.total}
          href={frontend_paths.ADMIN_APPLICATIONS}
          breakdown={applicationBreakdown}
        />
        <StatCard
          icon={Download}
          label="Report downloads"
          value={reports?.total}
          href={frontend_paths.ADMIN_REPORT_LEADS}
        />
      </div>

      {applications?.positions?.length > 0 && (
        <Card className="mt-6 p-6">
          <h2 className="text-sm font-semibold tracking-wide text-ink/50 uppercase">
            Roles applied for
          </h2>
          <div className="mt-4 flex flex-wrap gap-2">
            {applications.positions.map((position) => (
              <Badge key={position} tone="neutral">
                {position}
              </Badge>
            ))}
          </div>
        </Card>
      )}

      {reports?.byReport && Object.keys(reports.byReport).length > 0 && (
        <Card className="mt-6 p-6">
          <h2 className="text-sm font-semibold tracking-wide text-ink/50 uppercase">
            Downloads by report
          </h2>
          <ul className="mt-4 divide-y divide-ink/8">
            {Object.entries(reports.byReport).map(([key, count]) => {
              const label =
                reports.availableReports?.find((report) => report.key === key)?.label || key;
              return (
                <li key={key} className="flex items-center justify-between py-2.5 text-sm">
                  <span>{label}</span>
                  <span className="font-semibold tabular-nums">{count}</span>
                </li>
              );
            })}
          </ul>
        </Card>
      )}
    </>
  );
};

export default Dashboard;
