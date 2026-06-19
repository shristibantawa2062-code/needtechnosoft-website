import { useIsMobile } from "../hooks/useIsMobile";

export const Home = () => {
  const isMobile = useIsMobile();
  return (
    <section
      id="home"
      className="nt-section"
      style={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        paddingTop: isMobile ? 110 : 120,
        paddingBottom: isMobile ? 60 : 80,
      }}
    >
      <div className="glow-bg" style={{ width: 700, height: 500, background: "radial-gradient(ellipse, rgba(0,100,200,0.35) 0%, transparent 70%)", top: "10%", left: "50%", transform: "translateX(-50%)" }} />
      <div className="glow-bg" style={{ width: 400, height: 400, background: "radial-gradient(ellipse, rgba(0,200,255,0.12) 0%, transparent 70%)", top: "30%", left: "-5%" }} />
      <div className="glow-bg" style={{ width: 400, height: 400, background: "radial-gradient(ellipse, rgba(0,80,180,0.2) 0%, transparent 70%)", top: "20%", right: "-5%" }} />

      <div style={{ position: "relative", textAlign: "center", maxWidth: 820, width: "100%" }}>
        <h1 className="nt-h1" style={{ marginBottom: 20 }}>
          We Build <span className="grad-text">Digital Products</span><br />That Drive Results
        </h1>
        <p style={{ fontSize: isMobile ? 15 : 17, color: "var(--muted)", maxWidth: 560, margin: "0 auto 40px", lineHeight: 1.75, padding: isMobile ? "0 8px" : 0 }}>
          Custom software solutions — web platforms, mobile apps, and enterprise systems — crafted with precision for businesses across Nepal and beyond.
        </p>

        <div style={{ display: "flex", gap: 14, justifyContent: "center", flexWrap: "wrap" }}>
          <button className="btn-primary" style={{ width: isMobile ? "100%" : "auto", maxWidth: 280 }} onClick={() => document.getElementById("contact").scrollIntoView({ behavior: "smooth" })}>Start a Project</button>
          <button className="btn-ghost" style={{ width: isMobile ? "100%" : "auto", maxWidth: 280 }} onClick={() => document.getElementById("services").scrollIntoView({ behavior: "smooth" })}>Explore Services</button>
        </div>

        <div className="hero-stats-row">
          {[
            { num: "5.0★", label: "Google Rating" },
            { num: "34+",  label: "Verified Reviews" },
            { num: "100%", label: "Client Focused" },
            { num: "5+",   label: "Years of Excellence" },
          ].map((s, i) => (
            <div key={i} className={i < 3 ? "bordered" : ""}>
              <div style={{ fontFamily: "Inter", fontSize: isMobile ? 26 : 34, fontWeight: 800, color: "var(--cyan)", letterSpacing: "-.02em" }}>{s.num}</div>
              <div style={{ fontSize: 11, color: "var(--muted)", letterSpacing: ".1em", textTransform: "uppercase", marginTop: 6 }}>{s.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
