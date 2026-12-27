import { useId, useState } from "react";
import { Link, NavLink } from "react-router-dom";
import type { Listing } from "./data";
import { monogram } from "./data";
import { BESS_FOUNDER_IMG } from "./bessFounder";

/* ---------- Fluid SVG wordmark: scales to its container, can never clip ---------- */
export function Wordmark({ compact = false }: { compact?: boolean }) {
  return (
    <span className="wordmark" aria-label="Kin Yellow">
      <svg viewBox="0 0 340 44" role="img" aria-hidden="true" className="wordmark-svg">
        <text x="0" y="31" className="wm-kin">KIN</text>
        <text x="86" y="31" className="wm-yellow">YELLOW</text>
        {!compact && <text x="252" y="31" className="wm-world">WORLDWIDE</text>}
      </svg>
    </span>
  );
}

/* ---------- Gold-line icon set (one consistent stroke style) ---------- */
const P = ({ d }: { d: string }) => (
  <svg viewBox="0 0 24 24" className="ic" aria-hidden="true">
    <path d={d} fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);
export const Icon = {
  finance: () => <P d="M3 20h18M6 20v-7m4 7V9m4 11v-11m4 11V5M3 9l9-6 9 6" />,
  tech: () => <P d="M8 9l-4 3 4 3m8-6 4 3-4 3M13 5l-2 14" />,
  energy: () => <P d="M13 2 4 14h6l-1 8 9-12h-6l1-8z" />,
  health: () => <P d="M12 20s-7-4.5-9-9c-1.2-2.8.6-6 3.7-6C9 5 12 8 12 8s3-3 5.3-3c3.1 0 4.9 3.2 3.7 6-2 4.5-9 9-9 9z" />,
  retail: () => <P d="M4 7h16l-1.5 12h-13L4 7zm4 0a4 4 0 0 1 8 0" />,
  auto: () => <P d="M4 16l1.5-6A2 2 0 0 1 7.4 8.5h9.2a2 2 0 0 1 1.9 1.5L20 16M4 16h16M4 16v3m16-3v3M7 19a1.5 1.5 0 1 0 0-.01M17 19a1.5 1.5 0 1 0 0-.01" />,
  food: () => <P d="M5 3v7a2 2 0 0 0 2 2v9M5 3v4m4-4v4a2 2 0 0 1-2 2M17 3c-2 0-3 2.5-3 5 0 2 1 3 3 3v10" />,
  shield: () => <P d="M12 3l7 3v6c0 4.5-3 7.5-7 9-4-1.5-7-4.5-7-9V6l7-3z" />,
  check: () => <P d="M5 12.5l4.5 4.5L19 7.5" />,
  home: () => <P d="M4 11l8-7 8 7M6 9.5V20h12V9.5" />,
  search: () => <P d="M11 5a6 6 0 1 0 0 12 6 6 0 0 0 0-12zm5 11 4.5 4.5" />,
  grid: () => <P d="M4 4h7v7H4zM13 4h7v7h-7zM4 13h7v7H4zM13 13h7v7h-7z" />,
  index: () => <P d="M5 4h14M5 9h14M5 14h9M5 19h9" />,
  user: () => <P d="M12 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8zm-7 9a7 7 0 0 1 14 0" />,
  pin: () => <P d="M12 21s-6.5-5.4-6.5-10.5a6.5 6.5 0 0 1 13 0C18.5 15.6 12 21 12 21zm0-8.5a2 2 0 1 0 0-4 2 2 0 0 0 0 4z" />,
  star: () => <P d="m12 3 2.7 5.6 6.1.8-4.5 4.2 1.1 6L12 16.7 6.6 19.6l1.1-6L3.2 9.4l6.1-.8L12 3z" />,
  layers: () => <P d="m12 3 9 5-9 5-9-5 9-5zm-9 10 9 5 9-5M3 18l9 5 9-5" />,
  quote: () => <P d="M4 6h16M4 12h16M4 18h10" />,
  globe: () => <P d="M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zm-9-9h18M12 3c2.5 2.6 3.8 5.7 3.8 9S14.5 18.4 12 21c-2.5-2.6-3.8-5.7-3.8-9S9.5 5.6 12 3z" />,
  chart: () => <P d="M3 20h18M6 20v-6m4.5 6V6M15 20v-9m4.5 9V9" />,
  cpu: () => <P d="M7 7h10v10H7zM10 2v3m4-3v3M10 19v3m4-3v3M2 10h3m-3 4h3M19 10h3m-3 4h3" />,
  cart: () => <P d="M3 4h2l2.4 11.2a1.5 1.5 0 0 0 1.5 1.2h9.9a1.5 1.5 0 0 0 1.5-1.2L21.5 7H6M9.5 20.5a1.4 1.4 0 1 0 0-.01M17.5 20.5a1.4 1.4 0 1 0 0-.01" />,
  truck: () => <P d="M2 6h12v10H2zM14 10h3.8L21 13.2V16h-7M6 19.2a1.9 1.9 0 1 0 0-.01M17.4 19.2a1.9 1.9 0 1 0 0-.01M2 16h2.1m3.8 0h7.6" />,
  factory: () => <P d="M3 21V11l5 3v-3l5 3V7h8v14H3zm3.5-4.5h.01M11 17.5h.01M15.5 17.5h.01M15.5 11h.01" />,
  plane: () => <P d="M21 3 10.2 13.8M21 3l-6.8 18-3.2-7.8L3.2 10 21 3z" />,
  tower: () => <P d="M12 13.5a1.6 1.6 0 1 0 0-.01M8.4 9.9a5 5 0 0 0 0 7.2m7.2-7.2a5 5 0 0 1 0 7.2M5.8 7.3a9.2 9.2 0 0 0 0 12.4m12.4-12.4a9.2 9.2 0 0 1 0 12.4M12 15v6.5" />,
  cup: () => <P d="M5 4h11v5.5A5.5 5.5 0 0 1 10.5 15h-.8A4.7 4.7 0 0 1 5 10.3V4zm11 2h1.6a3.4 3.4 0 0 1 0 6.8H16M4 20.5h13" />,
  shirt: () => <P d="M8.5 4 3.5 6.8 5.5 11l2-1v10h9V10l2 1 2-4.2L15.5 4a3.5 3.5 0 0 1-7 0z" />,
  gem: () => <P d="M6.5 3.5h11L21 9l-9 11.5L3 9l3.5-5.5zM3 9h18M9.3 9 12 20.5 14.7 9M9.3 9 12 3.5 14.7 9" />,
  film: () => <P d="M4 3.5h16V20.5H4zM4 8.5h16M4 15.5h16M9 3.5v17M15 3.5v17" />,
  flask: () => <P d="M10 3h4M10.5 3v5.2L5.6 17a2.3 2.3 0 0 0 2 3.5h8.8a2.3 2.3 0 0 0 2-3.5L13.5 8.2V3M7.8 15h8.4" />,
  bed: () => <P d="M2.5 19.5v-8m0 5.5h19v2.5m-19-1.5h19M6 11.5V8.8A2.3 2.3 0 0 1 8.3 6.5h6.2A5 5 0 0 1 19.5 11.5V13M5.3 11.5a1.7 1.7 0 1 0 0-.01" />,
  mountain: () => <P d="M3 20 9.5 8l4 6.5L16.5 10 21 20H3zm9.5-9.5 1.5 2.5" />,
  gear: () => <P d="M12 15.2a3.2 3.2 0 1 0 0-6.4 3.2 3.2 0 0 0 0 6.4zm7.3-3.2a7.4 7.4 0 0 0-.1-1.2l2-1.5-2-3.4-2.4 1a7.6 7.6 0 0 0-2-1.2L14.4 3h-4.8l-.4 2.7a7.6 7.6 0 0 0-2 1.2l-2.4-1-2 3.4 2 1.5a7.4 7.4 0 0 0 0 2.4l-2 1.5 2 3.4 2.4-1a7.6 7.6 0 0 0 2 1.2l.4 2.7h4.8l.4-2.7a7.6 7.6 0 0 0 2-1.2l2.4 1 2-3.4-2-1.5c.06-.4.1-.8.1-1.2z" />,
  drop: () => <P d="M12 3.2s6.2 6.8 6.2 10.8a6.2 6.2 0 0 1-12.4 0C5.8 10 12 3.2 12 3.2z" />,
  book: () => <P d="M12 6.2C10 4.6 7.4 4 4 4v14c3.4 0 6 .6 8 2.2 2-1.6 4.6-2.2 8-2.2V4c-3.4 0-6 .6-8 2.2zm0 0v14.2" />,
  helmet: () => <P d="M4.5 16.5a7.5 7.5 0 0 1 5.5-7.2V6h4v3.3a7.5 7.5 0 0 1 5.5 7.2M2.5 16.5h19V20h-19z" />,
  sprout: () => <P d="M12 21.5v-8.5m0 0a5 5 0 0 0-5-5H2.8A5 5 0 0 0 7.8 13H12zm0 0a5 5 0 0 1 5-5h4.2A5 5 0 0 1 16.2 13H12z" />,
  activity: () => <P d="M3 12h4l2.5-6.5 4 13L16 12h5" />,
  shieldcheck: () => <P d="M12 3l7 3v6c0 4.5-3 7.5-7 9-4-1.5-7-4.5-7-9V6l7-3zm-2.6 9.2 2 2 3.6-4" />,
  box: () => <P d="M3 7.8 12 3l9 4.8v8.4L12 21l-9-4.8V7.8zm0 0 9 4.7 9-4.7M12 12.5V21" />,
  wrench: () => <P d="M14.8 6.2a4.6 4.6 0 0 0-6.1 5.7L3 17.6V21h3.4l5.7-5.7a4.6 4.6 0 0 0 5.7-6.1l-3 3-2.4-.6-.6-2.4 3-3z" />,
  building: () => <P d="M4.5 21V6.2L10.5 3v18m0 0h9.5V10l-6-1.8M7.2 8.2h.01M7.2 12h.01M7.2 16h.01M16.8 13h.01M16.8 17h.01" />,
  phone: () => <P d="M5.5 3.5h3.6L11 8.2 9.2 9.9a12.5 12.5 0 0 0 4.9 4.9l1.7-1.8 4.7 1.9v3.6a2 2 0 0 1-2.1 2A16.5 16.5 0 0 1 3.5 5.6a2 2 0 0 1 2-2.1z" />,
  mail: () => <P d="M4 6h16a1 1 0 0 1 1 1v10a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1zm.5 1.5L12 13l7.5-5.5" />,
  clock: () => <P d="M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zm0-13.5V12l3.5 2" />,
  help: () => <P d="M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zm-.1-6.4h.01M9.6 9.3a2.6 2.6 0 1 1 3.3 2.4c-.7.3-1 .8-1 1.6v.4" />,
  arrow: () => <P d="M4 12h15m-6.5-6.5L19 12l-6.5 6.5" />,
  award: () => <P d="M12 14.5a5.8 5.8 0 1 0 0-11.6 5.8 5.8 0 0 0 0 11.6zm-3.1.6L7.2 21l4.8-2.6 4.8 2.6-1.7-5.9" />,
  briefcase: () => <P d="M3.5 8h17v11h-17zM9 8V6.2A1.7 1.7 0 0 1 10.7 4.5h2.6A1.7 1.7 0 0 1 15 6.2V8M3.5 13h17" />,
  scale: () => <P d="M12 4v13m-4.5 4h9M12 4 6.8 6.2M12 4l5.2 2.2M6.8 6.2 4.6 12a2.9 2.9 0 0 0 4.4 0L6.8 6.2zm10.4 0L15 12a2.9 2.9 0 0 0 4.4 0L17.2 6.2z" />,
  menu: () => <P d="M4 7h16M4 12h16M4 17h16" />,
};

export function categoryIcon(cat: string) {
  const c = cat.toLowerCase();
  if (c.includes("fintech")) return <Icon.chart />;
  if (c.includes("financ") || c.includes("insurance")) return c.includes("insurance") ? <Icon.shieldcheck /> : <Icon.finance />;
  if (c.includes("technology")) return <Icon.cpu />;
  if (c.includes("tech")) return <Icon.tech />;
  if (c.includes("e-commerce")) return <Icon.cart />;
  if (c.includes("retail")) return <Icon.retail />;
  if (c.includes("consumer") || c.includes("packaging")) return <Icon.box />;
  if (c.includes("logistic")) return <Icon.truck />;
  if (c.includes("manufactur")) return <Icon.factory />;
  if (c.includes("industrial") || c.includes("automation")) return <Icon.gear />;
  if (c.includes("aero") || c.includes("aviation")) return <Icon.plane />;
  if (c.includes("telecom")) return <Icon.tower />;
  if (c.includes("energ")) return <Icon.energy />;
  if (c.includes("utilit")) return <Icon.wrench />;
  if (c.includes("oil") || c.includes("gas")) return <Icon.drop />;
  if (c.includes("health")) return <Icon.health />;
  if (c.includes("biotech") || c.includes("pharma") || c.includes("chemical")) return <Icon.flask />;
  if (c.includes("food & beverage") || c === "beverage") return <Icon.cup />;
  if (c.includes("restaurant") || c.includes("food")) return <Icon.food />;
  if (c.includes("apparel")) return <Icon.shirt />;
  if (c.includes("luxury")) return <Icon.gem />;
  if (c.includes("entertainment")) return <Icon.film />;
  if (c.includes("hospitality")) return <Icon.bed />;
  if (c.includes("mining")) return <Icon.mountain />;
  if (c.includes("edtech") || c.includes("education")) return <Icon.book />;
  if (c.includes("construction")) return <Icon.helmet />;
  if (c.includes("agricultur")) return <Icon.sprout />;
  if (c.includes("fitness")) return <Icon.activity />;
  if (c.includes("auto")) return <Icon.auto />;
  if (c.includes("conglomerate")) return <Icon.building />;
  return <Icon.grid />;
}

/* ---------- Heritage Seal: Since 1992 · Tri-State Minority Yellow Pages ---------- */
export function HeritageSeal({ size = 92, className = "" }: { size?: number; className?: string }) {
  const raw = useId().replace(/[^a-zA-Z0-9]/g, "");
  const pid = `seal-ring-${raw}`;
  return (
    <svg viewBox="0 0 120 120" width={size} height={size} className={`seal ${className}`} role="img"
      aria-label="Heritage seal — Since 1992, Tri-State Minority Yellow Pages">
      <defs>
        <path id={pid} d="M60 13a47 47 0 1 1 0 94 47 47 0 1 1 0-94" fill="none" />
      </defs>
      <circle cx="60" cy="60" r="57.5" fill="none" stroke="currentColor" strokeWidth="1.6" />
      <circle cx="60" cy="60" r="36" fill="none" stroke="currentColor" strokeWidth="1.1" />
      <text className="seal-ring-text">
        <textPath href={`#${pid}`} textLength="293" lengthAdjust="spacingAndGlyphs">
          SINCE 1992 · TRI-STATE MINORITY YELLOW PAGES ·
        </textPath>
      </text>
      <path d="M60 41l3.4 7 7.6 1.1-5.5 5.3 1.3 7.6L60 58.4l-6.8 3.6 1.3-7.6L49 49.1 56.6 48 60 41z" fill="currentColor" />
      <path d="M45 72h30M45 78.5h30" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      <text x="60" y="93" textAnchor="middle" className="seal-tri-text">DE · NJ · PA</text>
    </svg>
  );
}

/* ---------- Founder Medallion: Bess Ball, in the Heritage Seal language ---------- */
export function FounderMedallion({ size = 320, className = "" }: { size?: number; className?: string }) {
  const raw = useId().replace(/[^a-zA-Z0-9]/g, "");
  const pid = `fm-ring-${raw}`;
  return (
    <div className={`founder-medallion ${className}`} style={{ maxWidth: size }} role="img"
      aria-label="Founder medallion — Bessie Woodbury “Bess” Ball, founder of the Tri-State Minority Yellow Pages, since 1992">
      <img className="fm-photo" src={BESS_FOUNDER_IMG}
        alt="Bessie Woodbury “Bess” Ball, founder, president and publisher of the Tri-State Minority Yellow Pages" />
      <svg viewBox="0 0 200 200" className="fm-ring" aria-hidden="true">
        <defs>
          <path id={pid} d="M100 12a88 88 0 1 1 0 176 88 88 0 1 1 0-176" fill="none" />
        </defs>
        <circle cx="100" cy="100" r="98" fill="none" stroke="var(--gold-dim)" strokeWidth="2" />
        <circle cx="100" cy="100" r="78.5" fill="none" stroke="var(--gold-dim)" strokeWidth="1.2" />
        <text className="fm-ring-text">
          <textPath href={`#${pid}`} textLength="550" lengthAdjust="spacingAndGlyphs">
            BESS BALL · FOUNDER · SINCE 1992 ·
          </textPath>
        </text>
      </svg>
    </div>
  );
}

/* ---------- The Ball Standard: the directory's earned-badge standard ---------- */
export function BallStandardBadge() {
  return (
    <span className="ball-standard">
      <svg viewBox="0 0 24 24" className="ic" aria-hidden="true">
        <circle cx="12" cy="10" r="6.2" fill="none" stroke="currentColor" strokeWidth="1.6" />
        <path d="M9.1 9.9l2.1 2.1 3.7-4" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M8.8 15.2 7.2 21l4.8-2.5L16.8 21l-1.6-5.8" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
      The Ball Standard
    </span>
  );
}

/* ---------- Listing card: honest by construction (no invented ratings/phones) ---------- */
export function ListingCard({ l }: { l: Listing }) {
  return (
    <article className="card">
      <div className="card-top">
        <div className="mono" aria-hidden="true">{monogram(l.name)}</div>
        <div className="card-id">
          <span className="card-cat">{categoryIcon(l.category)} {l.category}</span>
          <span className="card-reg">{l.id}</span>
        </div>
      </div>
      <h3 className="card-name">
        {l.source === "db" ? (
          <Link to={`/directory?q=${encodeURIComponent(l.name)}`}>{l.name}</Link>
        ) : (
          <Link to={`/business/${l.slug}`}>{l.name}</Link>
        )}
      </h3>
      <p className="card-loc"><Icon.pin /> {[l.city, l.state, l.country].filter(Boolean).join(", ")}</p>
      <div className="card-trust">
        {l.verified ? (
          <span className="badge-verified"><Icon.shield /> RealAIID Verified</span>
        ) : (
          <span className="badge-pending"><Icon.shield /> RealAIID — Not yet verified</span>
        )}
        <span className="integrity">Integrity Index <strong>—</strong></span>
      </div>
    </article>
  );
}

/* ---------- Header: ceremonial on desktop, slim on mobile ---------- */
export function Header() {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);
  return (
    <header className="site-header">
      <div className="header-inner">
        <Link to="/" className="brand" aria-label="Kin Yellow home">
          <Wordmark />
        </Link>
        <p className="legacy-line">The digital continuation of the Tri-State Minority Yellow Pages — Est. Philadelphia</p>
        <HeritageSeal size={56} className="header-seal" />
        <nav className="main-nav" aria-label="Main">
          <NavLink to="/directory">Directory</NavLink>
          <NavLink to="/contracting">Contracting</NavLink>
          <NavLink to="/kin-index">Kin Index</NavLink>
          <NavLink to="/tri-state">Tri-State Legacy</NavLink>
          <NavLink to="/advertise">Advertise</NavLink>
          <NavLink to="/profile">My Profile</NavLink>
        </nav>
        <Link to="/advertise" className="btn-listbiz">List Your Business</Link>
        <button type="button" className="menu-btn" aria-expanded={open}
          aria-controls="mobile-menu" aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((v) => !v)}>
          <Icon.menu />
        </button>
      </div>
      {open && (
        <nav className="mobile-menu" id="mobile-menu" aria-label="Mobile menu">
          <NavLink to="/directory" onClick={close}>Directory</NavLink>
          <NavLink to="/categories" onClick={close}>Categories</NavLink>
          <NavLink to="/contracting" onClick={close}>Contracting</NavLink>
          <NavLink to="/kin-index" onClick={close}>Kin Index</NavLink>
          <NavLink to="/tri-state" onClick={close}>Tri-State Legacy</NavLink>
          <NavLink to="/advertise" onClick={close}>Advertise</NavLink>
          <NavLink to="/faq" onClick={close}>Questions, Answered</NavLink>
          <NavLink to="/profile" onClick={close}>My Profile</NavLink>
          <Link to="/advertise" className="btn-listbiz menu-listbiz" onClick={close}>List Your Business</Link>
        </nav>
      )}
    </header>
  );
}

/* ---------- Mobile bottom tab bar ---------- */
export function TabBar() {
  const cls = ({ isActive }: { isActive: boolean }) => (isActive ? "tab active" : "tab");
  return (
    <nav className="tabbar" aria-label="Mobile">
      <NavLink to="/" className={cls} end><Icon.home /><span>Home</span></NavLink>
      <NavLink to="/directory" className={cls}><Icon.search /><span>Search</span></NavLink>
      <NavLink to="/categories" className={cls}><Icon.grid /><span>Categories</span></NavLink>
      <NavLink to="/kin-index" className={cls}><Icon.index /><span>Kin Index</span></NavLink>
      <NavLink to="/profile" className={cls}><Icon.user /><span>My Profile</span></NavLink>
    </nav>
  );
}

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-inner">
        <div className="footer-brand">
          <Wordmark compact />
          <HeritageSeal size={88} />
        </div>
        <p>
          Kin Yellow is the digital continuation of the <strong>Tri-State Minority Yellow Pages</strong>,
          founded in Philadelphia by Bessie Woodbury “Bess” Ball — ten print editions serving
          Delaware, New Jersey, and Pennsylvania. Kin Yellow is its eleventh edition — the first digital one. The directory is being rebuilt in the open.
        </p>
        <p className="footer-heritage">The digital revival of the print minority Yellow Pages.</p>
        <nav className="footer-nav" aria-label="Footer">
          <Link to="/directory">Directory</Link>
          <Link to="/categories">Categories</Link>
          <Link to="/contracting">Contracting</Link>
          <Link to="/kin-index">Kin Index</Link>
          <Link to="/tri-state">Tri-State Legacy</Link>
          <Link to="/advertise">Advertise</Link>
          <Link to="/faq">Questions, Answered</Link>
          <Link to="/profile">My Profile</Link>
        </nav>
        <p className="footer-fine">© 2026 Kin Yellow · A Tri-State Minority Yellow Pages continuation · Philadelphia, PA</p>
      </div>
    </footer>
  );
}
