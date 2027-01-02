/* ============================================================
   KIN YELLOW OSCILLATING AD NETWORK — PLAYLIST
   One entry per property in the V9.1 network taxonomy
   (8 Companies + 13 Applications = 21 advertisers).

   Fields:
     id      stable key (also used for per-host logo overrides)
     name    company / application name shown under the logo
     group   "companies" | "applications" (V9.1 taxonomy)
     logo    logo FILENAME token — the host site resolves it
             against its own band-asset base (window.KYAD.assetBase)
             or a per-host override (window.KYAD.logoOverrides[id]).
             Filenames below are the canonical light-ground set
             used by the Solomon Kin LLC mirror (/assets/).
     link    advertiser destination (band-verbatim hrefs)
     spot    video spot path token (host-resolved like logo),
             or null — null shows the animated logo-card fallback
             (~8s) so every property rotates from day one.
     tagline the one-line service line the fallback card sells
             (sourced from each property's own site / records).

   Rotation order is NOT this list order — adband.js shuffles
   with no immediate repeats. Media Group link swaps to
   skrmediagroup.com when that registration completes.

   KIN YELLOW OVERHAUL EXTENSION (Jan 2, 2027): each entry now
   carries a `weight` used by the weighted rotation in the
   staged adband.js — house property = 10, Kin Yellow's own
   house advertisement = 20 (the agency advertises itself at
   double weight), an ACTIVE paid affiliate placement = 30 x
   contract multiplier. Affiliate slots below sit at
   status "pending-registration" and are filtered out of the
   rotation by the engine until a real program is registered:
   fill network + tracking link, set status "active", and the
   placement joins the weighted rotation. See OVERHAUL-NOTES.md.
   ============================================================ */
window.KY_ADS = [
  /* ---------- COMPANIES ---------- */
  { id: "solomon-kin-llc", name: "Solomon Kin LLC", group: "companies",
    logo: "solomon-kin-seal.png", link: "https://solomonkinllc.com/", spot: null,
    tagline: "Government contracting & heavy-machinery supply — a prime that delivers." },
  { id: "solomon-kin-construction", name: "Solomon Kin Construction", group: "companies",
    logo: "construction-logo.svg", link: "https://solomonkinconstruction.com/", spot: null,
    tagline: "Construction materials, manpower & the trades — built by Solomon Kin." },
  { id: "harborlink-partners", name: "HarborLink Partners", group: "companies",
    logo: "harborlink-logo-dark.png", link: "https://harborlinkpartners.com/", spot: null,
    tagline: "Port solutions & material-handling equipment for working waterfronts." },
  { id: "cdar-temple-security", name: "CDAR Temple Security Patrol", group: "companies",
    logo: "cdar-logo.png", link: "https://cdarsecurity.com/", spot: null,
    tagline: "Security patrol — manned posts plus autonomous robotic coverage." },
  { id: "global-citizen-joe", name: "Global Citizen Joe", group: "companies",
    logo: "gcj-logo.png", link: "https://gcjcoffee.com/", spot: null,
    tagline: "Coffee for the global citizen." },
  { id: "tbbl-usa", name: "Thin Black & Brown Lines USA", group: "companies",
    logo: "tbbl-logo.png", link: "https://tbblusa.org/", spot: null,
    tagline: "Nonprofit advocacy & community — lines that connect." },
  { id: "kinrealm-pictures", name: "KinRealm Pictures", group: "companies",
    logo: "kinrealm-logo-dark.svg", link: "https://kinrealmpictures.com/", spot: null,
    tagline: "The Ledger of Visions — original treatments & AI features." },
  { id: "skr-media-group", name: "Solomon Kin Records Media Group", group: "companies",
    logo: "records-logo-dark.png", link: "https://skrs-ai.github.io/SOLOMON-KIN-RECORDS-MUSIC-GROUP-_INC-www.SolomonKinRecords.com/", spot: null,
    tagline: "The Solomon Kin Records label — artists, releases & licensing." },

  /* ---------- APPLICATIONS ---------- */
  { id: "realaiid", name: "REALAiiD", group: "applications",
    logo: "realaiid-logo-dark.png", link: "https://realaiid.com/", spot: null,
    tagline: "Identity for people & machines — RoboSign · Bio-Sign · GeoLayer." },
  { id: "realai-machines", name: "REALAi Machines", group: "applications",
    logo: "aim-logo-dark.png", link: "https://realaimachines.com/", spot: null,
    tagline: "Autonomous machines & AI vehicles, built for the REALAiiD Bureau." },
  { id: "realai-terra", name: "REALAi Terra", group: "applications",
    logo: "terra-logo.svg", link: "https://realaiterravc.com/", spot: null,
    tagline: "The living digital twin of Earth — every node verified." },
  { id: "ai-ipvb", name: "AI-IPVB", group: "applications",
    logo: "aiipvb-logo.svg", link: "https://aiipvb.com/", spot: null,
    tagline: "The AI IP Verification Bureau — provenance & authorship, certified." },
  { id: "cast-ai-stars", name: "Cast AI Stars", group: "applications",
    logo: "cast-logo-dark-trim.png", link: "http://castaistars.com/", spot: null,
    tagline: "Certified AI stars — characters born, verified & licensable." },
  { id: "kin-yellow", name: "Kin Yellow", group: "applications", weight: 20,
    logo: "kinyellow-logo.svg", link: "https://kinyellow.com/", spot: null,
    tagline: "The digital Yellow Pages — register your business, advertise with Kin Yellow." },
  { id: "ibingodtrade", name: "IBinGodTrade", group: "applications",
    logo: "ibingodtrade-logo.svg", link: "https://ibingodtrade.com/", spot: null,
    tagline: "Live markets & trading education for self-directed investors." },
  { id: "vexilla", name: "Vexilla", group: "applications",
    logo: "vexilla-logo.svg", link: "https://vexillaaits.com/", spot: null,
    tagline: "Autonomous IT services — self-healing infrastructure on autopilot." },
  { id: "kinidindex", name: "KinIDIndex", group: "applications",
    logo: "kinidindex-logo.svg", link: "https://kinidindex.com/", spot: null,
    tagline: "The Integrity Identification Index — talent verified up front." },
  { id: "medpass", name: "MedPass", group: "applications",
    logo: "medpass-logo.svg", link: "https://kinidindex.online/", spot: null,
    tagline: "Patient-controlled health identity — your record, your key." },
  { id: "myaikin", name: "MyAiKin", group: "applications",
    logo: "myaikin-logo.svg", link: "https://myaikin.com/", spot: null,
    tagline: "Claim your AI digital twin — a persona that is truly yours." },
  { id: "yourrealaiid", name: "YourREALAiiD", group: "applications",
    logo: "yourrealaiid-logo.svg", link: "https://yourrealaiid.me/", spot: null,
    tagline: "Your verified digital-twin profile, on the record." },
  { id: "nmmmb", name: "NMMMB", group: "applications",
    logo: "nmmmb-logo.svg", link: "https://nmmmb.com/", spot: null,
    tagline: "Original canvases by Nehemiah M. Brown — art with a legacy." },

  /* ---------- PAID AFFILIATE PLACEMENTS (slots) ----------
     Inert until registered. The staged engine filters out any
     entry whose status is not "active", so these never render
     as dead ads. To connect a program: set network, link (the
     program's tracked destination), logo token and status. */
  { id: "aff-slot-program-1", name: "Affiliate Placement (pending)", group: "affiliate",
    status: "pending-registration", program: null, weight: 30,
    logo: null, link: null, spot: null, tagline: "" },
  { id: "aff-slot-program-2", name: "Affiliate Placement (pending)", group: "affiliate",
    status: "pending-registration", program: null, weight: 30,
    logo: null, link: null, spot: null, tagline: "" },
  { id: "aff-slot-ad-network-1", name: "Ad Network Placement (pending)", group: "affiliate",
    status: "pending-registration", program: null, weight: 30,
    logo: null, link: null, spot: null, tagline: "" }
];
