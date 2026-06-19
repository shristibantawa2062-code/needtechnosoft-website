export const Ticker = () => {
  const items = [
    "Web Development",
    "Mobile Applications",
    "Enterprise Software",
    "UI / UX Design",
    "Database Solutions",
    "Cloud Integration",
    "IT Consulting",
    "System Architecture",
  ];
  const doubled = [...items, ...items];

  return (
    <div style={{ background: "rgba(7,16,31,0.9)", borderTop: "1px solid var(--border)", borderBottom: "1px solid var(--border)", padding: "14px 0", overflow: "hidden" }}>
      <div className="marquee-track">
        {doubled.map((item, index) => (
          <span key={index} style={{ display: "inline-flex", alignItems: "center", gap: 18, fontSize: 11, fontWeight: 600, letterSpacing: ".16em", textTransform: "uppercase", color: "var(--dim)" }}>
            {item}
            <span style={{ width: 4, height: 4, borderRadius: "50%", background: "var(--cyan)", opacity: 0.6, display: "inline-block" }} />
          </span>
        ))}
      </div>
    </div>
  );
};
