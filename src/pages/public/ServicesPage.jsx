import { Activity, FlaskConical, Pill, Syringe, UserRoundCheck, Warehouse } from "lucide-react";

const services = [
  [UserRoundCheck, "Student Registration", "Identity verification, registration and queue assignment."],
  [Activity, "Emergency Care", "Rapid triage and urgent medical attention."],
  [FlaskConical, "Laboratory", "Sample collection and timely test result management."],
  [Syringe, "Injection & Dressing", "Minor procedures, injections and wound care."],
  [Pill, "Dispensary", "Prescription review and medication dispensing."],
  [Warehouse, "Drug Store", "Controlled medicine stock and inventory monitoring."],
];

export default function ServicesPage() {
  return (
    <main className="public-page">
      <span className="eyebrow">Clinical Services</span>
      <h1>Care across every stage of your visit.</h1>
      <div className="feature-grid">
        {services.map(([Icon, title, text]) => (
          <article className="feature-card" key={title}>
            <div className="feature-icon"><Icon size={22} /></div>
            <h3>{title}</h3><p>{text}</p>
          </article>
        ))}
      </div>
    </main>
  );
}
