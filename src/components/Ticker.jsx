export const Ticker = () => {
  const items = ["Web Development", "Mobile Applications", "Enterprise Software", "UI / UX Design", "Database Solutions", "Cloud Integration", "IT Consulting", "System Architecture"];
  const doubled = [...items, ...items];
  return (
    <div style={{
      background: "rgba(7,16,31,0.9)", borderTop: "1px solid var(--border)", borderBottom: "1px solid var(--border)",
      padding: "14px 0", overflow: "hidden", position: "relative",
      WebkitMaskImage: "linear-gradient(to right, transparent 0, #000 40px, #000 calc(100% - 40px), transparent 100%)",
      maskImage: "linear-gradient(to right, transparent 0, #000 40px, #000 calc(100% - 40px), transparent 100%)",
    }}>
      <div className="marquee-track">
        {doubled.map((t, i) => (
          <span key={i} style={{ display: "inline-flex", alignItems: "center", gap: 18, fontSize: 11, fontWeight: 600, letterSpacing: ".16em", textTransform: "uppercase", color: "var(--dim)" }}>
            {t}
            <span style={{ width: 4, height: 4, borderRadius: "50%", background: "var(--cyan)", opacity: .6, display: "inline-block" }} />
          </span>
        ))}
      </div>
    </div>
  );
};
