import { useIsMobile } from "../hooks/useIsMobile";
import { Logo } from "./Logo";

export const Footer = () => {
  const isMobile = useIsMobile(600);
  return (
    <footer style={{ background: "var(--dark2)", borderTop: "1px solid var(--border)", padding: isMobile ? "48px 24px 32px" : "52px 48px 32px" }}>
      <div style={{ maxWidth: 1100, margin: "0 auto" }}>
        <div className="footer-grid">
          <div>
            <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 14, justifyContent: isMobile ? "center" : "flex-start" }}>
              <Logo size={44} />
            </div>
            <p style={{ fontSize: 13, color: "var(--muted)", lineHeight: 1.8, maxWidth: 280 }}>
              Engineering digital excellence from Biratnagar, Nepal — for businesses that demand more than just software.
            </p>
          </div>

          {[
            { heading: "Services", links: ["Web Development", "Mobile Apps", "Enterprise Software", "IT Consulting"] },
            { heading: "Company", links: ["About Us", "Our Team", "Careers", "Contact"] },
            { heading: "Contact", links: ["+977 9852078275", "needtechnosoft@gmail.com", "info@needtechnosoft.com.np", "Pipal Chowk, Biratnagar", "Sun–Fri · 9 AM to 5 PM"] },
          ].map((col, ci) => (
            <div key={col.heading} className="footer-col" style={{ borderTop: isMobile ? "1px solid var(--border)" : "none", paddingTop: isMobile ? 24 : 0 }}>
              <div style={{ fontSize: 10, fontWeight: 700, letterSpacing: ".16em", textTransform: "uppercase", color: "var(--dim)", marginBottom: 16 }}>{col.heading}</div>
              {col.links.map((l) => (
                <div key={l} style={{ fontSize: 13, color: "var(--muted)", marginBottom: 10, cursor: "pointer", transition: "color .2s", wordBreak: "break-word" }}
                     onMouseEnter={(e) => (e.target.style.color = "var(--cyan)")}
                     onMouseLeave={(e) => (e.target.style.color = "var(--muted)")}>{l}</div>
              ))}
            </div>
          ))}
        </div>

        <div style={{
          borderTop: "1px solid var(--border)", paddingTop: 24,
          display: "flex", justifyContent: isMobile ? "center" : "space-between", alignItems: "center",
          flexDirection: isMobile ? "column" : "row", flexWrap: "wrap", gap: 14, textAlign: isMobile ? "center" : "left",
        }}>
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
};
