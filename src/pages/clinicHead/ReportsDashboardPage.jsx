import { Download, TrendingUp, Users, Activity, FlaskConical } from "lucide-react";

export default function ReportsDashboardPage() {
  const bars = [42, 58, 48, 72, 64, 86, 76];
  return (
    <>
      <div className="page-heading"><div><span className="eyebrow">Clinic head</span><h1>Reports dashboard</h1></div><button className="btn btn-outline"><Download size={16} /> Export report</button></div>
      <section className="stat-grid">
        {[
          [Users, "Total visits", "1,284", "+8.2%", "blue"],
          [Activity, "Emergency cases", "96", "+3.1%", "amber"],
          [FlaskConical, "Lab tests", "438", "+12.4%", "violet"],
          [TrendingUp, "Discharge rate", "94%", "+1.8%", "green"],
        ].map(([Icon,label,value,change,tone]) => <article className="stat-card" key={label}><div className={`stat-icon ${tone}`}><Icon size={21} /></div><div><span>{label}</span><strong>{value}</strong><small>{change} this month</small></div></article>)}
      </section>
      <div className="dashboard-grid">
        <section className="panel chart-panel">
          <header className="panel-header"><div><span className="eyebrow">Weekly activity</span><h2>Patient visits</h2></div></header>
          <div className="bar-chart">{bars.map((height, i) => <div key={i}><div style={{ height: `${height}%` }} /><span>{["Mon","Tue","Wed","Thu","Fri","Sat","Sun"][i]}</span></div>)}</div>
        </section>
        <section className="panel">
          <header className="panel-header"><div><span className="eyebrow">Visit distribution</span><h2>Departments</h2></div></header>
          <div className="distribution-list">
            {[["Card Room",38,"blue"],["Laboratory",26,"violet"],["Dispensary",21,"green"],["Emergency",15,"amber"]].map(([name,value,tone]) => <div key={name}><span>{name}</span><div className="distribution-track"><i className={tone} style={{ width: `${value}%` }} /></div><b>{value}%</b></div>)}
          </div>
        </section>
      </div>
    </>
  );
}
