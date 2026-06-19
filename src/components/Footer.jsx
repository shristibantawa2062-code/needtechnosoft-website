export const Footer = () => (
  <footer style={{ background: "var(--dark2)", borderTop: "1px solid var(--border)", padding: "52px 48px 32px" }}>
    <div style={{ maxWidth: 1100, margin: "0 auto" }}>
      <div style={{ display: "grid", gridTemplateColumns: "2fr 1fr 1fr 1fr", gap: 48, marginBottom: 48 }}>
        <div>
          <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 14 }}>
            <span style={{ width: 44, height: 44, display: "block" }} />
          </div>
          <p style={{ fontSize: 13, color: "var(--muted)", lineHeight: 1.8, maxWidth: 240 }}>
            Engineering digital excellence from Biratnagar, Nepal — for businesses that demand more than just software.
          </p>
        </div>

        {[
          { heading: "Services", links: ["Web Development", "Mobile Apps", "Enterprise Software", "IT Consulting"] },
          { heading: "Company", links: ["About Us", "Our Team", "Careers", "Contact"] },
          { heading: "Contact", links: ["+977 9852078275", "needtechnosoft@gmail.com / info@needtechnosoft.com.np", "Pipal Chowk, Biratnagar", "Sun–Fri · 9 AM to 5 PM"] },
        ].map((col) => (
          <div key={col.heading}>
            <div style={{ fontSize: 10, fontWeight: 700, letterSpacing: ".16em", textTransform: "uppercase", color: "var(--dim)", marginBottom: 16 }}>{col.heading}</div>
            {col.links.map((link) => (
              <div key={link} style={{ fontSize: 13, color: "var(--muted)", marginBottom: 10, cursor: "pointer", transition: "color .2s" }}>
                {link}
              </div>
            ))}
          </div>
        ))}
      </div>

      <div style={{ borderTop: "1px solid var(--border)", paddingTop: 24, display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 12 }}>
        <div style={{ fontSize: 12, color: "var(--dim)" }}>
          © 2025 <span style={{ color: "var(--cyan)" }}>Need Technosoft Pvt Ltd</span>. All rights reserved.
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 8, fontSize: 12, color: "var(--muted)" }}>
          <span style={{ color: "#FFB800", letterSpacing: -1, fontSize: 14 }}>★★★★★</span>
          <span>5.0 · 34 Google reviews</span>
        </div>
      </div>
    </div>
  </footer>
);
