import { Clock3, Mail, MapPin, Phone } from "lucide-react";

export default function ContactPage() {
  return (
    <main className="public-page">
      <span className="eyebrow">Contact</span>
      <h1>How can we help?</h1>
      <div className="contact-grid">
        <section className="panel">
          <h2>Clinic information</h2>
          <div className="contact-list">
            <p><MapPin size={18} /><span><strong>Location</strong>MAU Health Centre, Yola, Adamawa State</span></p>
            <p><Phone size={18} /><span><strong>Phone</strong>+234 (0) 803 000 0000</span></p>
            <p><Mail size={18} /><span><strong>Email</strong>clinic@mau.edu.ng</span></p>
            <p><Clock3 size={18} /><span><strong>Hours</strong>Monday–Friday, 8:00 AM–4:00 PM</span></p>
          </div>
        </section>
        <section className="panel">
          <h2>Send a message</h2>
          <form className="form-grid" onSubmit={(e) => e.preventDefault()}>
            <label>Full name<input required placeholder="Your name" /></label>
            <label>Email address<input type="email" required placeholder="you@example.com" /></label>
            <label className="span-2">Message<textarea required rows="5" placeholder="How can we help?" /></label>
            <button className="btn btn-primary span-2" type="submit">Send Message</button>
          </form>
        </section>
      </div>
    </main>
  );
}
