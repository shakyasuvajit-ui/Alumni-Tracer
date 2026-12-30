import { useState, useMemo } from "react";
import AppHeader from "../../components/AppHeader";
import Button from "../../components/Button";
import Card from "../../components/Card";

const ADMIN_NAV_ITEMS = [
  { to: "/admin/analytics", label: "Analytics" },
  { to: "/admin/skilldatabase", label: "Skill Database" },
  { to: "/admin/reports", label: "Reports" },
];

const REPORT_TYPES = [
  "Placement summary",
  "Alumni directory",
  "Industry distribution",
  "Top recruiters",
  "Skills report",
  "Department stats",
  "Profile completion",
];

const PROGRAMS = [
  "BTech Ed in IT",
  "BE Computer",
  "BBA",
  "BSc Environmental",
  "All programs",
];

const BATCH_RANGES = [
  "2020 – 2026",
  "2022 – 2026",
  "2020 – 2023",
  "All batches",
];

const INDUSTRIES = [
  "All industries",
  "Financial Technology/Banking",
  "SaaS & Enterprise software",
  "E-Commerce & Retail",
  "Healthcare",
];

const PREVIEW_ROWS = [
  { year: "2020", alumni: 8, employed: 7, higherStudies: 1, rate: "88%" },
  { year: "2021", alumni: 10, employed: 8, higherStudies: 2, rate: "80%" },
  { year: "2022", alumni: 12, employed: 10, higherStudies: 2, rate: "83%" },
  { year: "2023", alumni: 11, employed: 9, higherStudies: 2, rate: "82%" },
  { year: "2024", alumni: 14, employed: 12, higherStudies: 2, rate: "86%" },
  { year: "2025", alumni: 16, employed: 14, higherStudies: 2, rate: "88%" },
  { year: "2026", alumni: 15, employed: 14, higherStudies: 1, rate: "93%" },
];

const INITIAL_RECENT_REPORTS = [
  {
    id: "r-1",
    report: "Placement summary by year",
    filters: "BTech Ed in IT · 2020–2026",
    format: "PDF",
    generated: "28 Dec 2026",
  },
  {
    id: "r-2",
    report: "Alumni directory",
    filters: "All programs · 2023",
    format: "CSV",
    generated: "21 Dec 2026",
  },
  {
    id: "r-3",
    report: "Skills report",
    filters: "BTech Ed in IT · Software roles",
    format: "PDF",
    generated: "15 Dec 2026",
  },
  {
    id: "r-4",
    report: "Profile completion",
    filters: "All programs · all batches",
    format: "CSV",
    generated: "02 Dec 2026",
  },
];

let reportSeq = 100;

function formatToday() {
  return new Date().toLocaleDateString("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
}

function downloadCsv(filename, rows) {
  const headers = [
    "Graduation Year",
    "Alumni",
    "Employed",
    "Higher Studies",
    "Employment Rate",
  ];
  const csvLines = [
    headers.join(","),
    ...rows.map((r) =>
      [r.year, r.alumni, r.employed, r.higherStudies, r.rate].join(",")
    ),
  ];
  const blob = new Blob([csvLines.join("\n")], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement("a");
  anchor.href = url;
  anchor.download = filename;
  document.body.appendChild(anchor);
  anchor.click();
  document.body.removeChild(anchor);
  URL.revokeObjectURL(url);
}

export default function Reports() {
  const [reportType, setReportType] = useState("Placement summary");
  const [program, setProgram] = useState("BTech Ed in IT");
  const [batchRange, setBatchRange] = useState("2020 – 2026");
  const [industry, setIndustry] = useState("All industries");
  const [format, setFormat] = useState("PDF");

  const [appliedReportType, setAppliedReportType] = useState("Placement summary");
  const [appliedBatchRange, setAppliedBatchRange] = useState("2020 – 2026");

  const [recentReports, setRecentReports] = useState(INITIAL_RECENT_REPORTS);
  const [statusMessage, setStatusMessage] = useState("");

  const visiblePreviewRows = useMemo(() => {
    if (appliedBatchRange === "2020 – 2023") {
      return PREVIEW_ROWS.filter((row) => Number(row.year) <= 2023);
    }
    if (appliedBatchRange === "All batches") {
      return PREVIEW_ROWS;
    }
    // Default matches screenshot: showing 5 of 7 rows (2022–2026)
    return PREVIEW_ROWS.filter((row) => Number(row.year) >= 2022);
  }, [appliedBatchRange]);

  const previewTitle =
    appliedReportType === "Placement summary"
      ? "Preview · Placement summary by year"
      : `Preview · ${appliedReportType}`;

  function handlePreview() {
    setAppliedReportType(reportType);
    setAppliedBatchRange(batchRange);
    setStatusMessage(`Preview updated for ${reportType} (${program}, ${batchRange}).`);
  }

  function handleGenerateReport() {
    setAppliedReportType(reportType);
    setAppliedBatchRange(batchRange);

    reportSeq += 1;
    const filterParts = [program, batchRange];
    if (industry !== "All industries") filterParts.push(industry);

    const newEntry = {
      id: `r-${reportSeq}`,
      report:
        reportType === "Placement summary"
          ? "Placement summary by year"
          : reportType,
      filters: filterParts.join(" · "),
      format,
      generated: formatToday(),
    };

    setRecentReports((prev) => [newEntry, ...prev]);

    if (format === "CSV") {
      downloadCsv(
        `${reportType.toLowerCase().replaceAll(" ", "-")}.csv`,
        visiblePreviewRows
      );
      setStatusMessage(`${newEntry.report} (${format}) generated and downloaded.`);
    } else {
      setStatusMessage(`${newEntry.report} (${format}) added to Recent reports.`);
    }
  }

  function handleDownloadRecent(item) {
    if (item.format === "CSV") {
      downloadCsv(
        `${item.report.toLowerCase().replaceAll(" ", "-")}.csv`,
        visiblePreviewRows
      );
      setStatusMessage(`Downloaded ${item.report} (${item.format}).`);
    } else {
      setStatusMessage(`PDF export queued for "${item.report}" (${item.filters}).`);
    }
  }

  return (
    <div className="min-h-screen bg-surface text-ink">
      <AppHeader
        brand="Alumni Tracer"
        title="Reports"
        navItems={ADMIN_NAV_ITEMS}
        userName="Admin"
      />

      <main className="mx-auto max-w-screen-2xl space-y-6 px-4 py-6 sm:px-6 sm:py-8 lg:px-8">
        {/* Generate a Report Card */}
        <Card
          title="Generate a report"
          subtitle="Choose a report type, narrow it with filters, then preview or download"
        >
          <div className="space-y-5">
            {/* Report Type Pills */}
            <div>
              <p className="mb-2.5 text-[11px] font-bold uppercase tracking-[0.06em] text-ink-muted">
                Report type
              </p>
              <div className="flex flex-wrap gap-2">
                {REPORT_TYPES.map((type) => {
                  const active = reportType === type;
                  return (
                    <button
                      key={type}
                      type="button"
                      onClick={() => setReportType(type)}
                      className={`cursor-pointer rounded-full border px-3.5 py-1.5 text-xs font-medium transition ${
                        active
                          ? "border-ink bg-ink text-white"
                          : "border-line bg-surface text-ink hover:border-ink"
                      }`}
                    >
                      {type}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Filters Grid */}
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
              <div>
                <label
                  htmlFor="report-program"
                  className="mb-1.5 block text-xs font-medium text-ink-muted"
                >
                  Program
                </label>
                <select
                  id="report-program"
                  value={program}
                  onChange={(e) => setProgram(e.target.value)}
                  className="w-full rounded-lg border border-line bg-surface px-3.5 py-2.5 text-sm font-medium text-ink outline-none focus:border-ink focus:ring-2 focus:ring-ink/10"
                >
                  {PROGRAMS.map((item) => (
                    <option key={item} value={item}>
                      {item}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label
                  htmlFor="report-batches"
                  className="mb-1.5 block text-xs font-medium text-ink-muted"
                >
                  Graduation batches
                </label>
                <select
                  id="report-batches"
                  value={batchRange}
                  onChange={(e) => setBatchRange(e.target.value)}
                  className="w-full rounded-lg border border-line bg-surface px-3.5 py-2.5 text-sm font-medium text-ink outline-none focus:border-ink focus:ring-2 focus:ring-ink/10"
                >
                  {BATCH_RANGES.map((item) => (
                    <option key={item} value={item}>
                      {item}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label
                  htmlFor="report-industry"
                  className="mb-1.5 block text-xs font-medium text-ink-muted"
                >
                  Industry
                </label>
                <select
                  id="report-industry"
                  value={industry}
                  onChange={(e) => setIndustry(e.target.value)}
                  className="w-full rounded-lg border border-line bg-surface px-3.5 py-2.5 text-sm font-medium text-ink outline-none focus:border-ink focus:ring-2 focus:ring-ink/10"
                >
                  {INDUSTRIES.map((item) => (
                    <option key={item} value={item}>
                      {item}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <p className="mb-1.5 text-xs font-medium text-ink-muted">
                  Format
                </p>
                <div className="grid grid-cols-2 overflow-hidden rounded-lg border border-line">
                  {["PDF", "CSV"].map((option) => {
                    const active = format === option;
                    return (
                      <button
                        key={option}
                        type="button"
                        onClick={() => setFormat(option)}
                        className={`cursor-pointer py-2.5 text-xs font-semibold transition ${
                          active
                            ? "bg-ink text-white"
                            : "bg-surface text-ink-muted hover:bg-canvas hover:text-ink"
                        }`}
                      >
                        {option}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Actions */}
            <div className="flex flex-wrap items-center gap-3">
              <Button type="button" variant="outline" onClick={handlePreview}>
                Preview
              </Button>
              <Button type="button" onClick={handleGenerateReport}>
                Generate report
              </Button>
              {statusMessage && (
                <p className="text-xs font-medium text-ink-muted">
                  {statusMessage}
                </p>
              )}
            </div>
          </div>
        </Card>

        {/* Preview Table Card */}
        <Card
          title={previewTitle}
          subtitle={`Based on the filters above · showing ${visiblePreviewRows.length} of ${PREVIEW_ROWS.length} rows`}
        >
          <div className="overflow-x-auto">
            <table className="w-full min-w-[540px] border-collapse text-left text-sm">
              <thead>
                <tr className="bg-subtle text-[11px] font-bold uppercase tracking-[0.06em] text-ink-muted">
                  <th className="rounded-l-md px-4 py-3 font-bold">
                    Graduation year
                  </th>
                  <th className="px-4 py-3 font-bold">Alumni</th>
                  <th className="px-4 py-3 font-bold">Employed</th>
                  <th className="px-4 py-3 font-bold">Higher studies</th>
                  <th className="rounded-r-md px-4 py-3 font-bold">
                    Employment rate
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-subtle">
                {visiblePreviewRows.map((row) => (
                  <tr key={row.year} className="hover:bg-canvas/70">
                    <td className="px-4 py-3.5 font-medium text-ink">
                      {row.year}
                    </td>
                    <td className="px-4 py-3.5 text-ink">{row.alumni}</td>
                    <td className="px-4 py-3.5 text-ink">{row.employed}</td>
                    <td className="px-4 py-3.5 text-ink">
                      {row.higherStudies}
                    </td>
                    <td className="px-4 py-3.5 font-medium text-ink">
                      {row.rate}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>

        {/* Recent Reports Table Card */}
        <Card title="Recent reports" subtitle="Previously generated files">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[640px] border-collapse text-left text-sm">
              <thead>
                <tr className="bg-subtle text-[11px] font-bold uppercase tracking-[0.06em] text-ink-muted">
                  <th className="rounded-l-md px-4 py-3 font-bold">Report</th>
                  <th className="px-4 py-3 font-bold">Filters</th>
                  <th className="px-4 py-3 font-bold">Format</th>
                  <th className="px-4 py-3 font-bold">Generated</th>
                  <th className="rounded-r-md px-4 py-3 text-right font-bold">
                    Action
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-subtle">
                {recentReports.map((item) => (
                  <tr key={item.id} className="hover:bg-canvas/70">
                    <td className="px-4 py-3.5 font-medium text-ink">
                      {item.report}
                    </td>
                    <td className="px-4 py-3.5 text-ink-muted">
                      {item.filters}
                    </td>
                    <td className="px-4 py-3.5">
                      <span className="inline-flex rounded-full border border-line bg-surface px-2.5 py-0.5 text-[11px] font-semibold text-ink">
                        {item.format}
                      </span>
                    </td>
                    <td className="px-4 py-3.5 text-ink-muted">
                      {item.generated}
                    </td>
                    <td className="px-4 py-3.5 text-right">
                      <Button
                        type="button"
                        variant="outline"
                        size="sm"
                        onClick={() => handleDownloadRecent(item)}
                      >
                        Download
                      </Button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>
      </main>
    </div>
  );
}
