import { Activity, CalendarDays, UserRound } from "lucide-react";

export default function VisitSummaryBanner({ patient }) {
  return (
    <section className="visit-banner">
      <div className="patient-avatar"><UserRound size={25} /></div>
      <div className="visit-patient">
        <strong>{patient.name}</strong>
        <span>{patient.matric} · {patient.department}</span>
      </div>
      <div className="visit-detail"><CalendarDays size={16} /><span>Visit date<strong>{patient.visitDate}</strong></span></div>
      <div className="visit-detail"><Activity size={16} /><span>Status<strong>{patient.status}</strong></span></div>
    </section>
  );
}
