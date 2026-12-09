import { Activity, FlaskConical, Pill, Syringe, UserRoundSearch, Users } from "lucide-react";
import { Link } from "react-router-dom";
import QueueBoard from "../components/queue/QueueBoard";

const stats = [
  [Users, "Today's visits", "148", "+12%", "blue"],
  [Activity, "Waiting", "32", "7 priority", "amber"],
  [FlaskConical, "Lab samples", "19", "5 pending", "violet"],
  [Pill, "Dispensed", "64", "Today", "green"],
];

const tickets = [
  { id: 1, number: "A-042", name: "Maryam Ibrahim", matric: "CSC/21/1045", wait: "8 min", priority: "Normal" },
  { id: 2, number: "A-043", name: "John Samuel", matric: "MTH/22/0381", wait: "12 min", priority: "Normal" },
  { id: 3, number: "A-044", name: "Fatima Musa", matric: "NUR/20/1172", wait: "16 min", priority: "Emergency" },
];

export default function DashboardPage() {
  return (
    <>
      <div className="page-heading">
        <div><span className="eyebrow">Tuesday, 8 December</span><h1>Good morning, Aisha</h1></div>
        <Link className="btn btn-primary" to="/card-room/search"><UserRoundSearch size={17} /> Register patient</Link>
      </div>
      <section className="stat-grid">
        {stats.map(([Icon, label, value, detail, tone]) => (
          <article className="stat-card" key={label}>
            <div className={`stat-icon ${tone}`}><Icon size={21} /></div>
            <div><span>{label}</span><strong>{value}</strong><small>{detail}</small></div>
          </article>
        ))}
      </section>
      <div className="dashboard-grid">
        <QueueBoard title="Card room queue" tickets={tickets} />
        <section className="panel department-status">
          <header className="panel-header"><div><span className="eyebrow">Department status</span><h2>Live overview</h2></div></header>
          {[
            ["Emergency", 3, "Emergency"],
            ["Laboratory", 8, "Laboratory"],
            ["Injection / Dressing", 5, "Care"],
            ["Dispensary", 12, "Dispensary"],
          ].map(([name, count, link]) => (
            <Link className="department-row" key={name} to={`/${link.toLowerCase().replaceAll(" ", "-").replace("&-", "")}`}>
              <span>{name}</span><b>{count}</b><small>waiting</small>
            </Link>
          ))}
        </section>
      </div>
    </>
  );
}
