export const Home = () => (
  <section id="home" className="nt-section" style={{ minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center", padding: "120px 48px 80px" }}>
    <div className="glow-bg" style={{ width: 700, height: 500, background: "radial-gradient(ellipse, rgba(0,100,200,0.35) 0%, transparent 70%)", top: "10%", left: "50%", transform: "translateX(-50%)" }} />
    <div className="glow-bg" style={{ width: 400, height: 400, background: "radial-gradient(ellipse, rgba(0,200,255,0.12) 0%, transparent 70%)", top: "30%", left: "-5%" }} />
    <div className="glow-bg" style={{ width: 400, height: 400, background: "radial-gradient(ellipse, rgba(0,80,180,0.2) 0%, transparent 70%)", top: "20%", right: "-5%" }} />

    <div style={{ position: "relative", textAlign: "center", maxWidth: 820 }}>

      <h1 className="nt-h1" style={{ marginBottom: 20 }}>
        We Build <span className="grad-text">Digital Products</span><br />That Drive Results
      </h1>
      <p style={{ fontSize: 17, color: "var(--muted)", maxWidth: 560, margin: "0 auto 44px", lineHeight: 1.75 }}>
        Custom software solutions — web platforms, mobile apps, and enterprise systems — crafted with precision for businesses across Nepal and beyond.
      </p>

      <div style={{ display: "flex", gap: 16, justifyContent: "center", flexWrap: "wrap" }}>
        <button className="btn-primary" onClick={() => document.getElementById("contact").scrollIntoView({ behavior: "smooth" })}>
          Start a Project
        </button>
        <button className="btn-ghost" onClick={() => document.getElementById("services").scrollIntoView({ behavior: "smooth" })}>
          Explore Services
        </button>
      </div>

      <div style={{ display: "flex", gap: 0, justifyContent: "center", marginTop: 72, borderTop: "1px solid var(--border)", paddingTop: 48 }}>
        {[
          { num: "5.0★", label: "Google Rating" },
          { num: "34+", label: "Verified Reviews" },
          { num: "100%", label: "Client Focused" },
          { num: "5+", label: "Years of Excellence" },
        ].map((stat, index) => (
          <div key={stat.label} style={{ flex: 1, textAlign: "center", borderRight: index < 3 ? "1px solid var(--border)" : "none", padding: "0 32px" }}>
            <div style={{ fontFamily: "Inter", fontSize: 34, fontWeight: 800, color: "var(--cyan)", letterSpacing: "-.02em" }}>{stat.num}</div>
            <div style={{ fontSize: 11, color: "var(--muted)", letterSpacing: ".1em", textTransform: "uppercase", marginTop: 6 }}>{stat.label}</div>
          </div>
        ))}
      </div>
    </div>
  </section>
);
