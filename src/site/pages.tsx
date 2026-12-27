import { useMemo, useState } from "react";
import { Link, useNavigate, useParams, useSearchParams } from "react-router-dom";
import {
  LISTINGS, CATEGORIES, COUNTRIES, US_STATES,
  searchListings, byCategory, bySlug, monogram,
  NICHE_GROUPS, NICHE_LISTINGS, NICHE_COUNTRIES, nicheListings, featuredThisWeek,
} from "./data";
import { ListingCard, Icon, categoryIcon, BallStandardBadge, FounderMedallion } from "./ui";
import { SCENE_MACHINERY, SCENE_WAREHOUSE, SCENE_CAFE_OWNER } from "./scenes";
import { useDbListings } from "./db";

/* Section-head icon chip — the Chip & Seal language: a gold-line icon in a
   pale-gold chip naming the job of the section it heads. */
export function HeadIc({ children }: { children: React.ReactNode }) {
  return <span className="head-ic" aria-hidden="true">{children}</span>;
}

/* ============================ THE PULSE (feed) ============================ */
/* Every figure below is computed from src/data/listings.json — nothing invented. */
function Pulse() {
  const newest = useMemo(
    () => [...LISTINGS].sort((a, b) => b.id.localeCompare(a.id)).slice(0, 8),
    []
  );
  const items = [
    `${LISTINGS.length} businesses in the directory`,
    `${CATEGORIES.length} categories`,
    `${COUNTRIES.length} countries — and counting`,
    `${CATEGORIES[0].name} leads with ${CATEGORIES[0].count} listings`,
    ...newest.map(
      (l) => `Just added · ${l.name} — ${l.category}, ${[l.city, l.state, l.country].filter(Boolean).join(", ")}`
    ),
  ];
  const row = (dup: boolean) => (
    <div className="pulse-row" aria-hidden={dup || undefined}>
      {items.map((t, i) => (
        <span className="pulse-item" key={i}><Icon.star />{t}</span>
      ))}
    </div>
  );
  return (
    <section className="pulse" aria-label="The Pulse — live directory figures">
      <span className="pulse-label">The Pulse</span>
      <div className="pulse-viewport">
        <div className="pulse-track">{row(false)}{row(true)}</div>
      </div>
    </section>
  );
}

/* ====================== FACES OF THE DIRECTORY ====================== */
const FACES = [
  {
    img: "/assets/faces/bakery-owner.webp",
    alt: "A bakery owner standing in her shop at dawn, shelves of fresh bread behind her",
    trade: "The Baker",
    line: "First in before dawn — the ovens, the shelves, the whole neighborhood, all before the street wakes.",
  },
  {
    img: "/assets/faces/contractor.webp",
    alt: "A general contractor on a construction site at golden hour, blueprints under his arm",
    trade: "The Builder",
    line: "Blueprints under one arm and a skyline rising behind him — legacy measured in structures.",
  },
  {
    img: "/assets/faces/barber-owner.webp",
    alt: "A barbershop owner in his shop, clippers in hand, leather chairs behind him",
    trade: "The Barber",
    line: "The chair is a landmark. Generations have sat in it — and told it everything.",
  },
];
function Faces() {
  return (
    <section className="section">
      <div className="section-head">
        <h2><HeadIc><Icon.user /></HeadIc> Faces of the Directory</h2>
        <Link to="/kinos-intake?type=claim" className="head-link">Claim your spotlight →</Link>
      </div>
      <p className="page-lede">
        Every listing in this directory is a person first — an owner who signs the lease, works the
        counter and carries the name. Faces of the Directory is the spotlight series for those
        owners. Seats rotate to listed businesses as owners claim their listings, starting with
        the first cohort.
      </p>
      <div className="faces">
        {FACES.map((f) => (
          <figure className="face-card" key={f.trade}>
            <img src={f.img} alt={f.alt} loading="lazy" />
            <figcaption>
              <span className="face-trade">{f.trade}</span>
              <p className="face-line">{f.line}</p>
            </figcaption>
          </figure>
        ))}
      </div>
      <p className="faces-note">
        Series portraits are illustrative. Spotlights feature real listed businesses as they
        claim their pages — <Link to="/advertise">see how listing and claiming work</Link>.
      </p>
    </section>
  );
}

/* ========================= JUST VERIFIED (feed) ========================= */
function JustVerified() {
  const verifiedCount = LISTINGS.filter((l) => l.verified).length;
  return (
    <section className="section">
      <div className="jv-panel">
        <p className="band-kicker">Just Verified · The Trust Layer</p>
        <h2>Listed is easy. <span className="gold">Verified is Kin.</span></h2>
        <p className="jv-lede">
          Any directory can list a name. Kin Yellow is the directory where a listing is proven
          real — checked against real records before it ever carries a badge.
        </p>
        <div className="jv-pillars">
          <div className="jv-pillar">
            <h3><Icon.shield /> RealAIID Verified</h3>
            <p>The business's identity is verified against real records. Until that check
              completes, the listing says so — plainly: “Not yet verified.”</p>
          </div>
          <div className="jv-pillar">
            <h3><Icon.star /> Integrity Index</h3>
            <p>The directory's trust score, earned from verification and record. A score
              publishes only when the data supports it — never before, never invented.</p>
          </div>
          <div className="jv-pillar">
            <h3><BallStandardBadge /></h3>
            <p>Named for founder Bess Ball, the Ball Standard is the bar every badge is
              measured against: earned, never bought, never assumed. It is presented as the
              directory's standard — a listing carries it only through completed verification.</p>
          </div>
        </div>
        <div className="jv-status" role="status">
          {verifiedCount === 0 ? (
            <p><strong>Where it stands today:</strong> verification is rolling out now, and no
              listing carries the badge yet — the first cohort is in records review. A business
              appears here the moment its verification completes. That pause is the point: the
              badge has to mean something.</p>
          ) : (
            <p><strong>Where it stands today:</strong> {verifiedCount}{" "}
              {verifiedCount === 1 ? "listing has" : "listings have"} completed RealAIID
              verification and carry the badge — each one checked against real records.</p>
          )}
        </div>
        <div className="jv-ctas">
          <Link to="/kinos-intake?type=claim" className="btn-gold">Claim your listing — join the first cohort</Link>
          <Link to="/directory?v=1" className="btn-ghost">See verified listings</Link>
        </div>
      </div>
    </section>
  );
}

/* =================== LEGACY BUSINESS OF THE WEEK (feed) =================== */
function LegacyWeek() {
  return (
    <section className="section">
      <div className="section-head">
        <h2>Legacy Business of the Week</h2>
        <span className="head-note">The returning-legacies spotlight</span>
      </div>
      <div className="legacy-grid">
        <div>
          <p className="band-kicker">This week's seat · The Founder</p>
          <h3 className="spot-name">Bessie Woodbury “Bess” Ball — Tri-State Minority Yellow Pages</h3>
          <p>
            Every directory has a first page. Ours is hers. In 1992, in Philadelphia, Bess Ball
            founded the Tri-State Minority Yellow Pages — and as its president and publisher she
            put ten print editions of the region's minority business directory into the hands of
            Delaware, New Jersey and Pennsylvania. She retired as publisher in 2007 — but the
            corporation was never dissolved, and the Free Library of Philadelphia still catalogs
            the print directory today.
          </p>
          <p>
            This seat belongs to the directory's returning legacy businesses. As the last
            edition's advertisers are loaded in and welcomed home, they take this spotlight in
            turn — the first revenue of the revival, and its first faces.
          </p>
          <Link to="/tri-state" className="head-link">Read the full legacy →</Link>
        </div>
        <aside className="legacy-card">
          <FounderMedallion />
          <p className="legacy-cap">Bessie Woodbury “Bess” Ball — Founder, President &amp; Publisher, Tri-State Minority Yellow Pages · Est. 1992</p>
        </aside>
      </div>
    </section>
  );
}

/* ====================== CONTRACTS NEAR YOU (feed) ====================== */
/* Verified public solicitations — title, agency, reference and close date ONLY,
   drawn from the public-solicitation records in
   ~/workspace/goals/bid-deal-research-and-dashboard/files/ (per-deal analyses:
   bid-deal-nps-compact-tractor-140pp027q0059, bid-deal-fws-union-slough-tiller-140ff027q0114,
   cowlitz-tribe-ev-charging-installation-ridgefield-vancouver-679,
   philaport-26-160-1-masonry-concrete, dhs-sbir-271-human-digital-twins-dhs271-001).
   No internal bench, pricing or strategy data appears here. */
const CONTRACTS = [
  { title: "Compact Tractor (Ventrac 4520N) — Gateway Arch National Park", agency: "National Park Service", ref: "140PP027Q0059", closes: "Dec 30, 2026" },
  { title: "Rotary Tiller — Union Slough National Wildlife Refuge", agency: "U.S. Fish & Wildlife Service", ref: "140FF027Q0114", closes: "Jan 6, 2027" },
  { title: "EV Charging Installation — Ridgefield & Vancouver", agency: "Cowlitz Indian Tribe", ref: "RFP #679", closes: "Jan 6, 2027" },
  { title: "On-Call Masonry & Concrete Investigation and Repair Services", agency: "PhilaPort — Philadelphia Regional Port Authority", ref: "IFB 26-160-1", closes: "Jan 12, 2027" },
  { title: "SBIR 27.1 — Human Digital Twins Verification (Topic DHS271-001)", agency: "U.S. Department of Homeland Security, Science & Technology", ref: "DHSSBIRFY27", closes: "Jan 20, 2027" },
];
function Contracts() {
  return (
    <section className="section">
      <div className="section-head">
        <h2><HeadIc><Icon.briefcase /></HeadIc> Contracts Near You</h2>
        <span className="head-note">Opportunities for businesses like yours</span>
      </div>
      <p className="page-lede">
        Real public opportunities, open now — equipment, installation, construction and
        innovation work of the kind the businesses listed here win. A directory that brings
        you work, not just calls.
      </p>
      <div className="contracts-rail">
        {CONTRACTS.map((c) => (
          <article className="contract-card" key={c.ref}>
            <span className="contract-ref">{c.ref}</span>
            <h3 className="contract-title">{c.title}</h3>
            <p className="contract-agency">{c.agency}</p>
            <p className="contract-closes"><Icon.pin /> Closes {c.closes}</p>
          </article>
        ))}
      </div>
      <p className="source-note">
        Opportunities drawn from public solicitations tracked in Solomon Kin LLC's bid
        research, December 2026. Always confirm the full details on the issuing agency's
        official portal before responding.
      </p>
    </section>
  );
}

/* ================= THE FOCUS BAND (homepage) =================
   Neo's niche decision (Dec 27, 2026): Kin Yellow's sharp focus is heavy
   machinery + government contracting, alongside local business of every kind.
   Every figure below is computed from listings.json. */
function FocusBand() {
  return (
    <section className="kinband">
      <div className="kinband-inner">
        <p className="band-kicker">The Kin Yellow Focus</p>
        <h2>Heavy Machinery &amp; Government Contracting — <span className="gold">and every local business that keeps them running</span></h2>
        <p>
          This is the directory's sharp edge: equipment dealers, rental houses, contractors and
          suppliers, gathered in one place where government buyers and prime contractors find
          capacity — worldwide. Local business of every kind stands right beside it, exactly as
          it did in Bess Ball's print editions. Ad space runs on both sides of that house:
          the storefront on Main Street and the contracting partner on the bid.
        </p>
        <p className="band-stats">
          {NICHE_LISTINGS.length} focus listings · {NICHE_GROUPS.length} focus groups · {NICHE_COUNTRIES} countries
        </p>
        <div className="band-actions">
          <Link to="/contracting" className="btn-gold">Enter the focus hub</Link>
          <Link to="/advertise" className="btn-ghost">Advertise on either side</Link>
        </div>
      </div>
    </section>
  );
}

/* ==================== TRENDING BUSINESS (feed) ====================
   The directory carries no traffic signal yet, so this rail is labeled for
   what it is: a weekly rotation — six listings take the spotlight each week,
   in turn, selected by the calendar and never bought. */
function Trending() {
  const picks = useMemo(() => featuredThisWeek(6), []);
  return (
    <section className="section">
      <div className="section-head">
        <h2><HeadIc><Icon.chart /></HeadIc> Trending Business</h2>
        <span className="head-note">Featured this week</span>
      </div>
      <p className="page-lede">
        Six listings take the spotlight each week, in turn — a rotation by the calendar, so
        every business in the directory gets its week in front of Kin Yellow's readers.
        The rotation is never bought and never ranked by payment.
      </p>
      <div className="cards">
        {picks.map((l) => <ListingCard key={l.id} l={l} />)}
      </div>
    </section>
  );
}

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
      <section className="hero-band">
        <div className="hero">
          <div className="hero-grid">
            <div className="hero-main">
              <h1 className="hero-title">Find the businesses that <span className="gold-phrase">built the community.</span></h1>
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
                <button type="submit" className="btn-gold">Find</button>
              </form>
              <div className="hero-chips">
                <span className="chips-label">Popular</span>
                {CATEGORIES.slice(0, 5).map((c) => (
                  <Link key={c.name} to={`/directory?cat=${encodeURIComponent(c.name)}`} className="pop-chip">{c.name}</Link>
                ))}
              </div>
              <p className="hero-stats">
                {LISTINGS.length} listings · {CATEGORIES.length} categories · {COUNTRIES.length} countries · Since 1992
              </p>
            </div>
            <figure className="hero-portrait">
              <img src={FACES[0].img} alt={FACES[0].alt} />
              <figcaption>Faces of the Directory — the owners behind the listings.</figcaption>
            </figure>
          </div>
        </div>
      </section>

      <Pulse />

      <FocusBand />

      <section className="section">
        <div className="section-head">
          <h2><HeadIc><Icon.grid /></HeadIc> Browse by category</h2>
          <Link to="/categories" className="head-link">All categories →</Link>
        </div>
        <div className="tiles">
          {CATEGORIES.slice(0, 8).map((c) => (
            <Link key={c.name} to={`/directory?cat=${encodeURIComponent(c.name)}`} className="tile">
              <span className="tile-chip">{categoryIcon(c.name)}</span>
              <span className="tile-name">{c.name}</span>
              <span className="tile-count">{c.count} listings</span>
            </Link>
          ))}
        </div>
      </section>

      <section className="section">
        <div className="section-head">
          <h2><HeadIc><Icon.index /></HeadIc> In the directory now</h2>
          <Link to="/directory" className="head-link">Browse all {LISTINGS.length} →</Link>
        </div>
        <div className="cards">
          {featured.map((l) => <ListingCard key={l.id} l={l} />)}
        </div>
      </section>

      <Trending />

      <Faces />

      <JustVerified />

      <LegacyWeek />

      <Contracts />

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
          The Tri-State Minority Yellow Pages published ten print editions across Delaware, New Jersey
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

  /* The live layer: rows from the directory's own database (Supabase
     `businesses`, via db.ts) merge under the bundled registry the moment
     the database answers. Until it does, the bundled 169 stand alone. */
  const dbRows = useDbListings();
  const pool = useMemo(() => {
    if (!dbRows || dbRows.length === 0) return LISTINGS;
    const known = new Set(LISTINGS.map((l) => l.name.toLowerCase()));
    return [...LISTINGS, ...dbRows.filter((r) => !known.has(r.name.toLowerCase()))];
  }, [dbRows]);

  const results = useMemo(() => {
    const needle = q.trim().toLowerCase();
    const place = w.trim().toLowerCase();
    const matches = (l: (typeof pool)[number]) => {
      const inQ = !needle || l.name.toLowerCase().includes(needle) || l.category.toLowerCase().includes(needle);
      const inW = !place || l.city.toLowerCase().includes(place) || l.state.toLowerCase().includes(place) || l.country.toLowerCase().includes(place);
      return inQ && inW;
    };
    let r = cat ? pool.filter((l) => l.category === cat) : pool.filter(matches);
    if (cat && (q || w)) r = r.filter(matches);
    if (verifiedOnly) r = r.filter((l) => l.verified);
    return r;
  }, [pool, q, w, cat, verifiedOnly]);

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
        {dbRows && dbRows.length > 0 &&
          ` · ${dbRows.length} from the live database`}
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
      <p className="band-kicker">Tri-State 2.0 · The Founder's Page</p>
      <h1 className="page-title">Built by Bess Ball. Carried forward in her name.</h1>
      <div className="legacy-grid">
        <div>
          <h2 className="sub-title">The founder</h2>
          <p>
            In 1992, in Philadelphia, <strong>Bessie Woodbury “Bess” Ball</strong> (1930–2023) built
            the book this directory stands on. As founder, president and publisher of Tri-State
            Minority Yellow Pages, Inc., she put the region's minority businesses into print — and
            into the hands of customers across Delaware, New Jersey and Pennsylvania. Ten print
            editions, 1992 to 2007, carried businesses the mainstream directories overlooked, and
            the Free Library of Philadelphia still catalogs her directory today. This is not a
            memorial to something finished. It is the foundation of something standing.
          </p>
          <h2 className="sub-title">The standard she set</h2>
          <p>
            Bess Ball's name stands for more than the masthead. The <strong>Ball Standard</strong> —
            this directory's mark of a listing proven real — carries her name because she set the
            bar first: a business in her pages was a business that stood behind its name. The
            standard is earned, never bought — in her editions, and in this one. Every verified
            badge Kin Yellow awards is measured against the standard she set in print.
          </p>
          <h2 className="sub-title">The eleventh edition</h2>
          <p>
            Bess retired as publisher in 2007, but the company she founded was never dissolved —
            the corporation stands today. <strong>Kin Yellow is its eleventh edition and its first
            digital one:</strong> the same house, the same mission, rebuilt for the web. What she
            founded in print, her family now carries forward — with pride, and in her name.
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
          <FounderMedallion />
          <p className="legacy-cap">Bessie Woodbury “Bess” Ball — Founder, President &amp; Publisher, Tri-State Minority Yellow Pages · Est. 1992</p>
        </aside>
      </div>
    </main>
  );
}

/* ==================== THE FOCUS HUB (/contracting) ====================
   The directory's sharp focus as its own page: heavy machinery + government
   contracting. Only real listings from listings.json appear here — grouped
   under the focus groups defined in data.ts, counts computed. */
export function Contracting() {
  return (
    <main>
      <section className="section page">
        <p className="band-kicker">The Kin Yellow Focus</p>
        <h1 className="page-title">Heavy Machinery &amp; Government Contracting</h1>
        <p className="page-lede">
          The place government buyers and prime contractors find capacity. Equipment dealers,
          rental houses, contractors and suppliers — listed in one directory, worldwide, with
          every listing's verification status shown plainly. This hub is the directory's sharp
          focus; the local businesses of the full directory stand behind it, because the
          companies here run on the same streets Bess Ball's advertisers did.
        </p>
        <p className="result-count" role="status">
          {NICHE_LISTINGS.length} listings in the focus · {NICHE_COUNTRIES} countries ·{" "}
          {LISTINGS.length} listings across the full directory
        </p>
        <div className="band-actions">
          <Link to="/advertise" className="btn-gold">Take the Contractor Spotlight</Link>
          <Link to="/directory" className="btn-ghost btn-ghost-paper">Browse the full directory</Link>
        </div>
        <figure className="scene-figure">
          <img src={SCENE_MACHINERY} alt="A heavy equipment yard at golden hour — a row of yellow forklifts and a compact excavator lined up on gravel under a dusk sky" loading="lazy" />
          <figcaption>A scene of the trade — the equipment yard at golden hour. Scenes of the trades illustrate this hub; the listings below are the directory's real businesses.</figcaption>
        </figure>
      </section>

      {NICHE_GROUPS.map((g) => {
        const rows = nicheListings(g);
        const gIcon = g.name.startsWith("Heavy") ? <Icon.gear /> : g.name.startsWith("Energy") ? <Icon.energy /> : <Icon.helmet />;
        return (
          <section className="section" key={g.name}>
            <div className="section-head">
              <h2><HeadIc>{gIcon}</HeadIc> {g.name}</h2>
              <span className="head-note">{rows.length} {rows.length === 1 ? "listing" : "listings"}</span>
            </div>
            <p className="page-lede">{g.blurb}</p>
            <div className="cards">
              {rows.map((l) => <ListingCard key={l.id} l={l} />)}
            </div>
          </section>
        );
      })}

      <Contracts />

      <section className="section">
        <div className="section-head">
          <h2>One network, every side of the work</h2>
        </div>
        <p className="page-lede">
          Kin Yellow is one house in the Kin network. The contracting side is anchored by
          Solomon Kin LLC — heavy machinery, government contracting and the Philadelphia
          flagship program — and Solomon Kin Construction. Businesses listed here are seen
          across that network as cross-network placements open.
        </p>
        <figure className="scene-figure">
          <img src={SCENE_WAREHOUSE} alt="Inside a bright warehouse — a forklift operator moving a pallet of boxes while a colleague checks a tablet" loading="lazy" />
          <figcaption>A scene of the trade — warehouse crews keep the contracts moving.</figcaption>
        </figure>
        <div className="net-links">
          <a className="net-link" href="https://solomonkinllc.com" target="_blank" rel="noreferrer">Solomon Kin LLC — corporate parent</a>
          <a className="net-link" href="https://solomonkinconstruction.com" target="_blank" rel="noreferrer">Solomon Kin Construction</a>
          <Link className="net-link" to="/tri-state">The Tri-State legacy behind this directory</Link>
        </div>
      </section>

      <section className="kinband">
        <div className="kinband-inner">
          <p className="band-kicker">For contracting partners &amp; suppliers</p>
          <h2>Run capacity? Stand where the buyers look.</h2>
          <p>
            The Contractor Spotlight puts a contracting business at the front of this hub —
            in front of the buyers, primes and partners who work this side of the directory.
          </p>
          <div className="band-actions">
            <Link to="/advertise" className="btn-gold">See the Contractor Spotlight</Link>
          </div>
        </div>
      </section>
    </main>
  );
}

/* =============================== ADVERTISE =============================== */
export function Advertise() {
  return (
    <main className="section page">
      <p className="band-kicker">For businesses</p>
      <h1 className="page-title">Be found where the legacy lives</h1>
      <div className="advertise-intro">
        <p className="page-lede">
          A basic listing is free, forever. Paid placements put your business in front of the
          directory's searchers — and every paid tier includes the path to RealAIID verification.
          Ad space runs on both sides of this house: local businesses of every kind, and the
          contracting partners and suppliers of the directory's heavy machinery &amp; government
          contracting focus — in the Tri-State and worldwide.
        </p>
        <figure className="scene-figure side">
          <img src={SCENE_CAFE_OWNER} alt="A café owner standing behind her counter, arms folded, espresso machine and shelves of cups behind her" loading="lazy" />
          <figcaption>A scene of the trade — the owner behind the counter is who a listing stands for.</figcaption>
        </figure>
      </div>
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
          <span className="tier-ribbon">Featured</span>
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
      <h2 className="sub-title">For contracting partners &amp; suppliers</h2>
      <p className="page-lede">
        The contracting side of the house: the firms government buyers and prime contractors
        come to this directory to find. The Spotlight is the proposed flagship placement of
        the <Link to="/contracting">Heavy Machinery &amp; Government Contracting hub</Link>.
      </p>
      <div className="cards tiers">
        <article className="card featured-tier">
          <span className="tier-ribbon">Proposed</span>
          <h3 className="card-name">Contractor Spotlight</h3>
          <p className="price price-tbd">Pricing at payment launch</p>
          <ul className="feat">
            <li><Icon.check /> Showcase placement in the Heavy Machinery &amp; Government Contracting hub</li>
            <li><Icon.check /> Rotation at the front of your focus group, in front of buyers and primes</li>
            <li><Icon.check /> Cross-network presence across the Kin properties as network placements open</li>
            <li><Icon.check /> Path to RealAIID verification included</li>
          </ul>
          <p className="proposed-note">
            A proposed tier: its final price is set at the directory's payment launch, and
            checkout opens at launch — straight to payment, the same as every tier above.
            Until then, places in line are held in order.
          </p>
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

/* ============================= CATEGORIES =============================
   The full category index — every category in the directory with its
   gold-line icon and its real, computed count. This is the page the
   mobile "Categories" tab has always promised. */
export function Categories() {
  return (
    <main className="section page">
      <p className="band-kicker">The Directory · A–Z of the trades</p>
      <h1 className="page-title">Every category in the directory</h1>
      <p className="page-lede">
        {CATEGORIES.length} categories, {LISTINGS.length} listings — each tile opens the
        directory filtered to that category. The directory's sharp focus — heavy machinery
        and government contracting — has its own hub:{" "}
        <Link to="/contracting">enter the focus hub</Link>.
      </p>
      <div className="tiles big">
        {CATEGORIES.map((c) => (
          <Link key={c.name} to={`/directory?cat=${encodeURIComponent(c.name)}`} className="tile">
            <span className="tile-chip">{categoryIcon(c.name)}</span>
            <span className="tile-name">{c.name}</span>
            <span className="tile-count">{c.count} {c.count === 1 ? "listing" : "listings"}</span>
          </Link>
        ))}
      </div>
      <h2 className="sub-title">Browse by place</h2>
      <div className="browse-cols">
        <div>
          <h3>United States</h3>
          <ul className="plain-list">
            {US_STATES.map((s) => (
              <li key={s.name}><Link to={`/directory?w=${encodeURIComponent(s.name)}`}>{s.name}</Link> · {s.count}</li>
            ))}
          </ul>
        </div>
        <div>
          <h3>Worldwide</h3>
          <ul className="plain-list">
            {COUNTRIES.map((c) => (
              <li key={c.name}><Link to={`/directory?w=${encodeURIComponent(c.name)}`}>{c.name}</Link> · {c.count}</li>
            ))}
          </ul>
        </div>
      </div>
    </main>
  );
}

/* ================================ FAQ ================================
   Questions, answered — every answer drawn from the directory's own
   published facts. Nothing here promises what the site does not do. */
const FAQ_ITEMS: { icon: React.ReactNode; q: string; a: React.ReactNode }[] = [
  {
    icon: <Icon.book />,
    q: "What is Kin Yellow?",
    a: (
      <p>Kin Yellow is the digital continuation of the <strong>Tri-State Minority Yellow
        Pages</strong> — the business directory Bessie Woodbury “Bess” Ball founded in
        Philadelphia in 1992 and published in ten print editions across Delaware, New Jersey
        and Pennsylvania. Kin Yellow is its eleventh edition, and its first digital one.</p>
    ),
  },
  {
    icon: <Icon.check />,
    q: "Is a listing really free?",
    a: (
      <p>Yes. A basic listing — directory listing with category and location, a claimable
        profile, and eligibility for RealAIID verification — is <strong>$0, forever</strong>.
        Paid tiers exist for placement: Featured at $49/mo and Kin Command at $499/mo, and
        the proposed Contractor Spotlight for the contracting hub, priced at payment launch.
        Checkout opens with the directory's payment launch; listings and claims are being
        taken now, in order.</p>
    ),
  },
  {
    icon: <Icon.user />,
    q: "How do I claim my business?",
    a: (
      <p>Start at the <Link to="/kinos-intake?type=claim">KinOS Intake claim route</Link>.
        Claiming is how a listing's profile gets completed — phone, hours, photos and
        services appear as the owner supplies them. Until a profile is completed, the listing
        shows exactly what the directory holds: name, category and place.</p>
    ),
  },
  {
    icon: <Icon.shield />,
    q: "What does “RealAIID — Not yet verified” mean?",
    a: (
      <p>It means the listing is real in the directory but its identity check has not
        completed yet — and the directory says so plainly instead of implying otherwise.
        Verification is rolling out now; a business carries the <strong>RealAIID
        Verified</strong> badge only when its identity has been checked against real
        records. The <strong>Integrity Index</strong> works the same way: a score publishes
        only when the data supports it — never before, never invented.</p>
    ),
  },
  {
    icon: <Icon.award />,
    q: "Can I buy the Verified badge?",
    a: (
      <p>No. The badge is measured against <strong>the Ball Standard</strong> — named for
        founder Bess Ball — and it is earned, never bought, never assumed. Paid placement is
        a different thing with a different name: a <strong>Featured</strong> ribbon, always
        labelled as what it is. Money can buy position in this directory; it cannot buy
        proof.</p>
    ),
  },
  {
    icon: <Icon.briefcase />,
    q: "Why the focus on heavy machinery and government contracting?",
    a: (
      <p>Because that is where this house works. The directory's sharp focus gathers
        equipment dealers, rental houses, contractors and suppliers — {NICHE_LISTINGS.length}{" "}
        listings across {NICHE_COUNTRIES} countries — in one place where government buyers
        and prime contractors find capacity. Local business of every kind stands right
        beside it, exactly as it did in Bess Ball's print editions. See the{" "}
        <Link to="/contracting">focus hub</Link>.</p>
    ),
  },
  {
    icon: <Icon.quote />,
    q: "How does KinOS Intake work?",
    a: (
      <p>KinOS Intake is where requests enter the Kin network: describe what you need once,
        and KinOS routes the request to listed businesses for quotes. Intake submission
        opens with the Kin platform launch; in the meantime the directory itself is fully
        open — searching and browsing need no account, today.</p>
    ),
  },
  {
    icon: <Icon.layers />,
    q: "What is the Kin Index?",
    a: (
      <p>The hub above the directory — MyAIKin, YourRealAIID, the Integrity Index, Persona
        Hub, Everward Tours and Graveyard™ under one roof, where identity, trust, community
        and memory meet the directory. <Link to="/kin-index">Enter the Kin Index</Link>.</p>
    ),
  },
];
export function Faq() {
  return (
    <main className="section page">
      <p className="band-kicker">Questions, Answered</p>
      <h1 className="page-title">How Kin Yellow works</h1>
      <p className="page-lede">
        The short answers, in the directory's own words — how listing, claiming,
        verification and advertising actually work here.
      </p>
      <div className="faq-list">
        {FAQ_ITEMS.map((item) => (
          <article className="faq-item" key={item.q}>
            <h3><HeadIc>{item.icon}</HeadIc> {item.q}</h3>
            {item.a}
          </article>
        ))}
      </div>
      <div className="intake-band">
        <h2>Still deciding?</h2>
        <p>Browse first — the directory is open with no account. When you are ready to be
          listed, claimed or featured, the Advertise page lays out every tier in plain terms.</p>
        <div className="band-actions">
          <Link to="/directory" className="btn-gold">Browse the directory</Link>
          <Link to="/advertise" className="btn-ghost btn-ghost-paper">See the tiers</Link>
        </div>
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
