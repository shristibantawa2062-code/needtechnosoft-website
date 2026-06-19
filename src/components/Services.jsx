import { useIsMobile } from "../hooks/useIsMobile";

const ServiceIcon = ({ d }) => (
  <svg width={22} height={22} viewBox="0 0 24 24" fill="none" stroke="var(--cyan)" strokeWidth={1.6} strokeLinecap="round" strokeLinejoin="round">
    {d}
  </svg>
);

const SERVICES = [
  { icon: <ServiceIcon d={<><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/></>} />, title: "Software Development", desc: "Custom software built to perform and scale, from desktop apps to complex backend systems." },
  { icon: <ServiceIcon d={<><rect x="3" y="3" width="18" height="14" rx="1"/><path d="M8 21h8M12 17v4"/></>} />, title: "Web Development", desc: "Full-stack web apps built with modern frameworks — responsive, fast, and built to scale." },
  { icon: <ServiceIcon d={<><rect x="5" y="2" width="14" height="20" rx="2"/><circle cx="12" cy="17" r="1" fill="var(--cyan)" stroke="none"/></>} />, title: "Mobile Applications", desc: "Native and cross-platform iOS & Android apps with a seamless user experience." },
  { icon: <ServiceIcon d={<><path d="M4 6h16M4 12h16M4 18h16"/><circle cx="8" cy="6" r="2"/><circle cx="16" cy="12" r="2"/><circle cx="8" cy="18" r="2"/></>} />, title: "Enterprise Software", desc: "Custom ERP, CRM, and management systems that streamline your operations." },
  { icon: <ServiceIcon d={<><path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"/></>} />, title: "UI / UX Design", desc: "User-centred design that converts — wireframes, prototypes, polished interfaces." },
  { icon: <ServiceIcon d={<><ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M3 5v14c0 1.7 4 3 9 3s9-1.3 9-3V5"/><path d="M3 12c0 1.7 4 3 9 3s9-1.3 9-3"/></>} />, title: "Database Solutions", desc: "Secure, fast SQL & NoSQL architecture, optimisation, and data infrastructure." },
  { icon: <ServiceIcon d={<><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 12 19.79 19.79 0 0 1 1.62 3.38 2 2 0 0 1 3.6 1.27h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.91 8.91a16 16 0 0 0 6.07 6.07l1.2-1.2a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z"/></>} />, title: "IT Consulting", desc: "Strategic guidance, audits, and roadmaps to make the right tech decisions." },
];

export const Services = () => {
  const isMobile = useIsMobile(600);
  return (
  <section id="services" className="nt-section" style={{ background: "var(--dark2)" }}>
    <div className="glow-bg" style={{ width: 600, height: 400, background: "radial-gradient(ellipse, rgba(0,80,180,0.18) 0%, transparent 70%)", top: "30%", right: "-10%" }} />

    <div style={{ maxWidth: 1100, margin: "0 auto", position: "relative" }}>
      <div className="fade-in section-header-mobile" style={{ marginBottom: 48 }}>
        <div className="section-tag">What we do</div>
        <h2 className="nt-h2" style={{ marginBottom: 14 }}>Services Built for<br />Modern Business</h2>
        <p style={{ fontSize: isMobile ? 14 : 16, color: "var(--muted)", maxWidth: 480, lineHeight: 1.7 }}>
          {isMobile
            ? "Robust, scalable software solutions tailored to your needs."
            : "From concept to deployment, we deliver robust, scalable software solutions tailored to your exact requirements."}
        </p>
      </div>

      <div className="grid-3 fade-in">
        {SERVICES.map((s, i) => (
          <div key={i} className="nt-card" style={{ padding: "32px 28px", borderRadius: 4, position: "relative", overflow: "hidden" }}>
            <div className="card-icon-box" style={{ width: 46, height: 46, border: "1px solid var(--border2)", display: "flex", alignItems: "center", justifyContent: "center", marginBottom: 22, borderRadius: 4, background: "rgba(0,200,255,.04)" }}>
              {s.icon}
            </div>
            <div style={{ fontSize: 15, fontWeight: 700, marginBottom: 10, letterSpacing: ".01em" }}>{s.title}</div>
            <div style={{ fontSize: 13, color: "var(--muted)", lineHeight: 1.75 }}>{s.desc}</div>
            <div className="card-number" style={{ position: "absolute", bottom: 20, right: 22, fontSize: 10, color: "var(--dim)", fontWeight: 700, letterSpacing: ".12em" }}>
              {String(i + 1).padStart(2, "0")}
            </div>
            <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: 2, background: "linear-gradient(90deg, var(--cyan), var(--cyan2))", opacity: 0, transition: "opacity .3s" }} className="card-accent" />
          </div>
        ))}
      </div>
    </div>
  </section>
  );
};
