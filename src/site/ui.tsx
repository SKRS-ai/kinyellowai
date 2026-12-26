import { Link, NavLink } from "react-router-dom";
import type { Listing } from "./data";
import { monogram } from "./data";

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
};

export function categoryIcon(cat: string) {
  const c = cat.toLowerCase();
  if (c.includes("financ")) return <Icon.finance />;
  if (c.includes("tech") || c.includes("e-commerce")) return <Icon.tech />;
  if (c.includes("energ") || c.includes("utilit")) return <Icon.energy />;
  if (c.includes("health")) return <Icon.health />;
  if (c.includes("retail")) return <Icon.retail />;
  if (c.includes("auto") || c.includes("aero")) return <Icon.auto />;
  if (c.includes("restaurant") || c.includes("food")) return <Icon.food />;
  return <Icon.grid />;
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
        <Link to={`/business/${l.slug}`}>{l.name}</Link>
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
  return (
    <header className="site-header">
      <div className="header-inner">
        <Link to="/" className="brand" aria-label="Kin Yellow home">
          <Wordmark />
        </Link>
        <p className="legacy-line">The digital continuation of the Tri-State Minority Yellow Pages — Est. Philadelphia</p>
        <nav className="main-nav" aria-label="Main">
          <NavLink to="/directory">Directory</NavLink>
          <NavLink to="/kin-index">Kin Index</NavLink>
          <NavLink to="/tri-state">Tri-State Legacy</NavLink>
          <NavLink to="/advertise">Advertise</NavLink>
          <NavLink to="/profile">My Profile</NavLink>
        </nav>
      </div>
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
      <NavLink to="/directory" className={cls}><Icon.grid /><span>Categories</span></NavLink>
      <NavLink to="/kin-index" className={cls}><Icon.index /><span>Kin Index</span></NavLink>
      <NavLink to="/profile" className={cls}><Icon.user /><span>My Profile</span></NavLink>
    </nav>
  );
}

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-inner">
        <Wordmark compact />
        <p>
          Kin Yellow is the digital continuation of the <strong>Tri-State Minority Yellow Pages</strong>,
          founded in Philadelphia by Bessie Woodbury “Bess” Ball — ten print editions serving
          Delaware, New Jersey, and Pennsylvania. Kin Yellow is its eleventh edition — the first digital one. The directory is being rebuilt in the open.
        </p>
        <nav className="footer-nav" aria-label="Footer">
          <Link to="/directory">Directory</Link>
          <Link to="/kin-index">Kin Index</Link>
          <Link to="/tri-state">Tri-State Legacy</Link>
          <Link to="/advertise">Advertise</Link>
          <Link to="/profile">My Profile</Link>
        </nav>
        <p className="footer-fine">© 2026 Kin Yellow · A Tri-State Minority Yellow Pages continuation · Philadelphia, PA</p>
      </div>
    </footer>
  );
}
