import { useIsMobile } from "../hooks/useIsMobile";

const WHY = [
  { num: "01", title: "Client-First Approach", desc: "We listen before we build, aligning every solution with your business goals from day one." },
  { num: "02", title: "End-to-End Delivery", desc: "From discovery to deployment, we own the full lifecycle so you avoid juggling vendors." },
  { num: "03", title: "Proven Technical Expertise", desc: "Deep experience across React, Node.js, Java, and Python — clean, maintainable code." },
  { num: "04", title: "On-Time, Every Time", desc: "Agile delivery keeps projects on track with transparent milestones, zero surprises." },
  { num: "05", title: "5-Star Rated Service", desc: "34+ verified Google reviews with a perfect 5.0 rating built on honest communication." },
  { num: "06", title: "Scalable Solutions", desc: "We build with growth in mind, so your architecture scales as your needs evolve." },
];

export const Portfolio = () => {
  const isMobile = useIsMobile(600);
  return (
  <section id="portfolio" className="nt-section" style={{ background: "var(--dark2)" }}>
    <div className="glow-bg" style={{ width: 500, height: 400, background: "radial-gradient(ellipse, rgba(0,100,200,0.18) 0%, transparent 70%)", top: "10%", right: "5%" }} />

    <div style={{ maxWidth: 1100, margin: "0 auto", position: "relative" }}>
      <div className="fade-in section-header-mobile" style={{ marginBottom: 48, display: "flex", justifyContent: "space-between", alignItems: isMobile ? "center" : "flex-end", flexDirection: isMobile ? "column" : "row", flexWrap: "wrap", gap: 20 }}>
        <div>
          <div className="section-tag">Why choose us</div>
          <h2 className="nt-h2">The Need Technosoft<br /><span className="grad-text">Difference</span></h2>
        </div>
        <p style={{ fontSize: 15, color: "var(--muted)", maxWidth: 380, lineHeight: 1.75 }}>
          {isMobile
            ? "We build lasting solutions and the partnerships that make them succeed."
            : "We don't just write code — we build lasting digital solutions and the partnerships that make them succeed."}
        </p>
      </div>

      <div className="grid-3 fade-in">
        {WHY.map((w, i) => (
          <div key={i} className="nt-card" style={{ borderRadius: 4, padding: "32px 26px", display: "flex", flexDirection: "column", gap: 14, position: "relative", overflow: "hidden" }}>
            <div className="card-number" style={{ fontSize: 11, fontWeight: 800, letterSpacing: ".2em", color: "var(--cyan)", opacity: 0.4 }}>{w.num}</div>
            <div style={{ fontSize: 16, fontWeight: 700, letterSpacing: "-.01em", lineHeight: 1.3 }}>{w.title}</div>
            <div style={{ fontSize: 13, color: "var(--muted)", lineHeight: 1.75, flex: 1 }}>{w.desc}</div>
            <div style={{ position: "absolute", top: 0, left: 0, width: 2, height: "100%", background: "linear-gradient(180deg, var(--cyan), transparent)", opacity: 0.3 }} />
          </div>
        ))}
      </div>
    </div>
  </section>
  );
};
