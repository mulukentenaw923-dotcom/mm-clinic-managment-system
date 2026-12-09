import { HeartPulse, Target, Users } from "lucide-react";

export default function AboutPage() {
  return (
    <main className="public-page">
      <span className="eyebrow">About MAU Clinic</span>
      <h1>Care that keeps our community learning and thriving.</h1>
      <p className="public-lead">The MAU Clinic provides primary healthcare, preventive services and emergency support to students, academic and non-academic staff.</p>
      <div className="feature-grid">
        {[
          [HeartPulse, "Our Mission", "Deliver accessible, evidence-based healthcare with dignity."],
          [Target, "Our Purpose", "Reduce barriers to care and improve health outcomes."],
          [Users, "Our Community", "Support every member of the university community."],
        ].map(([Icon, title, text]) => (
          <article className="feature-card" key={title}>
            <div className="feature-icon"><Icon size={22} /></div>
            <h3>{title}</h3><p>{text}</p>
          </article>
        ))}
      </div>
    </main>
  );
}
