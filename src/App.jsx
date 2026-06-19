import { useState } from "react";
import { useFadeIn } from "./hooks/useFadeIn";
import { useMetadata } from "./hooks/useMetadata";
import { Navbar } from "./components/Navbar";
import { Home } from "./components/Home";
import { Ticker } from "./components/Ticker";
import { Services } from "./components/Services";
import { About } from "./components/About";
import { Portfolio } from "./components/Portfolio";
import { Contact } from "./components/Contact";
import { Footer } from "./components/Footer";

const GlobalStyles = () => (
  <style>{`
    @import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800&display=swap');

    *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

    :root {
      --dark:     #060D1A;
      --dark2:    #07101F;
      --dark3:    #0A1628;
      --surface:  #0D1E35;
      --cyan:     #00C8FF;
      --cyan2:    #0090D4;
      --blue:     #0050A0;
      --glow:     rgba(0,150,255,0.18);
      --glow2:    rgba(0,200,255,0.10);
      --text:     #E8F0FF;
      --muted:    #7A90B0;
      --dim:      #3A4A60;
      --border:   rgba(255,255,255,0.07);
      --border2:  rgba(0,200,255,0.18);
    }

    html { scroll-behavior: smooth; }

    html, body {
      max-width: 100%;
      overflow-x: hidden;
    }

    body {
      font-family: 'Inter', sans-serif;
      background: var(--dark);
      color: var(--text);
    }

    img, svg { max-width: 100%; }

    ::-webkit-scrollbar { width: 4px; }
    ::-webkit-scrollbar-track { background: var(--dark); }
    ::-webkit-scrollbar-thumb { background: var(--cyan2); border-radius: 2px; }

    .nt-section {
      position: relative;
      overflow: hidden;
      padding: 110px 48px;
    }

    .glow-bg {
      position: absolute;
      border-radius: 50%;
      pointer-events: none;
      filter: blur(80px);
      max-width: 100vw;
    }

    @keyframes marquee {
      from { transform: translateX(0); }
      to   { transform: translateX(-50%); }
    }
    .marquee-track {
      display: flex;
      gap: 56px;
      animation: marquee 28s linear infinite;
      width: max-content;
      white-space: nowrap;
    }

    @keyframes pulse {
      0%,100% { opacity:1; transform:scale(1); }
      50%      { opacity:.4; transform:scale(.7); }
    }

    .fade-in {
      opacity: 0;
      transform: translateY(28px);
      transition: opacity .7s ease, transform .7s ease;
    }
    .fade-in.visible {
      opacity: 1;
      transform: translateY(0);
    }

    .nt-card {
      background: rgba(13,30,53,0.6);
      border: 1px solid var(--border);
      backdrop-filter: blur(12px);
      transition: border-color .3s, transform .3s, background .3s;
      cursor: default;
    }
    .nt-card:hover {
      border-color: var(--border2);
      background: rgba(13,30,53,0.9);
      transform: translateY(-3px);
    }

    .btn-primary {
      background: linear-gradient(135deg, var(--cyan) 0%, var(--cyan2) 100%);
      color: var(--dark);
      border: none;
      font-family: 'Inter', sans-serif;
      font-weight: 700;
      font-size: 13px;
      letter-spacing: .08em;
      text-transform: uppercase;
      padding: 14px 32px;
      cursor: pointer;
      border-radius: 2px;
      transition: opacity .2s, transform .2s;
    }
    .btn-primary:hover { opacity: .88; transform: translateY(-1px); }

    .btn-ghost {
      background: transparent;
      color: var(--text);
      border: 1px solid var(--border2);
      font-family: 'Inter', sans-serif;
      font-weight: 500;
      font-size: 13px;
      letter-spacing: .08em;
      text-transform: uppercase;
      padding: 13px 32px;
      cursor: pointer;
      border-radius: 2px;
      transition: border-color .2s, color .2s, background .2s;
    }
    .btn-ghost:hover { border-color: var(--cyan); color: var(--cyan); background: rgba(0,200,255,.04); }

    .nt-input {
      width: 100%;
      background: rgba(10,22,40,.8);
      border: 1px solid var(--border);
      color: var(--text);
      font-family: 'Inter', sans-serif;
      font-size: 14px;
      padding: 13px 16px;
      border-radius: 2px;
      outline: none;
      transition: border-color .2s;
    }
    .nt-input:focus { border-color: var(--cyan2); }
    .nt-input::placeholder { color: var(--dim); }

    .nt-label {
      display: block;
      font-size: 11px;
      font-weight: 600;
      letter-spacing: .15em;
      text-transform: uppercase;
      color: var(--muted);
      margin-bottom: 8px;
    }

    .section-tag {
      display: inline-flex;
      align-items: center;
      gap: 8px;
      font-size: 11px;
      font-weight: 600;
      letter-spacing: .18em;
      text-transform: uppercase;
      color: var(--cyan);
      margin-bottom: 18px;
    }
    .section-tag::before {
      content: '';
      width: 20px;
      height: 1px;
      background: var(--cyan);
    }

    .nt-h1 {
      font-size: clamp(34px, 8vw, 72px);
      font-weight: 800;
      line-height: 1.08;
      letter-spacing: -.03em;
      color: var(--text);
    }
    .nt-h2 {
      font-size: clamp(28px, 6vw, 48px);
      font-weight: 800;
      line-height: 1.15;
      letter-spacing: -.02em;
      color: var(--text);
    }
    .grad-text {
      background: linear-gradient(135deg, #FFFFFF 0%, var(--cyan) 60%, var(--cyan2) 100%);
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
      background-clip: text;
    }

    .nt-divider { height: 1px; background: var(--border); }

    .grid-2 { display: grid; grid-template-columns: 1fr 1fr; gap: 32px; }
    .grid-3 { display: grid; grid-template-columns: repeat(3,1fr); gap: 24px; }
    .grid-4 { display: grid; grid-template-columns: repeat(4,1fr); gap: 20px; }

    .hero-stats-row {
      display: flex;
      justify-content: center;
      margin-top: 72px;
      border-top: 1px solid var(--border);
      padding-top: 48px;
      flex-wrap: wrap;
    }
    .hero-stats-row > div {
      flex: 1 1 50%;
      text-align: center;
      padding: 16px 16px;
      min-width: 130px;
    }
    .hero-stats-row > div.bordered {
      border-right: 1px solid var(--border);
    }

    .footer-grid {
      display: grid;
      grid-template-columns: 2fr 1fr 1fr 1fr;
      gap: 48px;
      margin-bottom: 48px;
    }

    .contact-info-row {
      display: flex;
      gap: 18px;
      align-items: flex-start;
      margin-bottom: 24px;
      text-align: left;
    }

    @media (max-width: 900px) {
      .nt-section { padding: 80px 24px; }
      .grid-2 { grid-template-columns: 1fr; gap: 40px; }
      .grid-3 { grid-template-columns: 1fr 1fr; }
      .grid-4 { grid-template-columns: 1fr 1fr; }
      .hide-mobile { display: none !important; }
      .footer-grid { grid-template-columns: 1fr 1fr; gap: 32px; }
      .hero-stats-row > div.bordered { border-right: none; }
      .hero-stats-row > div {
        border-bottom: 1px solid var(--border);
      }
      .hero-stats-row > div:nth-last-child(-n+2) { border-bottom: none; }
    }
    @media (max-width: 600px) {
      .nt-section { padding: 56px 20px; }
      .grid-3, .grid-4 { grid-template-columns: 1fr; }
      .footer-grid { grid-template-columns: 1fr; gap: 28px; text-align: center; }
      .footer-grid > div { display: flex; flex-direction: column; align-items: center; }
      .hero-stats-row { flex-direction: column; margin-top: 36px; padding-top: 28px; }
      .hero-stats-row > div { flex: 1 1 100%; border-bottom: 1px solid var(--border); padding: 14px 0; }
      .hero-stats-row > div:last-child { border-bottom: none; }
      .contact-info-row { gap: 14px; }

      .nt-card {
        text-align: center;
        display: flex;
        flex-direction: column;
        align-items: center;
      }
      .nt-card .card-icon-box {
        margin-left: auto;
        margin-right: auto;
      }
      .nt-card .card-number {
        position: static !important;
        margin-top: 10px;
        align-self: center;
      }
      .section-header-mobile {
        text-align: center;
      }
      .section-header-mobile .section-tag {
        justify-content: center;
      }
      .section-header-mobile p {
        margin-left: auto;
        margin-right: auto;
      }
    }
  `}</style>
);

export default function App() {
  const [active, setActive] = useState("Home");
  useFadeIn();
  useMetadata({
    title: "Need Technosoft | Software Company in Biratnagar, Nepal",
    description: "Need Technosoft Pvt Ltd is a premier software company based in Biratnagar, Nepal. We specialize in custom software development, mobile apps, web applications, and digital solutions with a 5-star Google review rating.",
    keywords: "Need Technosoft, software company Nepal, IT company Biratnagar, web development Biratnagar, mobile app development Nepal, Nepal software development, custom software Biratnagar",
    ogImage: "/og-image.png",
    ogUrl: "https://needtechnosoft.com.np"
  });

  return (
    <>
      <GlobalStyles />
      <Navbar active={active} setActive={setActive} />
      <main>
        <Home />
        <Ticker />
        <Services />
        <About />
        <Portfolio />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
