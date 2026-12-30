import { getProject } from "../data/projects.js";

/**
 * Product visuals:
 * - Deployed web apps render ACTUAL captured browser screenshots (`project.screenshot`).
 * - Internal JDA systems & mobile/monorepo apps render clean architecture UI previews.
 */

function BrowserChrome({ url, badge, dark = false }) {
  return (
    <div className={`visual__chrome ${dark ? "visual__chrome--dark" : ""}`}>
      <span className="visual__dots" aria-hidden="true">
        <i />
        <i />
        <i />
      </span>
      <span className="visual__url">{url}</span>
      {badge && <span className="visual__badge">{badge}</span>}
    </div>
  );
}

function ScreenshotVisual({ project }) {
  const isPlay = project.screenshot === "/projects/snapideas.png";
  const displayUrl = isPlay
    ? "play.google.com/store/apps/snapideas"
    : (project.liveUrl || "").replace(/^https?:\/\//, "").replace(/\/$/, "");
  return (
    <div className="visual visual--screenshot">
      <BrowserChrome
        url={displayUrl || project.title.toLowerCase()}
        badge={isPlay ? "GOOGLE PLAY" : "LIVE SCREENSHOT"}
      />
      <div className="visual__shot-wrap">
        <img
          src={project.screenshot}
          alt={`${project.title} live application screenshot`}
          className="visual__shot-img"
          loading="lazy"
        />
      </div>
    </div>
  );
}

function SamadhanVisual() {
  const rows = [
    ["CMP-4821", "Water supply — pipeline leak", "OPEN"],
    ["CMP-4807", "Road repair — pothole on MG Road", "IN PROGRESS"],
    ["CMP-4789", "Street light — not working", "RESOLVED"],
    ["CMP-4772", "Garbage collection — skipped", "OPEN"],
  ];
  return (
    <div className="visual visual--samadhan">
      <BrowserChrome url="samadhan.gov.in/dashboard" badge="JDA SYSTEM" />
      <div className="samadhan">
        <div className="samadhan__side">
          <div className="samadhan__brand">◆ SAMADHAN</div>
          {["Dashboard", "Complaints", "Departments", "Reports", "Users"].map((n, i) => (
            <span key={n} className={`samadhan__nav ${i === 1 ? "is-active" : ""}`}>
              {n}
            </span>
          ))}
        </div>
        <div className="samadhan__main">
          <div className="samadhan__head">
            <strong>COMPLAINTS</strong>
            <span className="samadhan__filter">ALL DEPARTMENTS ▾</span>
          </div>
          <div className="samadhan__stats">
            <div className="samadhan__stat">
              <b>124</b>
              <span>OPEN</span>
            </div>
            <div className="samadhan__stat">
              <b>38</b>
              <span>IN PROGRESS</span>
            </div>
            <div className="samadhan__stat">
              <b>1,240</b>
              <span>RESOLVED</span>
            </div>
            <div className="samadhan__stat samadhan__stat--warn">
              <b>7</b>
              <span>ESCALATED</span>
            </div>
          </div>
          <div className="samadhan__table">
            <div className="samadhan__row samadhan__row--head">
              <span>ID</span>
              <span>ISSUE</span>
              <span>STATUS</span>
            </div>
            {rows.map(([id, issue, status]) => (
              <div className="samadhan__row" key={id}>
                <span className="samadhan__id">{id}</span>
                <span className="samadhan__issue">{issue}</span>
                <span className={`samadhan__status samadhan__status--${status.toLowerCase().replace(" ", "-")}`}>
                  {status}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function RecordsVisual({ url, brand, accent, tabs, kpis, rows, activeTab = 0, badge = "SYSTEM PREVIEW" }) {
  return (
    <div className="visual visual--records" style={{ "--visual-accent": accent }}>
      <BrowserChrome url={url} badge={badge} />
      <div className="records">
        <div className="records__side">
          <div className="records__brand" style={{ color: accent }}>
            {brand}
          </div>
          {tabs.map((n, i) => (
            <span key={n} className={`records__nav ${i === activeTab ? "is-active" : ""}`}>
              {n}
            </span>
          ))}
        </div>
        <div className="records__main">
          {kpis && (
            <div className="records__kpis">
              {kpis.map(([v, l]) => (
                <div className="records__kpi" key={l}>
                  <b>{v}</b>
                  <span>{l}</span>
                </div>
              ))}
            </div>
          )}
          <div className="records__table">
            <div className="records__row records__row--head">
              <span>ID</span>
              <span>RECORD</span>
              <span>STATUS</span>
            </div>
            {rows.map(([id, label, status]) => (
              <div className="records__row" key={id}>
                <span className="records__id">{id}</span>
                <span className="records__label">{label}</span>
                <span className={`records__status records__status--${status.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`}>
                  {status}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function FimsVisual() {
  return (
    <RecordsVisual
      url="fims.gov.in/cases"
      brand="◆ FIMS"
      accent="#8A5CF6"
      badge="JDA SYSTEM"
      tabs={["Dashboard", "Cases", "Valuations", "Repayments", "Reports"]}
      activeTab={1}
      kpis={[["48", "OPEN CASES"], ["₹2.4Cr", "SANCTIONED"], ["12", "PENDING VALUATION"]]}
      rows={[
        ["MTG-2214", "Plot 14, Vaishali Nagar — application", "UNDER REVIEW"],
        ["MTG-2198", "Shop 7, Malviya Nagar — valuation", "VALUATION"],
        ["MTG-2180", "Flat 402, Mansarovar — sanction", "APPROVED"],
        ["MTG-2166", "Plot 3, Jagatpura — repayment", "ACTIVE"],
      ]}
    />
  );
}

function OfficersVisual() {
  return (
    <RecordsVisual
      url="jda.gov.in/officers"
      brand="◆ OFFICERS"
      accent="#334155"
      badge="JDA SYSTEM"
      tabs={["Overview", "Tasks & VC", "Rooms", "Requisitions"]}
      activeTab={0}
      kpis={[["14", "TASKS DUE"], ["6", "VC MEETINGS"], ["92%", "ON SCHEDULE"]]}
      rows={[
        ["MTG-401", "VC Room 2 — Commissioner Review · 11:00", "ACTIVE"],
        ["REQ-208", "Allotment & Life Certificate batch", "IN REVIEW"],
        ["TSK-914", "Zone C road inspection follow-up", "OPEN"],
      ]}
    />
  );
}

function RimsVisual() {
  return (
    <RecordsVisual
      url="rims.jda.gov.in/records"
      brand="◆ RIMS & OPS"
      accent="#9A3412"
      badge="JDA SYSTEM"
      tabs={["RIMS", "Scheme", "Guards", "Audit"]}
      activeTab={0}
      rows={[
        ["REC-8841", "Infrastructure register — Zone C", "APPROVED"],
        ["TRF-1088", "Scheme allotment transfer — Zone A → C", "IN REVIEW"],
        ["GRD-104", "Guard Attendance — JDA HQ Block A", "ACTIVE"],
      ]}
    />
  );
}

function GisVisual() {
  return (
    <div className="visual visual--gis">
      <BrowserChrome url="gis.rajasthan.gov.in/map" badge="JDA SYSTEM" />
      <div className="gis">
        <div className="gis__map">
          <svg viewBox="0 0 640 340" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
            <path className="gis__road gis__road--major" d="M-10 90 H650" />
            <path className="gis__road gis__road--major" d="M-10 240 H650" />
            <path className="gis__road" d="M-10 40 H650" />
            <path className="gis__road" d="M-10 160 H650" />
            <path className="gis__road" d="M-10 300 H650" />
            <path className="gis__road gis__road--major" d="M150 -10 V350" />
            <path className="gis__road" d="M60 -10 V350" />
            <path className="gis__road" d="M300 -10 V350" />
            <path className="gis__road" d="M470 -10 V350" />
            <path className="gis__road" d="M580 -10 V350" />
            <path className="gis__water" d="M470 150 C 500 130, 560 140, 580 170 C 595 195, 555 225, 520 230 C 490 234, 465 205, 470 150 Z" />
            <circle className="gis__asset gis__asset--light" cx="90" cy="90" r="6" />
            <circle className="gis__asset gis__asset--water" cx="230" cy="240" r="6" />
            <circle className="gis__asset gis__asset--light" cx="380" cy="160" r="6" />
            <circle className="gis__asset gis__asset--water" cx="520" cy="90" r="6" />
            <circle className="gis__asset gis__asset--road" cx="150" cy="240" r="6" />
          </svg>
          <span className="gis__pin" style={{ left: "38%", top: "30%" }}>
            <i />
            JDA ZONE C
          </span>
        </div>
        <div className="gis__side">
          <div className="gis__layers">
            {[
              ["WATER LINES", true],
              ["ROADS", true],
              ["STREET LIGHTS", false],
              ["PROPERTIES", true],
            ].map(([name, on]) => (
              <span key={name} className={`gis__layer ${on ? "is-on" : ""}`}>
                <i />
                {name}
              </span>
            ))}
          </div>
          <div className="gis__card">
            <span className="gis__card-label">SELECTED ASSET</span>
            <b>WATER LINE · WL-0412</b>
            <span className="gis__card-meta">6" line · installed 2018 · Zone C</span>
          </div>
        </div>
      </div>
    </div>
  );
}

function JdaMobileVisual() {
  return (
    <div className="visual visual--jda">
      <div className="phone phone--jda phone--jda-back" aria-hidden="true">
        <div className="phone__bar">
          <i />
          <i />
          <i />
        </div>
        <div className="jda__phone-head">
          <span className="jda__phone-brand">◆ JDA SERVICES</span>
        </div>
        <div className="jda__phone-sub">COMPLAINT CMP-4821</div>
        <div className="jda__phone-title">PIPELINE LEAK — WATER SUPPLY</div>
        <div className="jda__timeline">
          {[
            ["REPORTED", true],
            ["IN PROGRESS", true],
            ["RESOLVED", false],
          ].map(([label, done]) => (
            <div className={`jda__step ${done ? "is-done" : ""}`} key={label}>
              <i />
              <span>{label}</span>
            </div>
          ))}
        </div>
        <div className="jda__phone-chip">LAST UPDATE · TODAY 09:40</div>
      </div>

      <div className="phone phone--jda phone--jda-front">
        <div className="phone__bar">
          <i />
          <i />
          <i />
        </div>
        <div className="jda__phone-head">
          <span className="jda__phone-brand">◆ JDA APP</span>
          <span className="jda__phone-id">VERIFIED · eKYC</span>
        </div>
        <div className="jda__phone-search">WHAT DO YOU NEED?</div>
        <div className="jda__list">
          {[
            ["PROPERTY RECORDS", "View plot & property details"],
            ["REPORT AN ISSUE", "Complaints to the right desk"],
            ["TRACK COMPLAINTS", "Live status, no calls"],
            ["SCHEME INFO", "Allotments & transfers"],
          ].map(([title, sub]) => (
            <div className="jda__row" key={title}>
              <b>{title}</b>
              <span>{sub}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function TreeGoVisual() {
  return (
    <div className="visual visual--treego">
      <BrowserChrome url="treego.gov.in/sites" badge="JDA SYSTEM" />
      <div className="treego">
        <div className="treego__map">
          <svg viewBox="0 0 640 150" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
            <path className="treego__road" d="M-10 40 H650" />
            <path className="treego__road" d="M-10 110 H650" />
            <path className="treego__road" d="M200 -10 V160" />
            <path className="treego__road" d="M480 -10 V160" />
            <circle className="treego__tree" cx="120" cy="75" r="7" />
            <circle className="treego__tree" cx="300" cy="30" r="7" />
            <circle className="treego__tree" cx="380" cy="95" r="7" />
            <circle className="treego__tree" cx="560" cy="55" r="7" />
          </svg>
          <span className="treego__count">GEO-TAGGED PLANTATION</span>
        </div>
        <div className="treego__rows">
          {[
            ["TG-301", "NEEM · Site A-14 · Zone C", "SURVIVED"],
            ["TG-298", "AMALTAS · Site B-07 · Zone A", "MONITORING"],
            ["TG-290", "PEEPAL · Site C-02 · Zone B", "SURVIVED"],
            ["TG-281", "NEEM · Site A-09 · Zone A", "REPLANTED"],
          ].map(([id, label, status]) => (
            <div className="treego__row" key={id}>
              <span className="treego__id">{id}</span>
              <span className="treego__label">{label}</span>
              <span className={`treego__status treego__status--${status.toLowerCase()}`}>{status}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function EkycVisual() {
  return (
    <div className="visual visual--ekyc">
      <BrowserChrome url="ekyc.jda.gov.in/verify" badge="JDA SYSTEM" />
      <div className="ekyc">
        <div className="ekyc__doc">
          <span className="ekyc__doc-label">OFFICIAL VERIFICATION</span>
          <div className="ekyc__doc-card">
            <b>RITESH KUMAR</b>
            <span>ID •••• 4821</span>
            <div className="ekyc__doc-shine" aria-hidden="true" />
          </div>
        </div>
        <div className="ekyc__checks">
          {[
            ["DOCUMENT FORMAT", "VALID"],
            ["HOLDER MATCH", "PASSED"],
            ["AUDIT LOG", "RECORDED"],
          ].map(([label, value]) => (
            <div className="ekyc__check" key={label}>
              <span>{label}</span>
              <b>{value}</b>
            </div>
          ))}
          <div className="ekyc__verdict">
            <i /> VERIFIED
          </div>
        </div>
      </div>
    </div>
  );
}

function BikieVisual() {
  return (
    <div className="visual visual--dark-app">
      <BrowserChrome url="github.com/RiteshKumarNitk/bikie" badge="MONOREPO · FLUTTER + NEXT" dark />
      <div className="gh-bikie">
        <div className="gh-bikie__top">
          <div>
            <span className="gh-badge gh-badge--orange">TURBOREPO · 610+ TESTS</span>
            <h4>BIKIE RIDE ROOM &amp; RENTALS</h4>
            <p>Next.js 16 Web · Flutter 12.0.8 Mobile · Service Provider Portal</p>
          </div>
          <span className="gh-bikie__sos">SOS SYSTEM · STAGED</span>
        </div>
        <div className="gh-bikie__grid">
          {[
            ["BIKE MARKETPLACE", "Web + Flutter Booking", "VERIFIED"],
            ["RIDE ROOMS", "Group Rides & Live Chat", "COMMUNITY"],
            ["SOS EMERGENCY", "Multi-Channel Alert Flow", "SAFETY"],
          ].map(([title, desc, tag]) => (
            <div className="gh-bikie__card" key={title}>
              <span className="gh-bikie__tag">{tag}</span>
              <b>{title}</b>
              <em>{desc}</em>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function FabriqVisual() {
  return (
    <RecordsVisual
      url="github.com/RiteshKumarNitk/FabriQ"
      brand="◆ FABRIQ ERP"
      accent="#7C3AED"
      badge="MONOREPO · 42 PAGES"
      tabs={["PR / PO", "GRN", "4-Pt QC", "Cutting", "Ledger"]}
      activeTab={3}
      kpis={[["42 PAGES", "NEXT.JS + NESTJS"], ["15 ENTITIES", "ADMIN CRUD"], ["TENANT", "ISOLATED"]]}
      rows={[
        ["GRN-904", "4-Point Fabric Inspection → Warehouse Stock", "APPROVED"],
        ["CUT-412", "SVG Marker Canvas → Lay Plan & Cut Order", "IN PROGRESS"],
        ["LED-119", "Roll Consumption & Waste Reconciliation", "ACTIVE"],
      ]}
    />
  );
}

function RiseMoveVisual() {
  return (
    <div className="visual visual--dark-app">
      <BrowserChrome url="github.com/RiteshKumarNitk/rise-and-move" badge="ANDROID · JAVA" dark />
      <div className="gh-bikie">
        <div className="gh-bikie__top">
          <div>
            <span className="gh-badge gh-badge--orange">CAMERA-TRACKED ALARM</span>
            <h4>06:00 AM — CHALLENGE ACTIVE</h4>
            <p>Alarm keeps ringing until camera verifies exercise goal</p>
          </div>
          <span className="gh-bikie__sos">EXACT ALARM</span>
        </div>
        <div className="gh-bikie__grid">
          {[
            ["MOVEMENT / REPS", "Camera-Verified Progress", "SAVED LIVE"],
            ["YOGA HOLD", "Whole Seconds Tracked", "IN PROGRESS"],
            ["GUIDED BREATHING", "Lock-Safe Alarm Loop", "ACTIVE"],
          ].map(([title, val, tag]) => (
            <div className="gh-bikie__card" key={title}>
              <span className="gh-bikie__tag">{tag}</span>
              <b>{title}</b>
              <em>{val}</em>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function SnapIdeasVisual() {
  return (
    <div className="visual visual--records" style={{ "--visual-accent": "#EC4899" }}>
      <BrowserChrome url="photo-ideas-api.vercel.app" badge="2★ GITHUB · FLUTTER" />
      <div className="gh-nivara">
        <div className="gh-nivara__bar">
          <strong style={{ color: "#EC4899" }}>SNAPIDEAS · POSE GUIDE</strong>
          <div className="gh-nivara__pills">
            <span>FLUTTER APP</span>
            <span>TYPESCRIPT API</span>
            <span>SUPABASE</span>
          </div>
        </div>
        <div className="gh-nivara__cards">
          {[
            ["Portrait Framing", "Eye-level & natural light", "2★ REPO"],
            ["Face Filter Ideas", "Categorized shoot prompts", "API LIVE"],
            ["Creator Quotes", "Social captions & poses", "MOBILE"],
          ].map(([title, meta, kind]) => (
            <div className="gh-nivara__card" key={title}>
              <span className="gh-nivara__kind" style={{ color: "#EC4899" }}>{kind}</span>
              <b>{title}</b>
              <strong style={{ fontSize: 12, color: "var(--text-secondary)" }}>{meta}</strong>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function CrazyGamesVisual() {
  return (
    <div className="visual visual--dark-app">
      <BrowserChrome url="github.com/RiteshKumarNitk/CrazyGames" badge="WEB GAMES" dark />
      <div className="gh-bikie">
        <div className="gh-bikie__top">
          <div>
            <span className="gh-badge gh-badge--indigo">HTML5 · JAVASCRIPT GAMES</span>
            <h4>CRAZYGAMES ARCADE</h4>
            <p>Browser game builds packaged for instant web play</p>
          </div>
          <span className="gh-bikie__sos" style={{ background: "rgba(147,51,234,0.25)", color: "#e9d5ff" }}>
            GAMES
          </span>
        </div>
        <div className="gh-bikie__grid">
          {[
            ["ISLANDRUSH", "CrazyGames Bundle", "ARCADE"],
            ["ISLANDOUTBREAK", "Survival Browser Game", "HTML5 / JS"],
            ["WEB PACKAGING", "Asset & Level Loop", "PLAYABLE"],
          ].map(([title, val, tag]) => (
            <div className="gh-bikie__card" key={title}>
              <span className="gh-bikie__tag">{tag}</span>
              <b>{title}</b>
              <em>{val}</em>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function LudoVisual() {
  return (
    <div className="visual visual--jda">
      <div className="phone phone--jda" style={{ borderColor: "rgba(22,163,74,0.28)" }}>
        <div className="phone__bar">
          <i />
          <i />
          <i />
        </div>
        <div className="jda__phone-head">
          <span className="jda__phone-brand" style={{ color: "#16A34A" }}>◆ LUDO OFFLINE</span>
          <span className="jda__phone-id">2–4 PLAYERS</span>
        </div>
        <div className="jda__phone-sub">FLUTTER BOARD GAME</div>
        <div className="jda__phone-title">NO ADS · ZERO INTERNET</div>
        <div className="jda__list">
          {[
            ["PASS & PLAY", "Friends on one device"],
            ["VS COMPUTER", "Local AI opponents"],
            ["SMART HINTS", "Legal pawns glow on roll"],
          ].map(([title, sub]) => (
            <div className="jda__row" key={title}>
              <b>{title}</b>
              <span>{sub}</span>
            </div>
          ))}
        </div>
        <div className="jda__phone-chip">JUST_AUDIO + PROVIDER</div>
      </div>
    </div>
  );
}

function PrivateRepoVisual({ id }) {
  const project = getProject(id);
  const isGame = project?.category === "games";
  const barLabel = project?.liveUrl
    ? project.liveUrl.replace(/^https?:\/\//, "").replace(/\/$/, "")
    : `private-repo / ${project?.id}`;
  return (
    <div className="visual visual--dark-app">
      <BrowserChrome
        url={barLabel}
        badge={isGame ? "PRIVATE GAME" : project?.liveUrl ? "MOBILE APP" : "PRIVATE REPO"}
        dark
      />
      <div className="gh-bikie">
        <div className="gh-bikie__top">
          <div>
            <span className="gh-badge gh-badge--indigo">
              {isGame ? "GAMES CATEGORY · PRIVATE" : "PRIVATE ENGINEERING REPO"}
            </span>
            <h4>{project?.title}</h4>
            <p>{project?.description}</p>
          </div>
          <span className="gh-bikie__sos" style={{ background: "rgba(255,255,255,0.1)", color: "#fff" }}>
            PRIVATE
          </span>
        </div>
        <div className="gh-bikie__grid">
          {(project?.stack || ["Private Repo"]).slice(0, 3).map((item) => (
            <div className="gh-bikie__card" key={item}>
              <span className="gh-bikie__tag">REPOSITORY</span>
              <b>{item}</b>
              <em>Walkthrough on request</em>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function GenericRepoVisual({ id }) {
  const project = getProject(id);
  return (
    <RecordsVisual
      url={(project?.liveUrl || project?.githubUrl || "github.com/RiteshKumarNitk").replace(/^https?:\/\//, "")}
      brand={`◆ ${project?.title || "PROJECT"}`}
      accent={project?.accent || "#4F46E5"}
      badge={project?.visibility === "private" ? "PRIVATE REPO" : "GITHUB PROJECT"}
      tabs={(project?.stack || ["Overview", "Features", "Stack"]).slice(0, 4)}
      activeTab={0}
      rows={(project?.features || []).slice(0, 3).map((f) => [f.n, `${f.title} — ${f.line}`, "SHIPPED"])}
    />
  );
}

const VISUALS = {
  samadhan: SamadhanVisual,
  "jda-mobile": JdaMobileVisual,
  gis: GisVisual,
  fims: FimsVisual,
  officers: OfficersVisual,
  ekyc: EkycVisual,
  treego: TreeGoVisual,
  rims: RimsVisual,
  bikie: BikieVisual,
  fabriq: FabriqVisual,
  "rise-and-move": RiseMoveVisual,
  snapideas: SnapIdeasVisual,
  crazygames: CrazyGamesVisual,
  "ludo-flutter": LudoVisual,
  "fingertips-game": PrivateRepoVisual,
  "itacademy-system": PrivateRepoVisual,
  iptl: PrivateRepoVisual,
  ankur: PrivateRepoVisual,
  "chrome-extensions": PrivateRepoVisual,
};

export default function ProjectVisual({ id }) {
  const project = getProject(id);
  if (project?.screenshot) {
    return <ScreenshotVisual project={project} />;
  }
  const Visual = VISUALS[id];
  if (Visual) return <Visual id={id} />;
  return <GenericRepoVisual id={id} />;
}
