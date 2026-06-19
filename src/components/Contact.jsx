import { useState } from "react";

export const Contact = () => {
  const [form, setForm] = useState({ name: "", email: "", service: "", message: "" });
  const [sent, setSent] = useState(false);

  const handleSubmit = (event) => {
    event.preventDefault();
    setSent(true);
    setTimeout(() => setSent(false), 4000);
    setForm({ name: "", email: "", service: "", message: "" });
  };

  return (
    <section id="contact" className="nt-section" style={{ padding: "110px 48px", background: "var(--dark)" }}>
      <div className="glow-bg" style={{ width: 600, height: 500, background: "radial-gradient(ellipse, rgba(0,120,220,0.2) 0%, transparent 70%)", top: "20%", left: "50%", transform: "translateX(-50%)" }} />

      <div style={{ maxWidth: 1100, margin: "0 auto", position: "relative" }}>
        <div className="grid-2" style={{ gap: 80, alignItems: "start" }}>
          <div className="fade-in">
            <div className="section-tag">Get in touch</div>
            <h2 className="nt-h2" style={{ marginBottom: 20 }}>
              Let's Build<br /><span className="grad-text">Something Great</span>
            </h2>
            <p style={{ fontSize: 15, color: "var(--muted)", lineHeight: 1.85, marginBottom: 48 }}>
              Have a project in mind? Tell us about it. We typically respond within one business day.
            </p>

            {[
              { icon: <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 12 19.79 19.79 0 0 1 1.62 3.38 2 2 0 0 1 3.6 1.27h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.91 8.91a16 16 0 0 0 6.07 6.07l1.2-1.2a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z" />, label: "Phone", val: "+977 9852078275" },
              { icon: <><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></>, label: "Email", val: "needtechnosoft@gmail.com / info@needtechnosoft.com.np" },
              { icon: <><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></>, label: "Address", val: "Pipal Chowk, Biratnagar 56613, Nepal" },
              { icon: <><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></>, label: "Hours", val: "Sunday – Friday · 9:00 AM to 5:00 PM" },
            ].map((contact) => (
              <div key={contact.label} style={{ display: "flex", gap: 18, alignItems: "flex-start", marginBottom: 28 }}>
                <div style={{ width: 42, height: 42, border: "1px solid var(--border2)", background: "rgba(0,200,255,.05)", display: "flex", alignItems: "center", justifyContent: "center", borderRadius: 4, flexShrink: 0 }}>
                  <svg width={18} height={18} viewBox="0 0 24 24" fill="none" stroke="var(--cyan)" strokeWidth={1.6} strokeLinecap="round">{contact.icon}</svg>
                </div>
                <div>
                  <div style={{ fontSize: 10, fontWeight: 700, letterSpacing: ".14em", textTransform: "uppercase", color: "var(--dim)", marginBottom: 4 }}>{contact.label}</div>
                  <div style={{ fontSize: 14, color: "var(--muted)", lineHeight: 1.6 }}>{contact.val}</div>
                </div>
              </div>
            ))}
          </div>

          <div className="fade-in">
            <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: 18 }}>
              <div className="grid-2" style={{ gap: 16 }}>
                <div>
                  <label className="nt-label">Full Name</label>
                  <input className="nt-input" placeholder="Your name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} required />
                </div>
                <div>
                  <label className="nt-label">Email Address</label>
                  <input className="nt-input" type="email" placeholder="you@company.com" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} required />
                </div>
              </div>

              <div>
                <label className="nt-label">Service Needed</label>
                <select className="nt-input" value={form.service} onChange={(e) => setForm({ ...form, service: e.target.value })} required style={{ appearance: "none", cursor: "pointer" }}>
                  <option value="" disabled>Select a service</option>
                  {[
                    "Web Development",
                    "Mobile Application",
                    "Enterprise Software",
                    "UI / UX Design",
                    "Database Solutions",
                    "IT Consulting",
                    "Other",
                  ].map((item) => (
                    <option key={item} value={item}>{item}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="nt-label">Project Details</label>
                <textarea className="nt-input" rows={5} placeholder="Tell us about your project, timeline, and goals..." value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} required style={{ resize: "vertical" }} />
              </div>

              <button type="submit" className="btn-primary" style={{ width: "100%", padding: 16, fontSize: 13 }}>
                {sent ? "✓ Message Sent!" : "Send Message"}
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};
