/**
 * CORNERSTONE ENERGY LIMITED
 * ─────────────────────────────────────────────────────────
 * LOGO SETUP (do this once):
 *   1. Place your logo file at:  src/assets/logo.png
 *   2. The import below handles it automatically.
 *
 * LOCAL DEV:   npm run dev   → http://localhost:5173
 * PRODUCTION:  npm run build → deploy the /dist folder to Vercel
 * ─────────────────────────────────────────────────────────
 */

import { useState, useEffect, useRef, useCallback } from "react";
import logoImg from "./assets/logo.png"; // ← put your logo.png in src/assets/

/* ─────────────────────────────────────────────────────────
   HERO SLIDESHOW DATA
   Full-screen images that auto-advance, one at a time
   ───────────────────────────────────────────────────────── */
const SLIDES = [
  {
    url: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=1400&q=85",
    label: "Upstream",
    title: "Offshore Drilling & Well Services",
    desc: "Providing technical support and engineering solutions across deepwater and onshore exploration blocks in the Niger Delta.",
  },
  {
    url: "https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=1400&q=85",
    label: "Construction",
    title: "Construction & Fabrication",
    desc: "End-to-end EPC services — structural fabrication, module assembly and mechanical installation for oil & gas facilities.",
  },
  {
    url: "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?w=1400&q=85",
    label: "Midstream",
    title: "Pipeline Systems & Integrity",
    desc: "Pipeline inspection, corrosion management and pigging operations to DNV and ASME B31.4/B31.8 standards.",
  },
  {
    url: "https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?w=1400&q=85",
    label: "Downstream",
    title: "Refinery & Processing Maintenance",
    desc: "Comprehensive maintenance engineering and surface protection for refinery assets, ensuring maximum uptime.",
  },
  {
    url: "https://images.unsplash.com/photo-1581244277943-fe4a9c777189?w=1400&q=85",
    label: "NDT",
    title: "Non-Destructive Testing",
    desc: "Ultrasonic, radiographic and magnetic particle inspection for weld and structural integrity assurance.",
  },
  {
    url: "https://images.unsplash.com/photo-1565193566173-7a0ee3dbe261?w=1400&q=85",
    label: "Surface Protection",
    title: "Coating & Surface Treatment",
    desc: "NACE-compliant blast cleaning, high-build epoxy and passive fire protection for onshore and offshore assets.",
  },
];

/* ─────────────────────────────────────────────────────────
   SERVICES
   ───────────────────────────────────────────────────────── */
const SERVICES = [
  {
    img: "https://images.unsplash.com/photo-1513828583688-c52646db42da?w=600&q=80",
    tag: "TVS",
    title: "Total Valve Solutions",
    desc: "Actuation, modification and repair of gate, ball, globe and check valves to API 6A and API 598 across all pressure classes.",
    specs: ["Valve Actuation", "Direct Gas Systems", "Electro-Hydraulic", "HIPPS — SIL 2/3"],
  },
  {
    img: "https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=600&q=80",
    tag: "EPC",
    title: "Construction & Fabrication",
    desc: "End-to-end engineering, procurement and construction for oil & gas facilities, process plants and pipeline infrastructure.",
    specs: ["Structural Fabrication", "Module Assembly", "Pipeline Construction", "Mechanical Installation"],
  },
  {
    img: "https://images.unsplash.com/photo-1581244277943-fe4a9c777189?w=600&q=80",
    tag: "NDT",
    title: "Non-Destructive Testing",
    desc: "Comprehensive inspection using UT, MPI, DPT, RT and ECT techniques for asset integrity assurance per ASNT standards.",
    specs: ["Ultrasonic Testing (UT)", "Radiographic Testing (RT)", "MPI & DPT", "Eddy Current Testing"],
  },
  {
    img: "https://images.unsplash.com/photo-1565193566173-7a0ee3dbe261?w=600&q=80",
    tag: "SP",
    title: "Surface Protection",
    desc: "NACE-qualified surface treatment ensuring long-term corrosion protection for onshore and offshore assets.",
    specs: ["Blast Cleaning Sa 2.5/3", "High-Build Epoxy", "Passive Fire Protection", "Thermal Spray Metal"],
  },
  {
    img: "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?w=600&q=80",
    tag: "PIPE",
    title: "Pipeline Integrity",
    desc: "Inspection, corrosion management, pigging operations and integrity assessment to DNV and ASME B31.4/B31.8.",
    specs: ["Inline Inspection", "Corrosion Management", "Pigging Operations", "Integrity Assessment"],
  },
  {
    img: "https://images.unsplash.com/photo-1572177812156-58036aae439c?w=600&q=80",
    tag: "M&E",
    title: "Maintenance Engineering",
    desc: "Planned preventive maintenance, CBM, TAR support and rotating equipment servicing for continuous asset uptime.",
    specs: ["PPM & CBM", "TAR / Shutdown Support", "Rotating Equipment", "Instrument Calibration"],
  },
];

const CLIENTS = [
  { name: "NNPC",       full: "Nigerian National Petroleum Corporation",  sector: "NOC" },
  { name: "Shell",      full: "Shell Petroleum Dev. Company",             sector: "IOC" },
  { name: "Chevron",    full: "Chevron Nigeria Limited",                  sector: "IOC" },
  { name: "ExxonMobil", full: "ExxonMobil Producing Nigeria",             sector: "IOC" },
  { name: "Agip",       full: "Nigerian Agip Oil Company",                sector: "IOC" },
  { name: "NIMASA",     full: "Nigerian Maritime Admin. & Safety Agency", sector: "GOV" },
];

const OFFICES = [
  { city: "Lagos",         addr: "Lekki Phase 1, Lagos State",     tel: "+234 (0) 1 XXX XXXX"  },
  { city: "Port Harcourt", addr: "Peter Odili Road, Rivers State", tel: "+234 (0) 84 XXX XXXX" },
  { city: "Abuja",         addr: "Life Camp, FCT, Abuja",          tel: "+234 (0) 9 XXX XXXX"  },
];

const NAV = [
  { label: "Services",   id: "services"   },
  { label: "TVS Suite",  id: "tvs"        },
  { label: "Inspection", id: "inspection" },
  { label: "Clients",    id: "clients"    },
  { label: "Contact",    id: "contact"    },
];

/* ─────────────────────────────────────────────────────────
   SCROLL-REVEAL  (simplified — no opacity:0 flash issue)
   ───────────────────────────────────────────────────────── */
function FadeIn({ children, delay = 0, style = {}, className = "" }) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    // If element is already in viewport on mount, show immediately
    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight) { setVisible(true); return; }

    const obs = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) { setVisible(true); obs.disconnect(); } },
      { threshold: 0.08 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={className}
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? "translateY(0)" : "translateY(24px)",
        transition: `opacity 0.65s ease ${delay}s, transform 0.65s ease ${delay}s`,
        ...style,
      }}
    >
      {children}
    </div>
  );
}

/* ─────────────────────────────────────────────────────────
   GLOBAL CSS
   ───────────────────────────────────────────────────────── */
const GLOBAL_CSS = `
  @import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&family=Playfair+Display:ital,wght@0,600;0,700;1,500;1,600&family=DM+Mono:wght@400;500&display=swap');

  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
  html { scroll-behavior: smooth; }
  body { overflow-x: hidden; font-family: 'Inter', sans-serif; -webkit-font-smoothing: antialiased; background: #F5F6F8; }

  ::-webkit-scrollbar { width: 4px; }
  ::-webkit-scrollbar-track { background: #04091a; }
  ::-webkit-scrollbar-thumb { background: #E8192C; border-radius: 2px; }

  /* ── Slideshow keyframes ── */
  @keyframes slideFadeIn {
    from { opacity: 0; transform: scale(1.03); }
    to   { opacity: 1; transform: scale(1); }
  }
  @keyframes progressBar {
    from { width: 0%; }
    to   { width: 100%; }
  }

  /* ── Utility ── */
  .eyebrow {
    font-family: 'DM Mono', monospace; font-size: 11px; font-weight: 500;
    letter-spacing: 0.22em; text-transform: uppercase; color: #E8192C;
    margin-bottom: 10px; display: block;
  }
  .section-title {
    font-family: 'Playfair Display', serif;
    font-size: clamp(1.9rem, 3.8vw, 3rem); font-weight: 700;
    line-height: 1.14; color: #0d1b3e;
  }
  .section-title em { font-style: italic; color: #1B3A6B; }
  .bar { width: 44px; height: 3px; background: #E8192C; margin: 16px 0 22px; }
  .lead { font-size: 15px; line-height: 1.85; color: #50506a; }

  /* ── Buttons ── */
  .btn {
    display: inline-block; cursor: pointer;
    font-family: 'Inter', sans-serif; font-weight: 600;
    font-size: 13px; letter-spacing: 0.07em; text-transform: uppercase;
    border: none; transition: background 0.18s, transform 0.15s, border-color 0.18s;
    padding: 13px 28px; line-height: 1;
  }
  .btn:hover { transform: translateY(-1px); }
  .btn-red   { background: #E8192C; color: #fff; }
  .btn-red:hover   { background: #c0101f; }
  .btn-navy  { background: #1B3A6B; color: #fff; }
  .btn-navy:hover  { background: #102444; }
  .btn-ghost { background: transparent; color: #fff; border: 1.5px solid rgba(255,255,255,0.5); }
  .btn-ghost:hover { border-color: #fff; background: rgba(255,255,255,0.1); }
  .btn-outline-dark { background: transparent; color: #1B3A6B; border: 1.5px solid #1B3A6B; }
  .btn-outline-dark:hover { background: #1B3A6B; color: #fff; }

  /* ── Navbar ── */
  .nav-btn {
    font-family: 'Inter', sans-serif; font-size: 13px; font-weight: 500;
    letter-spacing: 0.04em; color: rgba(255,255,255,0.82); cursor: pointer;
    padding: 4px 0; border: none; border-bottom: 2px solid transparent;
    background: none; transition: color 0.2s, border-color 0.2s;
  }
  .nav-btn:hover { color: #fff; border-bottom-color: #E8192C; }

  /* ── Hamburger ── */
  .hbg {
    display: none; flex-direction: column; gap: 5px;
    cursor: pointer; background: none; border: none; padding: 5px;
  }
  .hbg span {
    display: block; width: 22px; height: 2px;
    background: #fff; border-radius: 2px; transition: transform 0.26s, opacity 0.2s;
  }
  .hbg.open span:nth-child(1) { transform: translateY(7px) rotate(45deg); }
  .hbg.open span:nth-child(2) { opacity: 0; }
  .hbg.open span:nth-child(3) { transform: translateY(-7px) rotate(-45deg); }

  /* ── Mobile Menu ── */
  .mob-menu {
    position: fixed; inset: 0; background: #040d20; z-index: 300;
    display: flex; flex-direction: column; padding: 88px 32px 48px;
    transform: translateX(100%); transition: transform 0.3s cubic-bezier(0.4,0,0.2,1);
    overflow-y: auto;
  }
  .mob-menu.open { transform: translateX(0); }
  .mob-link {
    font-family: 'Playfair Display', serif; font-size: 26px; font-weight: 700;
    color: rgba(255,255,255,0.85); padding: 18px 0;
    border-bottom: 1px solid rgba(255,255,255,0.08);
    cursor: pointer; transition: color 0.18s; background: none; border-left: none; border-right: none; border-top: none; width: 100%; text-align: left;
  }
  .mob-link:hover { color: #E8192C; }

  /* ── Stat band ── */
  .stat-band { display: grid; grid-template-columns: repeat(4,1fr); background: #1B3A6B; }
  .stat-cell { padding: 36px 20px; text-align: center; border-right: 1px solid rgba(255,255,255,0.12); }
  .stat-cell:last-child { border-right: none; }
  .stat-num  { font-family: 'Playfair Display', serif; font-size: clamp(2rem,4vw,3rem); font-weight: 700; color: #fff; line-height: 1; }
  .stat-lbl  { font-family: 'DM Mono', monospace; font-size: 10px; letter-spacing: 0.14em; text-transform: uppercase; color: rgba(255,255,255,0.6); margin-top: 7px; }

  /* ── Layout ── */
  .page-section { padding: 88px 6vw; }
  .inner { max-width: 1200px; margin: 0 auto; }

  /* ── Grids ── */
  .g2 { display: grid; grid-template-columns: 1fr 1fr; gap: 60px; align-items: center; }
  .g3 { display: grid; grid-template-columns: repeat(3,1fr); gap: 22px; }
  .g2c { display: grid; grid-template-columns: repeat(2,1fr); gap: 12px; }
  .gclient { display: grid; grid-template-columns: repeat(3,1fr); gap: 12px; }
  .gfoot { display: grid; grid-template-columns: 1.8fr 1fr 1fr 1fr; gap: 48px; }
  .tvs-wrap { display: grid; grid-template-columns: 1fr 1fr; }

  /* ── Cards ── */
  .svc-card {
    background: #fff; border: 1px solid #e2e5eb; overflow: hidden;
    display: flex; flex-direction: column;
    transition: transform 0.25s, box-shadow 0.25s;
  }
  .svc-card:hover { transform: translateY(-5px); box-shadow: 0 14px 44px rgba(27,58,107,0.12); }
  .svc-card-img { width: 100%; height: 210px; object-fit: cover; display: block; transition: transform 0.4s; }
  .svc-card:hover .svc-card-img { transform: scale(1.04); }

  .spec-pill {
    display: inline-block; background: #EEF2F9; border-left: 3px solid #1B3A6B;
    color: #1B3A6B; font-family: 'DM Mono', monospace; font-size: 10.5px;
    padding: 5px 9px; margin: 3px 3px 3px 0; font-weight: 500;
  }

  .client-box {
    background: #fff; border: 1px solid #e2e5eb; padding: 28px 14px;
    display: flex; flex-direction: column; align-items: center; justify-content: center;
    gap: 7px; min-height: 110px; text-align: center; transition: all 0.22s;
  }
  .client-box:hover { border-color: #1B3A6B; box-shadow: 0 6px 24px rgba(27,58,107,0.1); transform: translateY(-2px); }

  .insp-card { background: #F5F6F8; border: 1px solid #e2e5eb; overflow: hidden; }
  .insp-card > img { width: 100%; height: 190px; object-fit: cover; display: block; }

  /* ── Footer ── */
  .ftr-h { font-family: 'DM Mono', monospace; font-size: 11px; letter-spacing: 0.18em; text-transform: uppercase; color: #E8192C; margin-bottom: 14px; }
  .ftr-p { font-size: 13px; color: rgba(255,255,255,0.5); line-height: 1.9; }
  .ftr-a { font-size: 13px; color: rgba(255,255,255,0.5); text-decoration: none; display: block; line-height: 1.9; transition: color 0.18s; }
  .ftr-a:hover { color: rgba(255,255,255,0.88); }

  /* ═══════════════════════════════════════════════════════
     RESPONSIVE  ──  Tablet ≤1024px
     ═══════════════════════════════════════════════════════ */
  @media (max-width: 1024px) {
    .g2     { grid-template-columns: 1fr; gap: 40px; }
    .g3     { grid-template-columns: repeat(2,1fr); }
    .tvs-wrap { grid-template-columns: 1fr; }
    .gfoot  { grid-template-columns: 1fr 1fr; gap: 32px; }
    .hero-right { display: none !important; }
  }

  /* ═══════════════════════════════════════════════════════
     RESPONSIVE  ──  Mobile ≤768px
     ═══════════════════════════════════════════════════════ */
  @media (max-width: 768px) {
    .page-section { padding: 56px 5vw; }
    .hbg { display: flex !important; }
    .desk-nav { display: none !important; }
    .stat-band { grid-template-columns: repeat(2,1fr); }
    .stat-cell:nth-child(2) { border-right: none; }
    .stat-cell:nth-child(3) { border-right: 1px solid rgba(255,255,255,0.12); }
    .g3 { grid-template-columns: 1fr; }
    .gclient { grid-template-columns: repeat(2,1fr); }
    .g2c { grid-template-columns: 1fr 1fr; }
    .gfoot { grid-template-columns: 1fr; gap: 28px; }
    .btn { padding: 12px 22px; font-size: 12px; }
    .hero-copy { padding: 40px 5vw 32px !important; }
    .slide-caption { padding: 20px 5vw 24px !important; }
    .slide-title { font-size: 1.3rem !important; }
    .hero-right { display: none !important; }
    .hero-pill-row { flex-wrap: wrap; gap: 8px !important; }
  }

  /* ═══════════════════════════════════════════════════════
     RESPONSIVE  ──  Small phone ≤480px
     ═══════════════════════════════════════════════════════ */
  @media (max-width: 480px) {
    .gclient { grid-template-columns: repeat(2,1fr); }
    .g2c     { grid-template-columns: 1fr; }
    .mob-link { font-size: 22px; }
  }

  /* ═══════════════════════════════════════════════════════
     RESPONSIVE  ──  Large desktop ≥1400px
     ═══════════════════════════════════════════════════════ */
  @media (min-width: 1400px) {
    .inner { max-width: 1340px; }
    .page-section { padding: 100px 6vw; }
  }
`;

/* ═════════════════════════════════════════════════════════
   MAIN COMPONENT
   ═════════════════════════════════════════════════════════ */
export default function CornerstoneEnergy() {
  /* Nav state */
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  /* Slideshow state */
  const [slide, setSlide]         = useState(0);
  const [animKey, setAnimKey]     = useState(0); // forces CSS re-trigger
  const [paused, setPaused]       = useState(false);
  const INTERVAL = 5000; // ms per slide

  /* Scroll listener */
  useEffect(() => {
    const h = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", h, { passive: true });
    return () => window.removeEventListener("scroll", h);
  }, []);

  /* Body lock when menu open */
  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [menuOpen]);

  /* Auto-advance slideshow */
  useEffect(() => {
    if (paused) return;
    const t = setInterval(() => {
      setSlide(s => (s + 1) % SLIDES.length);
      setAnimKey(k => k + 1);
    }, INTERVAL);
    return () => clearInterval(t);
  }, [paused]);

  const goSlide = (i) => { setSlide(i); setAnimKey(k => k + 1); };
  const prevSlide = () => goSlide((slide - 1 + SLIDES.length) % SLIDES.length);
  const nextSlide = () => goSlide((slide + 1) % SLIDES.length);

  const go = useCallback((id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    setMenuOpen(false);
  }, []);

  const current = SLIDES[slide];

  return (
    <>
      <style>{GLOBAL_CSS}</style>

      {/* ══════════════════════════════════════════════════
          NAVBAR
          ══════════════════════════════════════════════════ */}
      <header style={{
        position: "fixed", top: 0, left: 0, right: 0, zIndex: 200, height: 80,
        background: scrolled ? "rgba(4,9,26,0.97)" : "rgba(4,9,26,0.78)",
        backdropFilter: "blur(16px)", WebkitBackdropFilter: "blur(16px)",
        borderBottom: scrolled ? "1px solid rgba(255,255,255,0.08)" : "none",
        transition: "background 0.3s, border-color 0.3s",
        display: "flex", alignItems: "center", justifyContent: "space-between",
        padding: "0 5vw",
      }}>
        {/* Logo */}
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          style={{ display: "flex", alignItems: "center", gap: 12, background: "none", border: "none", cursor: "pointer", padding: 0 }}
          aria-label="Go to top"
        >
          <img
            src={logoImg}
            alt="CornerStone Energy Limited Logo"
            style={{ height: 64, width: "auto", maxWidth: 140, objectFit: "contain" }}
            onError={(e) => {
              // Fallback if logo file is missing
              e.target.style.display = "none";
              e.target.nextSibling.style.display = "flex";
            }}
          />
          {/* Fallback logo mark (hidden unless image fails) */}
          <div style={{
            display: "none", width: 64, height: 64,
            background: "#1B3A6B", alignItems: "center", justifyContent: "center",
            fontSize: 18, fontWeight: 800, color: "#fff", letterSpacing: "0.02em",
            fontFamily: "'Playfair Display', serif",
          }}>CS</div>
          <div>
            <div style={{ fontFamily: "'Inter', sans-serif", fontSize: 13.5, fontWeight: 700, color: "#fff", letterSpacing: "0.07em", lineHeight: 1.2 }}>
              CORNERSTONE
            </div>
            <div style={{ fontFamily: "'DM Mono', monospace", fontSize: 8.5, color: "rgba(255,255,255,0.48)", letterSpacing: "0.2em" }}>
              ENERGY LIMITED
            </div>
          </div>
        </button>

        {/* Desktop nav */}
        <nav className="desk-nav" style={{ display: "flex", gap: 28, alignItems: "center" }}>
          {NAV.map(l => (
            <button key={l.id} className="nav-btn" onClick={() => go(l.id)}>{l.label}</button>
          ))}
          <a href="mailto:info@cornerstoneenergies.com?subject=Enquiry%20%E2%80%94%20Cornerstone%20Energy%20Limited" className="btn btn-red" style={{ padding: "9px 20px", fontSize: 12, textDecoration: "none" }}>
            Engage Us
          </a>
        </nav>

        {/* Hamburger (mobile) */}
        <button
          className={`hbg ${menuOpen ? "open" : ""}`}
          onClick={() => setMenuOpen(v => !v)}
          aria-label="Toggle navigation"
        >
          <span /><span /><span />
        </button>
      </header>

      {/* Mobile Slide-out Menu */}
      <nav className={`mob-menu ${menuOpen ? "open" : ""}`} aria-hidden={!menuOpen}>
        <div style={{ position: "absolute", top: 18, left: "5vw", display: "flex", alignItems: "center", gap: 10 }}>
          <img src={logoImg} alt="CornerStone Energy" style={{ height: 56, width: "auto", maxWidth: 120, objectFit: "contain" }} />
          <div style={{ fontFamily: "'Inter',sans-serif", fontSize: 13, fontWeight: 700, color: "#fff", letterSpacing: "0.06em" }}>
            CORNERSTONE ENERGY
          </div>
        </div>
        {NAV.map(l => (
          <button key={l.id} className="mob-link" onClick={() => go(l.id)}>{l.label}</button>
        ))}
        <a href="mailto:info@cornerstoneenergies.com?subject=Enquiry%20%E2%80%94%20Cornerstone%20Energy%20Limited" className="btn btn-red" style={{ display: "block", marginTop: 28, padding: "15px", width: "100%", fontSize: 14, textDecoration: "none", textAlign: "center" }}>
          Engage Us
        </a>
        <div style={{ marginTop: 28, fontFamily: "'DM Mono',monospace", fontSize: 11, color: "rgba(255,255,255,0.35)", lineHeight: 2 }}>
          Lagos · Port Harcourt · Abuja<br />info@cornerstoneenergies.com
        </div>
      </nav>

      {/* ══════════════════════════════════════════════════
          HERO  ── Two-column: left copy + right image
          ══════════════════════════════════════════════════ */}
      <section style={{
        paddingTop: 80, minHeight: "100vh",
        background: "linear-gradient(155deg,#020916 0%,#091428 55%,#0f1e40 100%)",
        display: "flex", flexDirection: "column", overflow: "hidden", position: "relative",
      }}>
        {/* Subtle grid */}
        <div aria-hidden style={{
          position: "absolute", inset: 0, pointerEvents: "none",
          backgroundImage: "linear-gradient(rgba(255,255,255,0.025) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,0.025) 1px,transparent 1px)",
          backgroundSize: "60px 60px",
        }} />
        {/* Top accent line */}
        <div aria-hidden style={{ position: "absolute", top: 80, left: 0, right: 0, height: 3, background: "linear-gradient(90deg,#E8192C 0%,#1B3A6B 65%,transparent 100%)" }} />

        {/* TWO-COLUMN HERO LAYOUT */}
        <div style={{
          display: "flex", flex: 1,
          flexDirection: "row", alignItems: "stretch",
        }}>
          {/* ── LEFT: Copy ── */}
          <div
            className="hero-copy"
            style={{
              flex: "0 0 55%", display: "flex", flexDirection: "column",
              justifyContent: "center", padding: "56px 5vw 48px 6vw",
              position: "relative", zIndex: 2,
            }}
          >
            {/* Badge */}
            <div style={{
              display: "inline-block", alignSelf: "flex-start",
              background: "rgba(232,25,44,0.14)", border: "1px solid rgba(232,25,44,0.42)",
              padding: "5px 14px", marginBottom: 24,
            }}>
              <span style={{ fontFamily: "'DM Mono',monospace", fontSize: 9.5, letterSpacing: "0.22em", color: "#E8192C", textTransform: "uppercase" }}>
                100% Nigerian-Owned · Oil &amp; Gas Services
              </span>
            </div>

            <h1 style={{
              fontFamily: "'Playfair Display', serif",
              fontSize: "clamp(2.2rem, 4.5vw, 4.2rem)",
              fontWeight: 700, color: "#fff", lineHeight: 1.1,
              letterSpacing: "-0.01em", marginBottom: 20,
            }}>
              Committed,<br />Connected &amp;<br />
              <em style={{ fontStyle: "italic", color: "#E8192C" }}>Charged to Proffer<br />Solutions</em>
            </h1>

            <p style={{
              fontFamily: "'Inter', sans-serif",
              fontSize: "clamp(0.9rem, 1.6vw, 1.05rem)",
              color: "rgba(255,255,255,0.65)", maxWidth: 520, lineHeight: 1.8, marginBottom: 30,
            }}>
              Delivering integrated technical and engineering services across the complete hydrocarbon value chain — Upstream, Midstream and Downstream — to Nigeria's leading energy operators.
            </p>

            {/* Value chain pills */}
            <div className="hero-pill-row" style={{ display: "flex", gap: 10, marginBottom: 36 }}>
              {[["↑","Upstream"],["⇄","Midstream"],["↓","Downstream"]].map(([ic,lb]) => (
                <div key={lb} style={{
                  display: "flex", alignItems: "center", gap: 7,
                  background: "rgba(255,255,255,0.07)", border: "1px solid rgba(255,255,255,0.14)",
                  padding: "8px 16px",
                }}>
                  <span style={{ color: "#E8192C", fontWeight: 700, fontSize: 13 }}>{ic}</span>
                  <span style={{ fontFamily: "'Inter',sans-serif", fontSize: 12, fontWeight: 500, color: "rgba(255,255,255,0.9)", letterSpacing: "0.07em" }}>{lb}</span>
                </div>
              ))}
            </div>

            <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
              <button className="btn btn-red" onClick={() => go("services")}>Explore Services</button>
              <a href="mailto:info@cornerstoneenergies.com?subject=Request%20for%20Proposal%20%E2%80%94%20Cornerstone%20Energy%20Limited" className="btn btn-ghost" style={{ textDecoration: "none" }}>Request a Proposal</a>
            </div>
          </div>

          {/* ── RIGHT: Engineering static image ── */}
          <div
            className="hero-right"
            style={{
              flex: "0 0 45%", position: "relative", overflow: "hidden",
            }}
          >
            {/* Static engineering image */}
            <img
              src="https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=900&q=85"
              alt="Engineering and construction operations"
              style={{ width: "100%", height: "100%", objectFit: "cover", display: "block", minHeight: 500 }}
            />
            {/* Dark overlay that blends with the left */}
            <div style={{
              position: "absolute", inset: 0,
              background: "linear-gradient(to right, rgba(9,20,40,0.85) 0%, rgba(9,20,40,0.15) 50%, rgba(9,20,40,0.05) 100%)",
            }} />
            {/* Bottom caption */}
            <div style={{
              position: "absolute", bottom: 0, left: 0, right: 0,
              background: "linear-gradient(to top, rgba(4,9,26,0.9) 0%, transparent 100%)",
              padding: "32px 28px 24px",
            }}>
              <div style={{ fontFamily: "'DM Mono',monospace", fontSize: 9.5, letterSpacing: "0.2em", color: "#E8192C", marginBottom: 6 }}>
                EPC · CONSTRUCTION · FABRICATION
              </div>
              <div style={{ fontFamily: "'Playfair Display',serif", fontSize: "1.1rem", fontWeight: 700, color: "#fff" }}>
                World-Class Engineering, Nigerian Hands
              </div>
            </div>
          </div>
        </div>

        {/* ── SLIDESHOW STRIP (below the two-column section) ── */}
        <div
          style={{ position: "relative", zIndex: 2 }}
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
        >
          {/* Image */}
          <div style={{ position: "relative", height: "clamp(280px, 42vh, 480px)", overflow: "hidden" }}>
            <img
              key={animKey}
              src={current.url}
              alt={current.title}
              style={{
                width: "100%", height: "100%", objectFit: "cover",
                display: "block",
                animation: "slideFadeIn 0.9s ease forwards",
              }}
            />
            {/* Gradient */}
            <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to top, rgba(4,9,26,0.88) 0%, rgba(4,9,26,0.15) 60%, transparent 100%)" }} />

            {/* Caption overlay */}
            <div className="slide-caption" style={{ position: "absolute", bottom: 0, left: 0, right: 0, padding: "28px 6vw 32px", display: "flex", justifyContent: "space-between", alignItems: "flex-end", flexWrap: "wrap", gap: 16 }}>
              <div style={{ flex: 1, minWidth: 240 }}>
                <span style={{ fontFamily: "'DM Mono',monospace", fontSize: 9.5, letterSpacing: "0.22em", color: "#E8192C", textTransform: "uppercase", display: "block", marginBottom: 8 }}>
                  {current.label}
                </span>
                <h3 className="slide-title" style={{ fontFamily: "'Playfair Display',serif", fontSize: "1.7rem", fontWeight: 700, color: "#fff", marginBottom: 8, lineHeight: 1.2 }}>
                  {current.title}
                </h3>
                <p style={{ fontFamily: "'Inter',sans-serif", fontSize: 14, color: "rgba(255,255,255,0.72)", maxWidth: 560, lineHeight: 1.65 }}>
                  {current.desc}
                </p>
              </div>

              {/* Controls */}
              <div style={{ display: "flex", gap: 8, alignItems: "center", flexShrink: 0 }}>
                <button onClick={prevSlide} style={{ width: 38, height: 38, background: "rgba(255,255,255,0.12)", border: "1px solid rgba(255,255,255,0.2)", color: "#fff", cursor: "pointer", fontSize: 16, display: "flex", alignItems: "center", justifyContent: "center", transition: "background 0.18s" }} aria-label="Previous slide">‹</button>
                {SLIDES.map((_, i) => (
                  <button
                    key={i}
                    onClick={() => goSlide(i)}
                    aria-label={`Go to slide ${i + 1}`}
                    style={{ width: i === slide ? 24 : 8, height: 8, borderRadius: 4, background: i === slide ? "#E8192C" : "rgba(255,255,255,0.35)", border: "none", cursor: "pointer", transition: "all 0.3s", padding: 0 }}
                  />
                ))}
                <button onClick={nextSlide} style={{ width: 38, height: 38, background: "rgba(255,255,255,0.12)", border: "1px solid rgba(255,255,255,0.2)", color: "#fff", cursor: "pointer", fontSize: 16, display: "flex", alignItems: "center", justifyContent: "center", transition: "background 0.18s" }} aria-label="Next slide">›</button>
              </div>
            </div>
          </div>

          {/* Progress bar */}
          <div style={{ height: 3, background: "rgba(255,255,255,0.1)", position: "relative", overflow: "hidden" }}>
            <div
              key={`pb-${animKey}`}
              style={{
                position: "absolute", top: 0, left: 0, height: "100%",
                background: "#E8192C",
                animation: paused ? "none" : `progressBar ${INTERVAL}ms linear forwards`,
              }}
            />
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════
          STATS BAND
          ══════════════════════════════════════════════════ */}
      <div className="stat-band">
        {[["100%","Nigerian Owned"],["3","Office Locations"],["20+","Years Operating"],["6+","Tier-1 Clients"]].map(([n,l]) => (
          <div key={l} className="stat-cell">
            <div className="stat-num">{n}</div>
            <div className="stat-lbl">{l}</div>
          </div>
        ))}
      </div>

      {/* ══════════════════════════════════════════════════
          ABOUT
          ══════════════════════════════════════════════════ */}
      <section className="page-section" style={{ background: "#fff" }}>
        <div className="inner">
          <div className="g2">
            <FadeIn>
              <span className="eyebrow">Who We Are</span>
              <h2 className="section-title">Nigeria's Trusted<br /><em>Energy Services Partner</em></h2>
              <div className="bar" />
              <p className="lead" style={{ marginBottom: 16 }}>
                Cornerstone Energy Limited is a 100% wholly owned Nigerian energy services company, incorporated to deliver world-class technical solutions to the oil, gas and power sectors. We are strategically positioned across Lagos, Port Harcourt and Abuja to serve our clients where they operate.
              </p>
              <p className="lead" style={{ marginBottom: 32 }}>
                Our integrated portfolio spans valve engineering, NDT, surface protection, pipeline integrity, construction, fabrication and maintenance — all executed to international standards by experienced Nigerian engineers and technicians.
              </p>
              <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
                <button className="btn btn-navy" onClick={() => go("services")}>Our Services</button>
                <button className="btn btn-outline-dark" onClick={() => go("contact")}>Contact Us</button>
              </div>
            </FadeIn>

            <FadeIn delay={0.15}>
              <div style={{ position: "relative" }}>
                <img
                  src="https://images.unsplash.com/photo-1541888946425-d81bb19240f5?w=720&q=85"
                  alt="Oil and gas construction site"
                  style={{ width: "100%", height: 420, objectFit: "cover", display: "block" }}
                />
                <div style={{ position: "absolute", bottom: -18, left: -18, background: "#E8192C", color: "#fff", padding: "18px 22px" }}>
                  <div style={{ fontFamily: "'Playfair Display',serif", fontSize: "1.85rem", fontWeight: 700, lineHeight: 1 }}>DPR</div>
                  <div style={{ fontFamily: "'DM Mono',monospace", fontSize: 9, letterSpacing: "0.14em", opacity: 0.82, marginTop: 4 }}>LICENSED OPERATOR</div>
                </div>
                <div style={{ position: "absolute", top: 16, right: 16, background: "rgba(4,9,26,0.88)", padding: "11px 16px" }}>
                  <div style={{ fontFamily: "'DM Mono',monospace", fontSize: 9, letterSpacing: "0.14em", color: "rgba(255,255,255,0.5)" }}>CERTIFIED TO</div>
                  <div style={{ fontFamily: "'DM Mono',monospace", fontSize: 11.5, color: "#fff", marginTop: 3 }}>ISO 9001 · API · NACE</div>
                </div>
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════
          SERVICES
          ══════════════════════════════════════════════════ */}
      <section id="services" className="page-section" style={{ background: "#F5F6F8" }}>
        <div className="inner">
          <FadeIn>
            <span className="eyebrow">What We Do</span>
            <h2 className="section-title">Integrated Energy<br /><em>Services Portfolio</em></h2>
            <div className="bar" />
            <p className="lead" style={{ maxWidth: 580, marginBottom: 44 }}>
              From valve actuation to full EPC delivery, our services are engineered to keep your assets running safely, efficiently and profitably.
            </p>
          </FadeIn>
          <div className="g3">
            {SERVICES.map((s, i) => (
              <FadeIn key={s.title} delay={Math.min(i * 0.07, 0.25)}>
                <div className="svc-card">
                  <div style={{ overflow: "hidden", position: "relative", flexShrink: 0 }}>
                    <img src={s.img} alt={s.title} className="svc-card-img" loading="lazy" />
                    <span style={{ position: "absolute", top: 12, left: 12, background: "#E8192C", color: "#fff", fontFamily: "'DM Mono',monospace", fontSize: 9.5, letterSpacing: "0.18em", padding: "3px 9px" }}>
                      {s.tag}
                    </span>
                  </div>
                  <div style={{ padding: "22px 22px 26px", flex: 1, display: "flex", flexDirection: "column" }}>
                    <h3 style={{ fontFamily: "'Playfair Display',serif", fontSize: "1.15rem", fontWeight: 700, color: "#0d1b3e", marginBottom: 8 }}>{s.title}</h3>
                    <p style={{ fontSize: 13.5, lineHeight: 1.75, color: "#555", marginBottom: 16, flex: 1 }}>{s.desc}</p>
                    <div>{s.specs.map(sp => <span key={sp} className="spec-pill">{sp}</span>)}</div>
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════
          TVS FEATURE
          ══════════════════════════════════════════════════ */}
      <section id="tvs" style={{ background: "#0d1b3e", overflow: "hidden" }}>
        <div className="tvs-wrap">
          {/* Image side */}
          <div style={{ position: "relative", minHeight: 500 }}>
            <img
              src="https://images.unsplash.com/photo-1513828583688-c52646db42da?w=800&q=85"
              alt="Valve engineering"
              style={{ width: "100%", height: "100%", objectFit: "cover", display: "block", minHeight: 500, position: "absolute", inset: 0 }}
              loading="lazy"
            />
            <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to right,transparent 20%,rgba(13,27,62,0.97) 100%)" }} />
          </div>
          {/* Content side */}
          <FadeIn delay={0.1}>
            <div style={{ padding: "clamp(44px,7vh,72px) clamp(28px,5vw,52px)" }}>
              <span className="eyebrow">Signature Service</span>
              <h2 style={{ fontFamily: "'Playfair Display',serif", fontSize: "clamp(1.8rem,3vw,2.6rem)", fontWeight: 700, color: "#fff", lineHeight: 1.18, marginBottom: 14 }}>
                TVS — Total Valve Solutions
              </h2>
              <div style={{ width: 40, height: 3, background: "#E8192C", marginBottom: 22 }} />
              <p style={{ fontFamily: "'Inter',sans-serif", fontSize: 14, color: "rgba(255,255,255,0.68)", lineHeight: 1.8, marginBottom: 28 }}>
                Our TVS Suite covers the complete valve lifecycle — from actuation system engineering and commissioning through in-situ modification to full workshop overhaul. We specialise in HIPPS design for safety-critical applications rated to SIL 2 and SIL 3.
              </p>
              <div className="g2c" style={{ marginBottom: 26 }}>
                {[
                  { icon: "⚙", t: "Valve Actuation",   s: "Pneumatic · Hydraulic · Electric" },
                  { icon: "🔧", t: "Valve Modification", s: "Gate · Ball · Globe · Check" },
                  { icon: "🛠", t: "Repair & Overhaul",  s: "API 598 · Full Pressure Test" },
                  { icon: "🛡", t: "HIPPS Engineering",  s: "SIL 2 / SIL 3 · IEC 61511" },
                ].map(it => (
                  <div key={it.t} style={{ background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.08)", padding: "16px 14px" }}>
                    <div style={{ fontSize: 18, marginBottom: 8 }}>{it.icon}</div>
                    <div style={{ fontFamily: "'Inter',sans-serif", fontSize: 12.5, fontWeight: 600, color: "#fff", marginBottom: 4 }}>{it.t}</div>
                    <div style={{ fontFamily: "'DM Mono',monospace", fontSize: 9.5, color: "rgba(255,255,255,0.42)", letterSpacing: "0.06em" }}>{it.s}</div>
                  </div>
                ))}
              </div>
              <div style={{ borderTop: "1px solid rgba(255,255,255,0.08)", paddingTop: 22 }}>
                <div style={{ fontFamily: "'DM Mono',monospace", fontSize: 9.5, letterSpacing: "0.18em", color: "rgba(232,25,44,0.85)", marginBottom: 12 }}>ACTUATION SYSTEMS</div>
                <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
                  {["Direct Gas","Electro-Hydraulic","HIPPS (SIL 2/3)"].map(s => (
                    <span key={s} style={{ background: "rgba(232,25,44,0.1)", border: "1px solid rgba(232,25,44,0.32)", color: "#fff", fontFamily: "'DM Mono',monospace", fontSize: 10.5, padding: "5px 10px" }}>{s}</span>
                  ))}
                </div>
              </div>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════
          INSPECTION & MAINTENANCE
          ══════════════════════════════════════════════════ */}
      <section id="inspection" className="page-section" style={{ background: "#fff" }}>
        <div className="inner">
          <FadeIn>
            <span className="eyebrow">Integrity Assurance</span>
            <h2 className="section-title">Inspection &amp;<br /><em>Maintenance Services</em></h2>
            <div className="bar" />
          </FadeIn>
          <div className="g3" style={{ marginTop: 40 }}>
            {[
              {
                img: "https://images.unsplash.com/photo-1581244277943-fe4a9c777189?w=500&q=80",
                badge: "NDT", bc: "#1B3A6B",
                title: "Non-Destructive Testing",
                desc: "Evaluating material and weld integrity without disruption, using industry-standard techniques.",
                items: ["Ultrasonic Testing (UT)","Magnetic Particle Inspection (MPI)","Dye Penetrant Testing (DPT)","Radiographic Testing (RT)","Eddy Current Testing (ECT)","Visual Inspection (VT)"],
              },
              {
                img: "https://images.unsplash.com/photo-1565193566173-7a0ee3dbe261?w=500&q=80",
                badge: "SP", bc: "#E8192C",
                title: "Surface Protection",
                desc: "NACE-qualified corrosion protection for onshore and offshore assets with long-term performance.",
                items: ["Blast Cleaning (Sa 2.5/Sa 3)","High-Build Epoxy Coating","Coal Tar Epoxy Lining","Thermal Spray Metallization","Passive Fire Protection (PFP)","Intumescent Coatings"],
              },
              {
                img: "https://images.unsplash.com/photo-1572177812156-58036aae439c?w=500&q=80",
                badge: "M&E", bc: "#0d1b3e",
                title: "Maintenance Engineering",
                desc: "Structured maintenance to maximise uptime, reduce unplanned outages and protect asset value.",
                items: ["Planned Preventive Maintenance (PPM)","Condition-Based Monitoring (CBM)","TAR & Shutdown Support","Rotating Equipment Servicing","Instrument Calibration","CMMS Integration & Reporting"],
              },
            ].map((s, i) => (
              <FadeIn key={s.title} delay={i * 0.1}>
                <div className="insp-card">
                  <div style={{ position: "relative" }}>
                    <img src={s.img} alt={s.title} loading="lazy" />
                    <span style={{ position: "absolute", top: 12, left: 12, background: s.bc, color: "#fff", fontFamily: "'DM Mono',monospace", fontSize: 9.5, letterSpacing: "0.18em", padding: "3px 9px" }}>{s.badge}</span>
                  </div>
                  <div style={{ padding: "22px 22px 26px" }}>
                    <h3 style={{ fontFamily: "'Playfair Display',serif", fontSize: "1.15rem", fontWeight: 700, color: "#0d1b3e", marginBottom: 8 }}>{s.title}</h3>
                    <p style={{ fontSize: 13.5, color: "#555", lineHeight: 1.75, marginBottom: 16 }}>{s.desc}</p>
                    <ul style={{ listStyle: "none", padding: 0 }}>
                      {s.items.map(item => (
                        <li key={item} style={{ display: "flex", alignItems: "flex-start", gap: 9, padding: "6px 0", borderBottom: "1px solid #eaecf0" }}>
                          <div style={{ width: 5, height: 5, borderRadius: "50%", background: "#E8192C", flexShrink: 0, marginTop: 7 }} />
                          <span style={{ fontFamily: "'DM Mono',monospace", fontSize: 12.5, color: "#333", lineHeight: 1.5 }}>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════
          VALUE CHAIN
          ══════════════════════════════════════════════════ */}
      <section className="page-section" style={{ background: "#F5F6F8" }}>
        <div className="inner">
          <FadeIn>
            <span className="eyebrow">Sector Coverage</span>
            <h2 className="section-title">Energy Value Chain<br /><em>We Operate Across</em></h2>
            <div className="bar" />
          </FadeIn>
          <div className="g3" style={{ marginTop: 40 }}>
            {[
              { img: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&q=80", badge: "01 · Upstream",   title: "Exploration & Production",   desc: "Well services, subsurface integrity and offshore rig support across the Niger Delta and deepwater blocks.", color: "#1B3A6B" },
              { img: "https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?w=600&q=80", badge: "02 · Midstream",  title: "Processing & Transportation", desc: "Gas treatment, pipeline integrity, compression station maintenance and storage terminal services.", color: "#E8192C" },
              { img: "https://images.unsplash.com/photo-1504309092620-4d0ec726efa4?w=600&q=80", badge: "03 · Downstream", title: "Refining & Distribution",      desc: "Refinery maintenance, surface protection, distribution infrastructure and power generation support.", color: "#0d1b3e" },
            ].map((v, i) => (
              <FadeIn key={v.title} delay={i * 0.1}>
                <div style={{ position: "relative", overflow: "hidden" }}>
                  <img src={v.img} alt={v.title} style={{ width: "100%", height: 310, objectFit: "cover", display: "block" }} loading="lazy" />
                  <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to top,rgba(4,9,26,0.92) 0%,rgba(4,9,26,0.18) 100%)" }} />
                  <span style={{ position: "absolute", top: 14, left: 14, background: v.color, color: "#fff", fontFamily: "'DM Mono',monospace", fontSize: 9.5, letterSpacing: "0.16em", padding: "3px 9px" }}>{v.badge}</span>
                  <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, padding: "20px 22px 24px" }}>
                    <h3 style={{ fontFamily: "'Playfair Display',serif", fontSize: "1.18rem", fontWeight: 700, color: "#fff", marginBottom: 7 }}>{v.title}</h3>
                    <p style={{ fontSize: 13.5, color: "rgba(255,255,255,0.72)", lineHeight: 1.65 }}>{v.desc}</p>
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════
          CLIENTS
          ══════════════════════════════════════════════════ */}
      <section id="clients" className="page-section" style={{ background: "#fff" }}>
        <div className="inner">
          <FadeIn>
            <span className="eyebrow">Our Clients</span>
            <h2 className="section-title">Trusted By<br /><em>Industry Leaders</em></h2>
            <div className="bar" />
            <p className="lead" style={{ maxWidth: 500, marginBottom: 44 }}>
              Serving Nigeria's foremost energy operators — national oil companies, international oil companies and government agencies.
            </p>
          </FadeIn>
          <div className="gclient">
            {CLIENTS.map((c, i) => (
              <FadeIn key={c.name} delay={i * 0.06}>
                <div className="client-box">
                  <span style={{ fontFamily: "'DM Mono',monospace", fontSize: 8.5, letterSpacing: "0.2em", color: "#E8192C", background: "rgba(232,25,44,0.08)", padding: "2px 8px" }}>{c.sector}</span>
                  <div style={{ fontFamily: "'Playfair Display',serif", fontSize: "1.6rem", fontWeight: 700, color: "#0d1b3e" }}>{c.name}</div>
                  <div style={{ fontFamily: "'DM Mono',monospace", fontSize: 9.5, color: "#888", letterSpacing: "0.04em", lineHeight: 1.5 }}>{c.full}</div>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════
          CONTACT / CTA
          ══════════════════════════════════════════════════ */}
      <section id="contact" style={{ position: "relative", overflow: "hidden" }}>
        <img
          src="https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=1600&q=85"
          alt=""
          aria-hidden
          style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover" }}
          loading="lazy"
        />
        <div style={{ position: "absolute", inset: 0, background: "rgba(4,9,26,0.88)" }} />
        <div className="page-section" style={{ position: "relative", zIndex: 2, textAlign: "center" }}>
          <FadeIn>
            <span className="eyebrow">Work With Us</span>
            <h2 style={{ fontFamily: "'Playfair Display',serif", fontSize: "clamp(2.1rem,5vw,3.6rem)", fontWeight: 700, color: "#fff", lineHeight: 1.15, marginBottom: 18 }}>
              Ready to Deliver<br /><em style={{ color: "#E8192C" }}>Your Solution</em>
            </h2>
            <p style={{ fontFamily: "'Inter',sans-serif", fontSize: 15, color: "rgba(255,255,255,0.62)", maxWidth: 520, margin: "0 auto 36px", lineHeight: 1.8 }}>
              Whether you need valve maintenance, NDT inspection, pipeline integrity or full-scope EPC services — our team is ready to mobilise.
            </p>
            <div style={{ display: "flex", gap: 14, justifyContent: "center", flexWrap: "wrap", marginBottom: 52 }}>
              <a href="mailto:info@cornerstoneenergies.com?subject=Request%20for%20Proposal%20%E2%80%94%20Cornerstone%20Energy%20Limited" className="btn btn-red" style={{ padding: "14px 36px", textDecoration: "none" }}>Request a Proposal</a>
              <button className="btn btn-ghost" style={{ padding: "12px 34px" }}>Download Company Profile</button>
            </div>
            {/* Contact info */}
            <div style={{ display: "flex", gap: 40, justifyContent: "center", flexWrap: "wrap", paddingTop: 36, borderTop: "1px solid rgba(255,255,255,0.1)" }}>
              {[
                { icon: "📍", label: "Head Office", val: "Lekki Phase 1, Lagos" },
                { icon: "📞", label: "Phone",       val: "+234 (0) 1 XXX XXXX"  },
                { icon: "✉",  label: "Email",       val: "info@cornerstoneenergies.com" },
              ].map(ci => (
                <div key={ci.label} style={{ textAlign: "center" }}>
                  <div style={{ fontSize: 22, marginBottom: 7 }}>{ci.icon}</div>
                  <div style={{ fontFamily: "'DM Mono',monospace", fontSize: 9.5, letterSpacing: "0.15em", color: "rgba(232,25,44,0.88)", marginBottom: 5 }}>{ci.label}</div>
                  <div style={{ fontFamily: "'Inter',sans-serif", fontSize: 14, color: "rgba(255,255,255,0.84)", fontWeight: 500 }}>{ci.val}</div>
                </div>
              ))}
            </div>
          </FadeIn>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════
          FOOTER
          ══════════════════════════════════════════════════ */}
      <footer style={{ background: "#04091a", padding: "clamp(48px,7vh,68px) 6vw clamp(28px,4vh,40px)", borderTop: "3px solid #1B3A6B" }}>
        <div className="gfoot" style={{ marginBottom: 44 }}>
          {/* Brand */}
          <div>
            <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 18 }}>
              <img src={logoImg} alt="CornerStone Energy" style={{ height: 60, width: "auto", maxWidth: 130, objectFit: "contain", flexShrink: 0 }} />
              <div>
                <div style={{ fontFamily: "'Inter',sans-serif", fontSize: 13, fontWeight: 700, color: "#fff", letterSpacing: "0.07em" }}>CORNERSTONE ENERGY</div>
                <div style={{ fontFamily: "'DM Mono',monospace", fontSize: 9, color: "rgba(255,255,255,0.42)", letterSpacing: "0.18em" }}>LIMITED</div>
              </div>
            </div>
            <p className="ftr-p" style={{ maxWidth: 270, marginBottom: 18 }}>
              A 100% wholly owned Nigerian energy services company. Committed, Connected and Charged to proffer solutions across the hydrocarbon value chain.
            </p>
            <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
              {["ISO 9001","API","NACE","DPR"].map(c => (
                <span key={c} style={{ fontFamily: "'DM Mono',monospace", fontSize: 9, letterSpacing: "0.1em", border: "1px solid rgba(255,255,255,0.15)", padding: "3px 8px", color: "rgba(255,255,255,0.45)" }}>{c}</span>
              ))}
            </div>
          </div>
          {/* Offices */}
          {OFFICES.map(o => (
            <div key={o.city}>
              <div className="ftr-h">{o.city}</div>
              <p className="ftr-p" style={{ marginBottom: 6 }}>{o.addr}</p>
              <p className="ftr-p">{o.tel}</p>
              <a href="mailto:info@cornerstoneenergies.com" className="ftr-a">info@cornerstoneenergies.com</a>
            </div>
          ))}
        </div>
        {/* Bottom bar */}
        <div style={{ borderTop: "1px solid rgba(255,255,255,0.06)", paddingTop: 24, display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 12 }}>
          <span style={{ fontFamily: "'DM Mono',monospace", fontSize: 10.5, color: "rgba(255,255,255,0.24)" }}>
            © {new Date().getFullYear()} Cornerstone Energy Limited. All rights reserved.
          </span>
          <div style={{ display: "flex", gap: 22, flexWrap: "wrap" }}>
            {["Privacy Policy","Terms of Use","HSE Policy"].map(l => (
              <button
                key={l}
                style={{ fontFamily: "'DM Mono',monospace", fontSize: 10.5, color: "rgba(255,255,255,0.24)", background: "none", border: "none", cursor: "pointer", padding: 0, transition: "color 0.18s" }}
                onMouseEnter={e => (e.currentTarget.style.color = "rgba(255,255,255,0.7)")}
                onMouseLeave={e => (e.currentTarget.style.color = "rgba(255,255,255,0.24)")}
              >{l}</button>
            ))}
          </div>
        </div>
      </footer>
    </>
  );
}
