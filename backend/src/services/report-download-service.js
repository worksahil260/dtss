const { StatusCodes } = require("http-status-codes");
const AppError = require("../utils/AppError");
const { ReportDownloadRepo } = require("../repositories");

const reportRepo = new ReportDownloadRepo();

// The reports a visitor may request. An allow-list, so the endpoint cannot be
// used to probe for arbitrary files, and so a typo in the frontend surfaces as
// a clear 400 rather than a lead attributed to a report that does not exist.
const AVAILABLE_REPORTS = {
  "esg-report-fy-2024-25": {
    label: "ESG Report FY 2024-25",
    url: "https://dtss.in/data/ESG_Report_FY_2024-25.zip",
  },
  "esg-report-fy-2023-24": {
    label: "ESG Report FY 2023-24",
    url: "https://dtss.in/data/ESG_Report_FY_2023-24.zip",
  },
};

const createReportDownload = async (payload, context = {}) => {
  const report = AVAILABLE_REPORTS[payload.reportKey];

  if (!report) {
    throw new AppError("Unknown report requested", StatusCodes.BAD_REQUEST);
  }

  // Every request is recorded, including repeats from the same address. A
  // second download is a real signal (renewed interest, a forwarded link), and
  // de-duplicating would hide it.
  const lead = await reportRepo.create({
    name: payload.name,
    contactNumber: payload.contactNumber,
    workEmail: payload.workEmail,
    reportKey: payload.reportKey,
    ip: context.ip || null,
    userAgent: context.userAgent ? String(context.userAgent).slice(0, 255) : null,
  });

  // the download link comes back in the response, so the form can reveal it
  // immediately rather than making the visitor wait for an email
  return { lead, download: { label: report.label, url: report.url } };
};

const listReportDownloads = async (query) => reportRepo.listDownloads(query);

const getReportStats = async () => {
  const byReport = await reportRepo.countByReport();
  return {
    total: Object.values(byReport).reduce((sum, n) => sum + n, 0),
    byReport,
    availableReports: Object.entries(AVAILABLE_REPORTS).map(([key, value]) => ({
      key,
      label: value.label,
    })),
  };
};

module.exports = { createReportDownload, listReportDownloads, getReportStats, AVAILABLE_REPORTS };
