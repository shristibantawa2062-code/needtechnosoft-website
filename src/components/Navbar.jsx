import { useState, useEffect } from "react";
import { Logo } from "./Logo";

const links = ["Home", "Services", "About", "Why Us", "Contact"];

export const Navbar = ({ active, setActive }) => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const navStyle = {
    position: "fixed",
    top: 0,
    left: 0,
    right: 0,
    zIndex: 200,
    height: 68,
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    padding: "0 48px",
    background: scrolled ? "rgba(6,13,26,0.92)" : "transparent",
    backdropFilter: scrolled ? "blur(18px)" : "none",
    borderBottom: scrolled ? "1px solid rgba(255,255,255,0.06)" : "none",
    transition: "all .4s ease",
  };

  return (
    <nav style={navStyle}>
      <div
        style={{ display: "flex", alignItems: "center", gap: 10, cursor: "pointer" }}
        onClick={() => {
          setActive("Home");
          document.getElementById("home").scrollIntoView({ behavior: "smooth" });
        }}
      >
        <Logo size={44} />
      </div>

      <ul style={{ display: "flex", gap: 36, listStyle: "none" }} className="hide-mobile-ul">
        {links.map((link) => (
          <li key={link}>
            <a
              href={`#${link === "Why Us" ? "portfolio" : link.toLowerCase()}`}
              onClick={() => setActive(link)}
              style={{
                color: active === link ? "var(--cyan)" : "var(--muted)",
                textDecoration: "none",
                fontSize: 13,
                fontWeight: 500,
                letterSpacing: ".04em",
                transition: "color .2s",
                borderBottom: active === link ? "1px solid var(--cyan)" : "1px solid transparent",
                paddingBottom: 2,
              }}
            >
              {link}
            </a>
          </li>
        ))}
      </ul>

      <button
        className="btn-primary"
        style={{ fontSize: 12, padding: "10px 22px" }}
        onClick={() => document.getElementById("contact").scrollIntoView({ behavior: "smooth" })}
      >
        Get a Quote
      </button>
    </nav>
  );
};
