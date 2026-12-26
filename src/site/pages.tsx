import { useMemo, useState } from "react";
import { Link, useNavigate, useParams, useSearchParams } from "react-router-dom";
import {
  LISTINGS, CATEGORIES, COUNTRIES, US_STATES,
  searchListings, byCategory, bySlug, monogram,
} from "./data";
import { ListingCard, Icon, categoryIcon } from "./ui";

/* ================================ HOME ================================ */
export function Home() {
  const nav = useNavigate();
  const [q, setQ] = useState("");
  const [w, setW] = useState("");
  const featured = useMemo(() => LISTINGS.slice(0, 6), []);
  const go = (e: React.FormEvent) => {
    e.preventDefault();
    nav(`/directory?q=${encodeURIComponent(q)}&w=${encodeURIComponent(w)}`);
  };
  return (
    <main>
      <section className="hero">
        <h1 className="hero-title">Find the businesses that built the community.</h1>
        <p className="hero-sub">
          Kin Yellow carries the Tri-State Minority Yellow Pages into the digital age —
          one verified directory for legacy businesses and the people who keep them.
        </p>
        <form className="hero-search" onSubmit={go} role="search">
          <label className="hs-field">
            <Icon.search />
            <input value={q} onChange={(e) => setQ(e.target.value)}
              placeholder="Search Legacies or the Web…" aria-label="Search businesses or categories" />
          </label>
          <label className="hs-field">
            <Icon.pin />
            <input value={w} onChange={(e) => setW(e.target.value)}
              placeholder="City, State, or Zip" aria-label="City, state, or zip" />
          </label>
          <button type="submit" className="btn-gold">Search</button>
        </form>
        <p className="hero-stats">
          {LISTINGS.length} listings · {CATEGORIES.length} categories · {COUNTRIES.length} countries · growing daily
        </p>
      </section>

      <section className="section">
        <div className="section-head">
          <h2>Browse by category</h2>
          <Link to="/directory" className="head-link">All categories →</Link>
        </div>
        <div className="tiles">
          {CATEGORIES.slice(0, 8).map((c) => (
            <Link key={c.name} to={`/directory?cat=${encodeURIComponent(c.name)}`} className="tile">
              {categoryIcon(c.name)}
              <span className="tile-name">{c.name}</span>
              <span className="tile-count">{c.count} listings</span>
            </Link>
          ))}
        </div>
      </section>

      <section className="section">
        <div className="section-head">
          <h2>In the directory now</h2>
          <Link to="/directory" className="head-link">Browse all {LISTINGS.length} →</Link>
        </div>
        <div className="cards">
          {featured.map((l) => <ListingCard key={l.id} l={l} />)}
        </div>
      </section>

      <section className="kinband">
        <div className="kinband-inner">
          <p className="band-kicker">The Kin Index</p>
          <h2>One index for the whole Kin network</h2>
          <p>
            MyAIKin, YourRealAIID, the Integrity Index, Persona Hub, Everward Tours and Graveyard™
            live under one roof — the Kin Index is where identity, trust and legacy meet the directory.
          </p>
          <Link to="/kin-index" className="btn-gold">Enter the Kin Index</Link>
        </div>
      </section>

      <section className="section legacy-strip">
        <p className="band-kicker">Tri-State 2.0</p>
        <h2>Built on a legacy that never actually ended</h2>
        <p>
          The Tri-State Minority Yellow Pages published eleven editions across Delaware, New Jersey
          and Pennsylvania under Bessie “Bess” Ball. The corporation behind it still stands — and
          Kin Yellow is its eleventh edition and first digital one, being rebuilt in the open: possession papers drawn,
          the Kin Yellow name being registered to the company, and the last edition's advertisers
          being brought home to the directory.
        </p>
        <Link to="/tri-state" className="head-link">Read the legacy — and where it's going →</Link>
      </section>
    </main>
  );
}

/* ============================== DIRECTORY ============================== */
export function Directory() {
  const [params, setParams] = useSearchParams();
  const q = params.get("q") || "";
  const w = params.get("w") || "";
  const cat = params.get("cat") || "";
  const verifiedOnly = params.get("v") === "1";
  const [qIn, setQIn] = useState(q);
  const [wIn, setWIn] = useState(w);

  const results = useMemo(() => {
    let r = cat ? byCategory(cat) : searchListings(q, w);
    if (cat && (q || w)) r = r.filter((l) => searchListings(q, w).includes(l));
    if (verifiedOnly) r = r.filter((l) => l.verified);
    return r;
  }, [q, w, cat, verifiedOnly]);

  const set = (patch: Record<string, string>) => {
    const next = new URLSearchParams(params);
    for (const [k, v] of Object.entries(patch)) v ? next.set(k, v) : next.delete(k);
    setParams(next);
  };

  return (
    <main className="section page">
      <h1 className="page-title">{cat || "Directory"}</h1>
      <form className="dir-search" onSubmit={(e) => { e.preventDefault(); set({ q: qIn, w: wIn }); }} role="search">
        <label className="hs-field"><Icon.search />
          <input value={qIn} onChange={(e) => setQIn(e.target.value)} placeholder="Search Legacies or the Web…" aria-label="Search" />
        </label>
        <label className="hs-field"><Icon.pin />
          <input value={wIn} onChange={(e) => setWIn(e.target.value)} placeholder="City, State, or Zip" aria-label="Where" />
        </label>
        <button className="btn-gold" type="submit">Search</button>
      </form>

      <div className="chips" role="group" aria-label="Categories">
        <button className={!cat ? "chip active" : "chip"} onClick={() => set({ cat: "" })}>All</button>
        {CATEGORIES.map((c) => (
          <button key={c.name} className={cat === c.name ? "chip active" : "chip"}
            onClick={() => set({ cat: c.name })}>{c.name} · {c.count}</button>
        ))}
      </div>

      <label className="vfilter">
        <input type="checkbox" checked={verifiedOnly}
          onChange={(e) => set({ v: e.target.checked ? "1" : "" })} />
        <Icon.shield /> Verified only — RealAIID Verified listings
      </label>

      <p className="result-count" role="status">
        {results.length} {results.length === 1 ? "listing" : "listings"}
        {verifiedOnly && results.length === 0 &&
          " — verification is rolling out now; listings appear here as their RealAIID verification completes."}
      </p>
      <div className="cards">
        {results.map((l) => <ListingCard key={l.id} l={l} />)}
      </div>
      {results.length === 0 && !verifiedOnly && (
        <p className="empty">No listings match yet. <Link to="/advertise">Add a business →</Link></p>
      )}

      <div className="browse-cols">
        <div>
          <h3>United States</h3>
          <ul className="plain-list">
            {US_STATES.slice(0, 12).map((s) => (
              <li key={s.name}><button className="textbtn" onClick={() => { setWIn(s.name); set({ w: s.name, cat: "" }); }}>{s.name}</button> · {s.count}</li>
            ))}
          </ul>
        </div>
        <div>
          <h3>Worldwide</h3>
          <ul className="plain-list">
            {COUNTRIES.map((c) => (
              <li key={c.name}><button className="textbtn" onClick={() => { setWIn(c.name); set({ w: c.name, cat: "" }); }}>{c.name}</button> · {c.count}</li>
            ))}
          </ul>
        </div>
      </div>
    </main>
  );
}

/* ============================ BUSINESS DETAIL ============================ */
export function BusinessDetail() {
  const { slug } = useParams();
  const l = slug ? bySlug(slug) : undefined;
  if (!l) return (
    <main className="section page"><h1 className="page-title">Listing not found</h1>
      <p className="empty"><Link to="/directory">Back to the directory →</Link></p></main>
  );
  const peers = byCategory(l.category).filter((x) => x.id !== l.id).slice(0, 3);
  return (
    <main className="section page">
      <p className="crumb"><Link to="/directory">Directory</Link> / {l.category} / {l.name}</p>
      <div className="detail-head">
        <div className="mono big" aria-hidden="true">{monogram(l.name)}</div>
        <div>
          <h1 className="page-title">{l.name}</h1>
          <p className="card-loc"><Icon.pin /> {[l.city, l.state, l.country].filter(Boolean).join(", ")}</p>
          <p className="card-reg">Registry {l.id} · {l.category}</p>
        </div>
      </div>
      <div className="trust-panel">
        {l.verified
          ? <p><span className="badge-verified"><Icon.shield /> RealAIID Verified</span></p>
          : <p><span className="badge-pending"><Icon.shield /> RealAIID — Not yet verified</span></p>}
        <p>Integrity Index <strong>—</strong> · Scores publish as verification and review data attach to a listing — never before.</p>
        <p className="claim-note">Is this your business? <Link to="/kinos-intake?type=claim">Claim this listing</Link> to complete
          the profile — phone, hours, photos and services appear as the owner supplies them.</p>
      </div>
      {peers.length > 0 && (
        <>
          <h2 className="sub-title">More in {l.category}</h2>
          <div className="cards">{peers.map((p) => <ListingCard key={p.id} l={p} />)}</div>
        </>
      )}
    </main>
  );
}

/* =============================== KIN INDEX =============================== */
const KIN_BRANDS = [
  { name: "MyAIKin", desc: "Your personal seat in the Kin network — one identity across every Kin property.", icon: <Icon.user /> },
  { name: "YourRealAIID", desc: "The identity layer: RealAIID verification for people and businesses, carried on every listing.", icon: <Icon.shield /> },
  { name: "Integrity Index", desc: "The directory's trust score — earned from verification and record, published only when the data supports it.", icon: <Icon.star /> },
  { name: "Persona Hub", desc: "Where verified personas and characters live — the Kin Pages community, searchable and front-page ready.", icon: <Icon.layers /> },
  { name: "Everward Tours", desc: "Guided journeys through legacy places and the businesses that anchor them.", icon: <Icon.globe /> },
  { name: "Graveyard™", desc: "A memorial registry — businesses and legacies that closed, preserved with their stories instead of erased.", icon: <Icon.index /> },
  { name: "KinOS Intake", desc: "Tell the directory what you need; KinOS routes the request to listed businesses for quotes.", icon: <Icon.quote /> },
];
export function KinIndex() {
  return (
    <main className="section page">
      <p className="band-kicker">The Kin Index</p>
      <h1 className="page-title">Every Kin brand, one index</h1>
      <p className="page-lede">The Kin Index is the hub above the directory — identity, trust, community and memory, in one place.</p>
      <div className="cards">
        {KIN_BRANDS.map((b) => (
          <article className="card" key={b.name}>
            <div className="card-top"><span className="brand-ic">{b.icon}</span></div>
            <h3 className="card-name">{b.name}</h3>
            <p className="brand-desc">{b.desc}</p>
          </article>
        ))}
      </div>
      <div className="intake-band">
        <h2>KinOS Intake</h2>
        <p>Need a service? Describe it once — KinOS carries the request to the listed businesses that can answer it.</p>
        <Link to="/kinos-intake" className="btn-gold">Start a request</Link>
      </div>
    </main>
  );
}

/* =============================== TRI-STATE =============================== */
export function TriState() {
  return (
    <main className="section page">
      <p className="band-kicker">Tri-State 2.0</p>
      <h1 className="page-title">The Tri-State Minority Yellow Pages, continued</h1>
      <div className="legacy-grid">
        <div>
          <h2 className="sub-title">The legacy</h2>
          <p>
            Tri-state Minority Yellow Pages, Inc. — a Pennsylvania corporation founded in Philadelphia —
            published the region's minority business directory under its president and publisher,
            <strong> Bessie Woodbury “Bess” Ball</strong> (1930–2023). Ten print editions served the
            tri-state of Delaware, New Jersey and Pennsylvania, and the Free Library of Philadelphia
            still catalogs the print directory today. Bess retired as publisher in 2007 — but the
            corporation was never dissolved. It stands, and its story continues here.
          </p>
          <h2 className="sub-title">Where the development is going</h2>
          <ol className="roadmap">
            <li><strong>Possession, on paper.</strong> The family's transfer documents are drawn — the company passes to Nehemiah M. Brown, Bess Ball's grandson, with the family's consent.</li>
            <li><strong>One company, one name.</strong> The corporation registers “Kin Yellow” as its trade name — the legacy company and the digital directory become one house.</li>
            <li><strong>The last edition comes home.</strong> The final print edition's advertisers are being loaded into this directory and welcomed back — the first revenue of the revival.</li>
            <li><strong>Verification rolls out.</strong> Every listing earns its RealAIID badge and Integrity Index from real records — the trust layer print could never carry.</li>
            <li><strong>The network reopens.</strong> The African American Chamber of Commerce of PA, NJ &amp; DE covers the same three states Bess served — the revival launches into the same footprint, with the same mission.</li>
          </ol>
        </div>
        <aside className="legacy-card">
          <img src="/bessballkinyellow.png" alt="Bessie Woodbury “Bess” Ball, founder and publisher of the Tri-State Minority Yellow Pages" />
          <p className="legacy-cap">Bessie Woodbury “Bess” Ball — Founder, President &amp; Publisher, Tri-State Minority Yellow Pages</p>
        </aside>
      </div>
    </main>
  );
}

/* =============================== ADVERTISE =============================== */
export function Advertise() {
  return (
    <main className="section page">
      <p className="band-kicker">For businesses</p>
      <h1 className="page-title">Be found where the legacy lives</h1>
      <p className="page-lede">
        A basic listing is free, forever. Paid placements put your business in front of the
        directory's searchers — and every paid tier includes the path to RealAIID verification.
      </p>
      <div className="cards tiers">
        <article className="card">
          <h3 className="card-name">Listed</h3>
          <p className="price">$0</p>
          <ul className="feat">
            <li><Icon.check /> Directory listing with category and location</li>
            <li><Icon.check /> Claim your listing and complete the profile</li>
            <li><Icon.check /> Eligible for RealAIID verification</li>
          </ul>
        </article>
        <article className="card featured-tier">
          <h3 className="card-name">Featured</h3>
          <p className="price">$49<span>/mo</span></p>
          <ul className="feat">
            <li><Icon.check /> Everything in Listed</li>
            <li><Icon.check /> Featured placement in your category and city</li>
            <li><Icon.check /> Priority in search results</li>
          </ul>
        </article>
        <article className="card">
          <h3 className="card-name">Kin Command</h3>
          <p className="price">$499<span>/mo</span></p>
          <ul className="feat">
            <li><Icon.check /> Everything in Featured</li>
            <li><Icon.check /> Front-page presence and category leadership</li>
            <li><Icon.check /> KinOS Intake routing priority</li>
          </ul>
        </article>
      </div>
      <p className="claim-note">
        Checkout opens with the directory's payment launch — listings and claims are being taken now,
        in order. <strong>Add or claim a business:</strong> start with the{" "}
        <Link to="/kinos-intake">KinOS Intake</Link>, and your place in line is held.
      </p>
    </main>
  );
}

/* ============================= KINOS INTAKE ============================= */
const INTAKE_TYPES: Record<string, { title: string; note: string }> = {
  claim: {
    title: "Claim a listing",
    note: "You arrived from a listing's claim link. Claiming is how a listing's profile gets completed — phone, hours, photos and services appear as the owner supplies them.",
  },
  advertiser: {
    title: "Advertise with Kin Yellow",
    note: "You arrived from the Advertise page. Paid placements put your business in front of the directory's searchers — and every paid tier includes the path to RealAIID verification.",
  },
  "legacy-2.0": {
    title: "Legacy 2.0 transfer",
    note: "You arrived through the legacy portal. The last print edition's advertisers are being loaded into this directory and welcomed back — see the Tri-State Legacy page for where the revival stands.",
  },
  registry: {
    title: "Add a business to the registry",
    note: "You arrived from a business profile. A basic listing is free, forever — directory listing with category and location, eligible for RealAIID verification.",
  },
};
export function KinOSIntake() {
  const [params] = useSearchParams();
  const kind = INTAKE_TYPES[params.get("type") || ""];
  return (
    <main className="section page">
      <p className="band-kicker">KinOS Intake · The Kin Index</p>
      <h1 className="page-title">Tell the directory what you need</h1>
      <p className="page-lede">
        KinOS Intake is where requests enter the Kin network: tell the directory what you need,
        and KinOS routes the request to listed businesses for quotes. It is also where businesses
        are added and listings are claimed.
      </p>
      {kind && (
        <div className="intake-band">
          <h2>{kind.title}</h2>
          <p>{kind.note}</p>
        </div>
      )}
      <div className="cards">
        <article className="card">
          <div className="card-top"><span className="brand-ic"><Icon.quote /></span></div>
          <h3 className="card-name">Request a service</h3>
          <p className="brand-desc">
            Need a service? Describe it once — KinOS carries the request to the listed businesses
            that can answer it. Until intake opens, the working route is the directory itself:
            search by category, city, state or country and open the listing you need.
          </p>
          <p><Link to="/directory" className="head-link">Browse the directory →</Link></p>
        </article>
        <article className="card">
          <div className="card-top"><span className="brand-ic"><Icon.shield /></span></div>
          <h3 className="card-name">Add or claim a business</h3>
          <p className="brand-desc">
            A basic listing is free, forever. Claim your listing and complete the profile —
            phone, hours, photos and services appear as the owner supplies them — and every
            listing is eligible for RealAIID verification. Listings show
            “RealAIID — Not yet verified” and an Integrity Index of — until verification
            completes; scores publish only when the data supports them, never before.
          </p>
          <p><Link to="/advertise" className="head-link">See listing options →</Link></p>
        </article>
        <article className="card">
          <div className="card-top"><span className="brand-ic"><Icon.star /></span></div>
          <h3 className="card-name">Advertise</h3>
          <p className="brand-desc">
            Paid placements put your business in front of the directory's searchers — Featured
            placement in your category and city, or front-page presence and KinOS Intake routing
            priority with Kin Command.
          </p>
          <p><Link to="/advertise" className="head-link">See the tiers →</Link></p>
        </article>
      </div>
      <div className="trust-panel">
        <p>
          <strong>Where intake stands:</strong> intake submission opens with the Kin platform
          launch — the same launch that brings member accounts and the directory's payment
          checkout. Listings and claims are being taken now, in order, and your place in line
          is held. In the meantime the directory is fully open: searching and browsing need
          no account, today.
        </p>
        <p>
          <Link to="/kin-index" className="head-link">Back to the Kin Index →</Link>{" · "}
          <Link to="/tri-state" className="head-link">Read the Tri-State legacy →</Link>
        </p>
      </div>
    </main>
  );
}

/* =============================== PROFILE =============================== */
export function Profile() {
  return (
    <main className="section page">
      <p className="band-kicker">My Profile</p>
      <h1 className="page-title">Your seat in the Kin network</h1>
      <p className="page-lede">
        Member accounts arrive with the Kin platform launch — one sign-in across Kin Yellow,
        the Kin Index and every Kin property, with your RealAIID identity at the center.
        Directory searching and browsing are open to everyone, today, with no account.
      </p>
      <Link to="/directory" className="btn-gold">Browse the directory</Link>
    </main>
  );
}
