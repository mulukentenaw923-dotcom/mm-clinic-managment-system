import { ArrowRight, CalendarCheck, Clock3, ShieldCheck, Stethoscope } from "lucide-react";
import { Link } from "react-router-dom";

export default function HomePage() {
  return (
    <main>
      <section className="hero">
        <div className="hero-copy">
          <span className="eyebrow">Modibbo Adama University Health Centre</span>
          <h1>Quality healthcare for our university community.</h1>
          <p>Accessible, coordinated and compassionate care for students, staff and the MAU community.</p>
          <div className="hero-actions">
            <Link className="btn btn-primary" to="/login">Access Portal <ArrowRight size={17} /></Link>
            <Link className="btn btn-outline" to="/services">Explore Services</Link>
          </div>
        </div>
        <div className="hero-panel">
          <div className="hero-panel-icon"><Stethoscope size={44} /></div>
          <strong>Open Monday–Friday</strong>
          <span>8:00 AM — 4:00 PM</span>
          <div className="status-pill"><span /> Clinic is open</div>
        </div>
      </section>
      <section className="feature-grid">
        {[
          [CalendarCheck, "Easy Registration", "Quick student verification and electronic visit records."],
          [Clock3, "Shorter Waiting Time", "Live queues keep patients moving through each department."],
          [ShieldCheck, "Trusted Care", "Secure, coordinated service across the full clinical pathway."],
        ].map(([Icon, title, text]) => (
          <article className="feature-card" key={title}>
            <div className="feature-icon"><Icon size={22} /></div>
            <h3>{title}</h3>
            <p>{text}</p>
          </article>
        ))}
      </section>
    </main>
  );
}
