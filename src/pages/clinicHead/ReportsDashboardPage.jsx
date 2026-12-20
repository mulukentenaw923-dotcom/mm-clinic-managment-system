import { Download, TrendingUp, Users, Activity, FlaskConical } from "lucide-react";

const summaryMetrics = [
  { Icon: Users, label: "Total visits", value: "1,284", change: "+8.2%", tone: "blue" },
  { Icon: Activity, label: "Emergency cases", value: "96", change: "+3.1%", tone: "amber" },
  { Icon: FlaskConical, label: "Lab tests", value: "438", change: "+12.4%", tone: "violet" },
  { Icon: TrendingUp, label: "Discharge rate", value: "94%", change: "+1.8%", tone: "green" },
];

const weeklyActivity = [
  { day: "Mon", value: 42 },
  { day: "Tue", value: 58 },
  { day: "Wed", value: 48 },
  { day: "Thu", value: 72 },
  { day: "Fri", value: 64 },
  { day: "Sat", value: 86 },
  { day: "Sun", value: 76 },
];

const departmentDistribution = [
  { name: "Card Room", value: 38, tone: "blue" },
  { name: "Laboratory", value: 26, tone: "violet" },
  { name: "Dispensary", value: 21, tone: "green" },
  { name: "Emergency", value: 15, tone: "amber" },
];

const csvCell = (value) => `"${String(value).replace(/"/g, '""')}"`;

export default function ReportsDashboardPage() {
  const exportReport = () => {
    const rows = [
      ["Section", "Metric", "Value", "Change"],
      ...summaryMetrics.map(({ label, value, change }) => [
        "Summary",
        label,
        value,
        `${change} this month`,
      ]),
      ...weeklyActivity.map(({ day, value }) => [
        "Weekly activity",
        day,
        `${value}%`,
        "",
      ]),
      ...departmentDistribution.map(({ name, value }) => [
        "Department distribution",
        name,
        `${value}%`,
        "",
      ]),
    ];
    const csv = rows.map((row) => row.map(csvCell).join(",")).join("\r\n");
    const blob = new Blob(["\uFEFF", csv], { type: "text/csv;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `clinic-report-${new Date().toISOString().slice(0, 10)}.csv`;
    document.body.appendChild(link);
    link.click();
    link.remove();
    window.setTimeout(() => URL.revokeObjectURL(url), 0);
  };

  return (
    <>
      <div className="page-heading"><div><span className="eyebrow">Clinic head</span><h1>Reports dashboard</h1></div><button className="btn btn-outline" type="button" onClick={exportReport}><Download size={16} /> Export report</button></div>
      <section className="stat-grid">
        {summaryMetrics.map(({ Icon, label, value, change, tone }) => <article className="stat-card" key={label}><div className={`stat-icon ${tone}`}><Icon size={21} /></div><div><span>{label}</span><strong>{value}</strong><small>{change} this month</small></div></article>)}
      </section>
      <div className="dashboard-grid">
        <section className="panel chart-panel">
          <header className="panel-header"><div><span className="eyebrow">Weekly activity</span><h2>Patient visits</h2></div></header>
          <div className="bar-chart">{weeklyActivity.map(({ day, value }) => <div key={day}><div style={{ height: `${value}%` }} /><span>{day}</span></div>)}</div>
        </section>
        <section className="panel">
          <header className="panel-header"><div><span className="eyebrow">Visit distribution</span><h2>Departments</h2></div></header>
          <div className="distribution-list">
            {departmentDistribution.map(({ name, value, tone }) => <div key={name}><span>{name}</span><div className="distribution-track"><i className={tone} style={{ width: `${value}%` }} /></div><b>{value}%</b></div>)}
          </div>
        </section>
      </div>
    </>
  );
}
