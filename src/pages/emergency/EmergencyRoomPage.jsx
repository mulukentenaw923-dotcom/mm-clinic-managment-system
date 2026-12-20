import { useState } from "react";
import EmergencyBadge from "../../components/common/EmergencyBadge";
import DepartmentRouter from "../../components/routing/DepartmentRouter";
import VisitSummaryBanner from "../../components/routing/VisitSummaryBanner";

export default function EmergencyRoomPage() {
  const [route, setRoute] = useState("");
  const patient = { name: "Fatima Musa", matric: "NUR/20/1172", department: "Nursing", visitDate: "8 Dec 2026", status: "Emergency triage" };
  return (
    <>
      <div className="page-heading"><div><span className="eyebrow">Emergency room</span><h1>Emergency triage</h1></div><EmergencyBadge level="Urgent" /></div>
      <VisitSummaryBanner patient={patient} />
      <div className="split-layout emergency-layout">
        <section className="panel">
          <header className="panel-header"><div><span className="eyebrow">Triage assessment</span><h2>Clinical observations</h2></div></header>
          <div className="vitals-grid">
            {[["Temperature","37.8","°C"],["Pulse","112","bpm"],["Blood pressure","118/76","mmHg"],["Respiration","22","rpm"]].map(([label,value,unit]) => (
              <label key={label}>{label}<div className="unit-input"><input defaultValue={value} /><span>{unit}</span></div></label>
            ))}
          </div>
          <label>Presenting complaint<textarea rows="4" defaultValue="Severe abdominal pain and dizziness." /></label>
          <label>Triage action<textarea rows="3" placeholder="Notes and immediate action..." /></label>
          <button className="btn btn-danger" onClick={() => setRoute("Emergency Care")}>Admit for emergency care</button>
        </section>
        <DepartmentRouter route={route} onRoute={setRoute} />
      </div>
    </>
  );
}
