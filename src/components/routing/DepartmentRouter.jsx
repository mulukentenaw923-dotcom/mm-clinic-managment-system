import { ArrowRight } from "lucide-react";

export default function DepartmentRouter({ route, onRoute }) {
  const departments = ["Laboratory", "Injection & Dressing", "Dispensary", "Records"];
  return (
    <section className="panel">
      <header className="panel-header"><div><span className="eyebrow">Patient routing</span><h2>Send to department</h2></div></header>
      <div className="route-options">
        {departments.map((department) => (
          <button
            key={department}
            className={route === department ? "route-option selected" : "route-option"}
            onClick={() => onRoute(department)}
          >
            {department}<ArrowRight size={16} />
          </button>
        ))}
      </div>
    </section>
  );
}
