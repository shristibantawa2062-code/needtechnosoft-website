import { useIsMobile } from "../hooks/useIsMobile";
import { Logo } from "./Logo";

export const About = () => {
  const isMobile = useIsMobile();
  return (
    <section id="about" className="nt-section" style={{ background: "var(--dark)" }}>
      <div className="glow-bg" style={{ width: 500, height: 500, background: "radial-gradient(ellipse, rgba(0,120,220,0.22) 0%, transparent 70%)", top: "20%", left: "-8%" }} />

      <div style={{ maxWidth: 1100, margin: "0 auto", position: "relative" }}>
        <div className="grid-2" style={{ alignItems: "center" }}>
          <div className="fade-in section-header-mobile">
            <div className="section-tag">Who we are</div>
            <h2 className="nt-h2" style={{ marginBottom: 20 }}>A Software Company<br />Built on <span className="grad-text">Trust</span></h2>
            <p style={{ fontSize: 15, color: "var(--muted)", lineHeight: 1.8, marginBottom: 28 }}>
              {isMobile
                ? "Based in Biratnagar, Nepal, we deliver high-quality software with technical depth and a genuine commitment to client success."
                : "Based in Biratnagar, Nepal, Need Technosoft Pvt Ltd delivers high-quality software products and services to clients across industries. We combine technical depth with a genuine commitment to client success."}
            </p>

            <ul style={{ listStyle: "none", display: "flex", flexDirection: "column", gap: 14, textAlign: "left" }}>
              {[
                "Experienced team of developers, designers, and strategists",
                "5-star rated on Google with 34+ verified client reviews",
                "End-to-end project delivery from discovery to deployment",
                "Transparent communication and on-time delivery guarantee",
                "Local presence with a global quality standard",
              ].map((item, i) => (
                <li key={i} style={{ display: "flex", alignItems: "flex-start", gap: 12, fontSize: 14, color: "var(--muted)", lineHeight: 1.6 }}>
                  <span style={{ width: 18, height: 18, border: "1px solid var(--cyan)", background: "rgba(0,200,255,.08)", flexShrink: 0, marginTop: 3, borderRadius: 2, display: "flex", alignItems: "center", justifyContent: "center" }}>
                    <svg width={10} height={10} viewBox="0 0 12 12" fill="none"><path d="M2 6l3 3 5-5" stroke="var(--cyan)" strokeWidth={1.8} strokeLinecap="round"/></svg>
                  </span>
                  {item}
                </li>
              ))}
            </ul>

            <div style={{ marginTop: 36, display: "flex", gap: 14, flexWrap: "wrap", justifyContent: isMobile ? "center" : "flex-start" }}>
              <button className="btn-primary" style={{ width: isMobile ? "100%" : "auto" }} onClick={() => document.getElementById("contact").scrollIntoView({ behavior: "smooth" })}>Work With Us</button>
              <button className="btn-ghost" style={{ width: isMobile ? "100%" : "auto" }} onClick={() => document.getElementById("portfolio").scrollIntoView({ behavior: "smooth" })}>Why Choose Us</button>
            </div>
          </div>

          <div className="fade-in">
            <div className="nt-card" style={{ borderRadius: 6, overflow: "hidden" }}>
              <div style={{
                background: "rgba(0,200,255,.05)", borderBottom: "1px solid var(--border)", padding: "24px 24px",
                display: "flex", alignItems: "center", gap: 14, flexWrap: "wrap",
                justifyContent: isMobile ? "center" : "flex-start", textAlign: isMobile ? "center" : "left",
              }}>
                <Logo size={isMobile ? 40 : 48} />
                <div>
                  <div style={{ fontWeight: 700, fontSize: 14, letterSpacing: ".06em" }}>Need Technosoft Pvt Ltd</div>
                  <div style={{ fontSize: 11, color: "var(--muted)", marginTop: 3, letterSpacing: ".06em" }}>Software Company · Biratnagar, NP</div>
                </div>
                <div style={{ marginLeft: isMobile ? "auto" : "auto", textAlign: "right" }}>
                  <div style={{ color: "#FFB800", fontSize: 15, fontWeight: 700 }}>★ 5.0</div>
                  <div style={{ fontSize: 10, color: "var(--dim)" }}>Google Reviews</div>
                </div>
              </div>

              {[
                { label: "Address", val: "Pipal Chowk\nBiratnagar 56613, Nepal" },
                { label: "Phone", val: "+977 9852078275" },
                { label: "Hours", val: "Sunday – Friday\n9:00 AM to 5:00 PM" },
                { label: "Status", val: "Currently Open" },
              ].map((row, i) => (
                <div key={i} style={{ padding: "18px 24px", borderBottom: "1px solid var(--border)", display: "flex", gap: 20, alignItems: "flex-start", flexWrap: "wrap" }}>
                  <span style={{ fontSize: 11, fontWeight: 600, letterSpacing: ".1em", textTransform: "uppercase", color: "var(--dim)", minWidth: 64, paddingTop: 2 }}>{row.label}</span>
                  <span style={{ fontSize: 13, color: "var(--muted)", lineHeight: 1.7, whiteSpace: "pre-line" }}>
                    {row.label === "Status" ? <span style={{ color: "#22DD88", fontWeight: 600 }}>{row.val}</span> : row.val}
                  </span>
                </div>
              ))}

              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", borderTop: "1px solid var(--border)" }}>
                <div style={{ padding: "20px 24px", borderRight: "1px solid var(--border)" }}>
                  <div style={{ fontSize: 26, fontWeight: 800, color: "var(--cyan)" }}>34+</div>
                  <div style={{ fontSize: 11, color: "var(--dim)", marginTop: 4, letterSpacing: ".08em", textTransform: "uppercase" }}>Google Reviews</div>
                </div>
                <div style={{ padding: "20px 24px" }}>
                  <div style={{ fontSize: 26, fontWeight: 800, color: "var(--cyan)" }}>5.0</div>
                  <div style={{ fontSize: 11, color: "var(--dim)", marginTop: 4, letterSpacing: ".08em", textTransform: "uppercase" }}>Perfect Rating</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
