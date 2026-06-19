import { useState, useEffect } from "react";
import { Logo } from "./Logo";
import { useIsMobile } from "../hooks/useIsMobile";

export const Navbar = ({ active, setActive }) => {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const isMobile = useIsMobile();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!isMobile) setMenuOpen(false);
  }, [isMobile]);

  const links = ["Home", "Services", "About", "Why Us", "Contact"];

  const goTo = (l) => {
    setActive(l);
    setMenuOpen(false);
    const id = l === "Why Us" ? "portfolio" : l.toLowerCase();
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  const navStyle = {
    position: "fixed", top: 0, left: 0, right: 0, zIndex: 200,
    height: 68,
    display: "flex", alignItems: "center", justifyContent: "space-between",
    padding: isMobile ? "0 20px" : "0 48px",
    background: scrolled || menuOpen ? "rgba(6,13,26,0.96)" : "transparent",
    backdropFilter: scrolled || menuOpen ? "blur(18px)" : "none",
    borderBottom: scrolled || menuOpen ? "1px solid rgba(255,255,255,0.06)" : "none",
    transition: "all .3s ease",
  };

  return (
    <nav style={navStyle}>
      <div style={{ display: "flex", alignItems: "center", gap: 10, cursor: "pointer" }}
           onClick={() => goTo("Home")}>
        <Logo size={isMobile ? 36 : 44} />
      </div>

      {!isMobile ? (
        <>
          <ul style={{ display: "flex", gap: 36, listStyle: "none" }}>
            {links.map((l) => (
              <li key={l}>
                <a
                  href={`#${l === "Why Us" ? "portfolio" : l.toLowerCase()}`}
                  onClick={(e) => { e.preventDefault(); goTo(l); }}
                  style={{
                    color: active === l ? "var(--cyan)" : "var(--muted)",
                    textDecoration: "none", fontSize: 13, fontWeight: 500,
                    letterSpacing: ".04em", transition: "color .2s",
                    borderBottom: active === l ? "1px solid var(--cyan)" : "1px solid transparent",
                    paddingBottom: 2,
                  }}
                >
                  {l}
                </a>
              </li>
            ))}
          </ul>

          <button className="btn-primary" style={{ fontSize: 12, padding: "10px 22px" }}
                  onClick={() => goTo("Contact")}>
            Get a Quote
          </button>
        </>
      ) : (
        <button
          onClick={() => setMenuOpen((o) => !o)}
          aria-label="Toggle menu"
          style={{
            display: "flex", flexDirection: "column", justifyContent: "center", gap: 5,
            width: 32, height: 32, background: "transparent", border: "none", cursor: "pointer",
          }}
        >
          <span style={{
            display: "block", height: 2, width: 22, background: "var(--text)", borderRadius: 2,
            transition: "transform .25s ease",
            transform: menuOpen ? "translateY(7px) rotate(45deg)" : "none",
          }} />
          <span style={{
            display: "block", height: 2, width: 22, background: "var(--text)", borderRadius: 2,
            opacity: menuOpen ? 0 : 1, transition: "opacity .2s ease",
          }} />
          <span style={{
            display: "block", height: 2, width: 22, background: "var(--text)", borderRadius: 2,
            transition: "transform .25s ease",
            transform: menuOpen ? "translateY(-7px) rotate(-45deg)" : "none",
          }} />
        </button>
      )}

      {isMobile && menuOpen && (
        <div style={{
          position: "absolute", top: 68, left: 0, right: 0,
          background: "rgba(6,13,26,0.98)", backdropFilter: "blur(18px)",
          borderBottom: "1px solid rgba(255,255,255,0.06)",
          display: "flex", flexDirection: "column", padding: "12px 20px 24px",
        }}>
          {links.map((l) => (
            <a
              key={l}
              href={`#${l === "Why Us" ? "portfolio" : l.toLowerCase()}`}
              onClick={(e) => { e.preventDefault(); goTo(l); }}
              style={{
                color: active === l ? "var(--cyan)" : "var(--text)",
                textDecoration: "none", fontSize: 15, fontWeight: 600,
                padding: "14px 4px", borderBottom: "1px solid var(--border)",
              }}
            >
              {l}
            </a>
          ))}
          <button
            className="btn-primary"
            style={{ marginTop: 18, fontSize: 12, padding: "13px 22px", width: "100%" }}
            onClick={() => goTo("Contact")}
          >
            Get a Quote
          </button>
        </div>
      )}
    </nav>
  );
};
