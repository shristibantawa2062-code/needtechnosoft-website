const WHY_US = [
  {
    num: "01",
    title: "Client-First Approach",
    desc: "Every project begins with understanding your goals. We listen before we build, ensuring every solution is aligned with your business objectives from day one.",
  },
  {
    num: "02",
    title: "End-to-End Delivery",
    desc: "From initial discovery and design through to development, testing, and deployment — we own the full lifecycle so you don't have to manage multiple vendors.",
  },
  {
    num: "03",
    title: "Proven Technical Expertise",
    desc: "Our team brings deep experience across modern stacks — React, Node.js, Java, Python, and more — delivering clean, maintainable code that stands the test of time.",
  },
  {
    num: "04",
    title: "On-Time, Every Time",
    desc: "We respect your timelines. Our agile delivery process keeps projects on track with transparent milestones, regular updates, and zero surprises at the finish line.",
  },
  {
    num: "05",
    title: "5-Star Rated Service",
    desc: "34+ verified Google reviews with a perfect 5.0 rating. Our reputation is built on results, honest communication, and long-term partnerships with our clients.",
  },
  {
    num: "06",
    title: "Scalable Solutions",
    desc: "We build with growth in mind. Whether you're a startup or an established business, our architectures are designed to scale seamlessly as your needs evolve.",
  },
];

export const Portfolio = () => (
  <section id="portfolio" className="nt-section" style={{ padding: "110px 48px", background: "var(--dark2)" }}>
    <div className="glow-bg" style={{ width: 500, height: 400, background: "radial-gradient(ellipse, rgba(0,100,200,0.18) 0%, transparent 70%)", top: "10%", right: "5%" }} />

    <div style={{ maxWidth: 1100, margin: "0 auto", position: "relative" }}>
      <div className="fade-in" style={{ marginBottom: 64, display: "flex", justifyContent: "space-between", alignItems: "flex-end", flexWrap: "wrap", gap: 24 }}>
        <div>
          <div className="section-tag">Why choose us</div>
          <h2 className="nt-h2">The Need Technosoft<br /><span className="grad-text">Difference</span></h2>
        </div>
        <p style={{ fontSize: 15, color: "var(--muted)", maxWidth: 380, lineHeight: 1.8 }}>
          We don't just write code — we build lasting digital solutions and the partnerships that make them succeed.
        </p>
      </div>

      <div className="grid-3 fade-in">
        {WHY_US.map((item) => (
          <div key={item.num} className="nt-card" style={{ borderRadius: 4, padding: "36px 30px", display: "flex", flexDirection: "column", gap: 16, position: "relative", overflow: "hidden" }}>
            <div style={{ fontSize: 11, fontWeight: 800, letterSpacing: ".2em", color: "var(--cyan)", opacity: 0.4 }}>{item.num}</div>
            <div style={{ fontSize: 16, fontWeight: 700, letterSpacing: "-.01em", lineHeight: 1.3 }}>{item.title}</div>
            <div style={{ fontSize: 13, color: "var(--muted)", lineHeight: 1.8, flex: 1 }}>{item.desc}</div>
            <div style={{ position: "absolute", top: 0, left: 0, width: 2, height: "100%", background: "linear-gradient(180deg, var(--cyan), transparent)", opacity: 0.3 }} />
          </div>
        ))}
      </div>
    </div>
  </section>
);
