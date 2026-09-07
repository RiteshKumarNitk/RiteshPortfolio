/**
 * Stylized product visuals — every project gets its own composition:
 * samadhan  → grievance admin dashboard (saffron)
 * jda-mobile→ citizen services on two phones (blue)
 * fims      → mortgage case dashboard (purple)
 * gis       → infrastructure map with layers (teal)
 * scheme    → transfer workflow records (amber)
 * treego    → geo-tagged plantation map + records (green)
 * ekyc      → identity verification panel (indigo)
 * officers  → KPI dashboard (slate)
 * rims      → records search system (rust)
 * treeguard → service request records (green)
 */

function BrowserChrome({ url }) {
  return (
    <div className="visual__chrome">
      <span className="visual__dots" aria-hidden="true">
        <i />
        <i />
        <i />
      </span>
      <span className="visual__url">{url}</span>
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
      <BrowserChrome url="samadhan.gov.in/dashboard" />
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

/* ---------- Generic records dashboard (reused across internal systems) ---------- */

function RecordsVisual({ url, brand, accent, tabs, kpis, rows, activeTab = 0 }) {
  return (
    <div className="visual visual--records" style={{ "--visual-accent": accent }}>
      <BrowserChrome url={url} />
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

function SchemeVisual() {
  return (
    <RecordsVisual
      url="jda.gov.in/scheme-transfers"
      brand="◆ SCHEME TRANSFER"
      accent="#D97706"
      tabs={["Requests", "Approvals", "Zones", "Audit"]}
      activeTab={0}
      kpis={[["31", "PENDING"], ["128", "APPROVED"], ["9", "IN REVIEW"]]}
      rows={[
        ["TRF-1088", "Allotment transfer — Zone A → C", "IN REVIEW"],
        ["TRF-1082", "Beneficiary transfer — Bapu Nagar", "APPROVED"],
        ["TRF-1075", "Scheme record migration — Zone B", "PENDING"],
        ["TRF-1069", "Allotment transfer — Vaishali", "APPROVED"],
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
      tabs={["Overview", "Departments", "Zones", "Alerts"]}
      activeTab={0}
      kpis={[["10,240", "CITIZENS SERVED"], ["86%", "WITHIN SLA"], ["1,240", "RESOLVED"]]}
      rows={[
        ["ZONE A", "Open complaints — water & roads · 132", "OPEN"],
        ["ZONE B", "Open complaints — sanitation · 87", "OPEN"],
        ["ZONE C", "Escalated — pending > 15 days · 7", "ESCALATED"],
      ]}
    />
  );
}

function RimsVisual() {
  return (
    <RecordsVisual
      url="rims.jda.gov.in/records"
      brand="◆ RIMS"
      accent="#9A3412"
      tabs={["Search", "Records", "Documents", "Approvals"]}
      activeTab={0}
      rows={[
        ["REC-8841", "Infrastructure register — 2024", "APPROVED"],
        ["REC-8820", "Asset transfer — water dept.", "PENDING"],
        ["REC-8799", "Property file #2214 — updated", "IN REVIEW"],
        ["REC-8763", "Scheme records — Zone C", "APPROVED"],
      ]}
    />
  );
}

function TreeGuardVisual() {
  return (
    <RecordsVisual
      url="jda.gov.in/tree-guard"
      brand="◆ TREE GUARD"
      accent="#15803D"
      tabs={["Requests", "Approvals", "Installation", "Map"]}
      activeTab={0}
      kpis={[["54", "OPEN"], ["210", "INSTALLED"], ["12", "IN ROUTE"]]}
      rows={[
        ["TG-0731", "Neem — C-Scheme, near school gate", "APPROVED"],
        ["TG-0724", "Peepal — Jawahar Nagar park", "IN PROGRESS"],
        ["TG-0718", "Banyan — Station Rd", "PENDING"],
        ["TG-0709", "Neem — GT Central park", "INSTALLED"],
      ]}
    />
  );
}

/* ---------- GIS infrastructure map ---------- */

function GisVisual() {
  return (
    <div className="visual visual--gis">
      <BrowserChrome url="gis.rajasthan.gov.in/map" />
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

/* ---------- JDA mobile app (two phones) ---------- */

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

/* ---------- TreeGo (geo-tagged plantation map + records) ---------- */

function TreeGoVisual() {
  return (
    <div className="visual visual--treego">
      <BrowserChrome url="treego.gov.in/sites" />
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
          <span className="treego__count">3,412 PLANTED THIS YEAR</span>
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

/* ---------- eKYC verification panel ---------- */

function EkycVisual() {
  return (
    <div className="visual visual--ekyc">
      <BrowserChrome url="ekyc.jda.gov.in/verify" />
      <div className="ekyc">
        <div className="ekyc__doc">
          <span className="ekyc__doc-label">DOCUMENT</span>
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
            ["DUPLICATE CHECK", "CLEAR"],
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

const VISUALS = {
  samadhan: SamadhanVisual,
  "jda-mobile": JdaMobileVisual,
  fims: FimsVisual,
  gis: GisVisual,
  scheme: SchemeVisual,
  treego: TreeGoVisual,
  ekyc: EkycVisual,
  officers: OfficersVisual,
  rims: RimsVisual,
  treeguard: TreeGuardVisual,
};

export default function ProjectVisual({ id }) {
  const Visual = VISUALS[id] || RecordsVisual;
  return <Visual />;
}