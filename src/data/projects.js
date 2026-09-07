/**
 * Projects + case study content.
 * Based on real work delivered at E-Connect India Pvt. Ltd. for the
 * Jaipur Development Authority (JDA). Outcome copy stays grounded in
 * the resume — no invented metrics.
 */

export const projects = [
  {
    id: "samadhan",
    index: "01",
    title: "SAMADHAN",
    type: "Government Technology",
    year: "2022–26",
    featured: true,
    accent: "#E0472A",
    tagline: "A BETTER WAY TO MANAGE PUBLIC ISSUES.",
    description:
      "The JDA grievance portal — a digital system for reporting, routing, and resolving citizen complaints across departments.",
    overview:
      "Samadhan is a government grievance system that connects citizens, departments, and administrators through one structured workflow — from the first report to final resolution. Delivered as both a citizen-facing app and an admin panel.",
    problem:
      "Citizen complaints arrived through scattered channels: phone calls, letters, walk-ins, and informal notes. Nothing was tracked, ownership was unclear, and departments had no shared view of pending work.",
    system:
      "A single complaint lifecycle with unique IDs, category routing, department assignment, and status tracking. Role-based views for citizens, staff, and administrators, with escalation rules when issues stall.",
    compare: {
      before: ["Phone calls", "Letters", "Walk-ins", "Informal notes"],
      after: ["One workflow, one database", "Every issue tracked end to end", "Every status visible to citizens"],
    },
    features: [
      {
        n: "01",
        title: "COMPLAINT MANAGEMENT",
        line: "Report. Assign. Track. Resolve.",
        desc: "Every issue gets a record, an owner, and a visible status from submission to closure.",
      },
      {
        n: "02",
        title: "ROLE-BASED DASHBOARDS",
        line: "One system, four perspectives.",
        desc: "Citizens see their requests; staff see queues; administrators see the whole district at a glance.",
      },
      {
        n: "03",
        title: "DEPARTMENT ROUTING",
        line: "The right desk, automatically.",
        desc: "Complaints reach the correct department by category, with escalation when a response is overdue.",
      },
      {
        n: "04",
        title: "REPORTING",
        line: "A single source of truth.",
        desc: "Live counts and weekly summaries give departments the numbers they previously could not measure.",
      },
    ],
    tech: [
      { group: "FRONTEND", items: "ASP.NET MVC" },
      { group: "DATABASE", items: "SQL SERVER" },
      { group: "INTERACTION", items: "JAVASCRIPT + AJAX" },
      { group: "DEPLOYMENT", items: "WINDOWS SERVER / IIS" },
    ],
    outcome:
      "Samadhan is one of 10+ production applications delivered for JDA, serving 10,000+ citizens across Jaipur. The scattered channels became one tracked system — one workflow, one database, one source of truth — and a foundation for the wider citizen-services suite.",
  },
  {
    id: "jda-mobile",
    index: "02",
    title: "JDA MOBILE APP",
    type: "Citizen Services · Mobile",
    year: "2023",
    featured: true,
    accent: "#0F6CBD",
    tagline: "CITY SERVICES, IN YOUR POCKET.",
    description:
      "The JDA mobile application — a cross-platform app that puts property records, complaints, and civic services on a citizen's phone.",
    overview:
      "A cross-platform mobile application for Jaipur Development Authority services. Instead of separate web portals for each service, citizens get one app with a verified identity and a clear catalogue of what they can do.",
    problem:
      "Each civic service lived on a different portal or required a visit to the office. Citizens had no single place to start, track, or complete a request, and every service re-verified identity from scratch.",
    system:
      "An Ionic + Angular app backed by ASP.NET Core APIs. eKYC-based login replaces repeated paperwork, a service catalogue structures every action, and complaint tracking gives each citizen a live view of their requests.",
    compare: {
      before: ["Separate portals per service", "Repeated paperwork", "No tracking after submission"],
      after: ["One app, one identity", "eKYC-verified login", "Live status for every request"],
    },
    features: [
      {
        n: "01",
        title: "SERVICE CATALOGUE",
        line: "Every service, one place.",
        desc: "Property records, complaints, and civic services structured as a clear list — not a maze of portals.",
      },
      {
        n: "02",
        title: "eKYC LOGIN",
        line: "Verified once, used everywhere.",
        desc: "Identity verification at onboarding means no repeated paperwork for every service.",
      },
      {
        n: "03",
        title: "COMPLAINT TRACKING",
        line: "Your request, in your pocket.",
        desc: "Live status and updates on every submission, from report to resolution.",
      },
      {
        n: "04",
        title: "NOTIFICATIONS",
        line: "Updates without checking.",
        desc: "Status changes reach the citizen — the app does not need to be open to stay informed.",
      },
    ],
    tech: [
      { group: "FRONTEND", items: "IONIC + ANGULAR" },
      { group: "BACKEND", items: "ASP.NET CORE APIS" },
      { group: "DATABASE", items: "SQL SERVER" },
      { group: "AUTH", items: "eKYC + ROLE-BASED ACCESS" },
    ],
    outcome:
      "One app replaced a spread of portals. Citizens get a verified identity, a structured service catalogue, and live tracking — while the department gets a single mobile surface it can extend to new services.",
  },
  {
    id: "fims",
    index: "03",
    title: "FIMS",
    type: "Financial System",
    year: "2023–24",
    featured: true,
    accent: "#8A5CF6",
    tagline: "MORTGAGE OPERATIONS, MADE LEGIBLE.",
    description:
      "Financial Institution Management System — a structured platform for property mortgage and institutional finance workflows.",
    overview:
      "FIMS is an internal platform for financial institutions managing property mortgages. Every case — application, valuation, sanction, and closure — lives in one structured system instead of files and spreadsheets.",
    problem:
      "Mortgage cases moved through offices as paper files. There was no single record of a case's state, no way to see the pipeline, and no audit trail when a case changed hands.",
    system:
      "A structured mortgage lifecycle with case records, property valuation data, and status tracking. Role-based access keeps officers, verifiers, and approvers working on the same case without stepping on each other.",
    compare: {
      before: ["Paper files", "No pipeline visibility", "No audit trail"],
      after: ["One record per case", "Full pipeline at a glance", "Every change on the record"],
    },
    features: [
      {
        n: "01",
        title: "MORTGAGE LIFECYCLE",
        line: "Application to closure, tracked.",
        desc: "Every case has a state, an owner, and a history from first submission to final closure.",
      },
      {
        n: "02",
        title: "VALUATION RECORDS",
        line: "Property data, structured.",
        desc: "Valuations and property details attached to the case they belong to — not a separate file.",
      },
      {
        n: "03",
        title: "REPAYMENT TRACKING",
        line: "Schedules that update themselves.",
        desc: "Repayment status linked to case records, so the pipeline always reflects reality.",
      },
      {
        n: "04",
        title: "ROLE-BASED ACCESS",
        line: "Officers, verifiers, approvers.",
        desc: "Each role sees the views it needs and leaves an audit trail behind.",
      },
    ],
    tech: [
      { group: "BACKEND", items: "ASP.NET CORE" },
      { group: "FRONTEND", items: "REACT" },
      { group: "DATABASE", items: "SQL SERVER" },
      { group: "ARCHITECTURE", items: "CLEAN ARCHITECTURE" },
    ],
    outcome:
      "Paper cases became structured records. Officers see the whole pipeline, verifiers work from the same data, and every change is traceable — a structural fix for a coordination-heavy process.",
  },
  {
    id: "gis",
    index: "04",
    title: "GIS MAPPING",
    type: "Infrastructure · GIS",
    year: "2024",
    featured: true,
    accent: "#0E9F8A",
    tagline: "THE CITY, MAPPED AND QUERYABLE.",
    description:
      "A GIS-based mapping system for Rajasthan government infrastructure — roads, utilities, and assets as searchable spatial records.",
    overview:
      "A GIS-based mapping system for Rajasthan government infrastructure. City assets that lived in drawings and CAD files became spatial records departments can search, filter, and update on a live map.",
    problem:
      "Infrastructure data was locked in static drawings. To answer 'what is under this road?' a department had to dig through files — there was no map that could answer the question directly.",
    system:
      "A map-first platform where roads, water lines, plots, and utility assets are geospatial records with attributes. Department layers, spatial search, and live updates replace static drawings with a queryable model of the city.",
    compare: {
      before: ["Static drawings", "Data locked in files", "No spatial search"],
      after: ["Live map of assets", "Queryable records", "Department layers, always current"],
    },
    features: [
      {
        n: "01",
        title: "MAP-FIRST RECORDS",
        line: "Assets with coordinates and attributes.",
        desc: "Every feature on the map is a record — click it and the data is there.",
      },
      {
        n: "02",
        title: "DEPARTMENT LAYERS",
        line: "Each team, its own view.",
        desc: "Layers group assets by ownership and function, so departments see what matters to them.",
      },
      {
        n: "03",
        title: "SPATIAL SEARCH",
        line: "Ask the map questions.",
        desc: "Locate assets by area, category, or attribute without knowing a file name.",
      },
      {
        n: "04",
        title: "LIVE UPDATES",
        line: "The map never goes stale.",
        desc: "Changes made in the field are reflected immediately, not at the next drawing revision.",
      },
    ],
    tech: [
      { group: "MAPS", items: "GIS / MAP SDK" },
      { group: "BACKEND", items: "ASP.NET CORE" },
      { group: "DATABASE", items: "SQL SERVER (SPATIAL)" },
      { group: "FRONTEND", items: "REACT" },
    ],
    outcome:
      "Static drawings became a queryable model of the city. Departments can now answer spatial questions in seconds — what is under this road, what changed last month — instead of digging through files.",
  },
  {
    id: "scheme",
    index: "05",
    title: "SCHEME TRANSFER",
    type: "Government Technology",
    year: "2022–23",
    featured: false,
    accent: "#D97706",
    tagline: "TRANSFERS, TRACKED END TO END.",
    description:
      "A system for managing scheme allotment transfers across JDA zones — every transfer requested, approved, and recorded in one workflow.",
    overview:
      "An internal system for scheme transfer operations: requests, approvals, and record migration between zones, with a complete audit trail on every transfer.",
    problem:
      "Transfers moved between desks with no shared record. Tracking a single case meant calls and files, and there was no way to see what was pending across the department.",
    system:
      "A structured transfer workflow — request, review, approve, migrate. Each case records who did what and when, so the state of every transfer is visible to everyone who needs it.",
    features: [
      {
        n: "01",
        title: "TRANSFER REQUESTS",
        line: "One case per transfer.",
        desc: "Every transfer is a record with a requester, a reason, and a status.",
      },
      {
        n: "02",
        title: "APPROVAL WORKFLOW",
        line: "Structured sign-off, not calls.",
        desc: "Approvals follow a defined path, with the trail recorded on the case.",
      },
      {
        n: "03",
        title: "AUDIT TRAIL",
        line: "Every change, on the record.",
        desc: "Who did what, when — always answerable for government operations.",
      },
    ],
    tech: [
      { group: "FRONTEND", items: "ASP.NET MVC" },
      { group: "DATABASE", items: "SQL SERVER" },
      { group: "WORKFLOW", items: "ROLE-BASED APPROVALS" },
    ],
    outcome:
      "Transfer operations moved from desks and files to a tracked workflow. Pending work is visible across zones, and every transfer has a complete, answerable history.",
  },
  {
    id: "treego",
    index: "06",
    title: "TREEGO",
    type: "Environment · Mobile",
    year: "2024–25",
    featured: false,
    accent: "#2F9E44",
    tagline: "PLANTED, MAPPED, ACCOUNTED FOR.",
    description:
      "A plantation tracking system — geo-tagged planting records with survival tracking, built for urban greening programs.",
    overview:
      "TreeGo records plantation activity as geo-tagged data: where trees are planted, who planted them, and whether they survive. The map becomes the ledger for urban greening.",
    problem:
      "Plantation drives were reported in aggregate — counts on paper, no location, no follow-up. Nobody knew which sites survived and which needed attention.",
    system:
      "A map-based system where every planting event is a geo-tagged record with species, site, and caretaker. Survival checks attach to the same record, building a history per site over time.",
    features: [
      {
        n: "01",
        title: "GEO-TAGGED PLANTING",
        line: "Every tree, on the map.",
        desc: "Planting events carry location, species, and site data from the day they go in.",
      },
      {
        n: "02",
        title: "SURVIVAL TRACKING",
        line: "Follow-up that follows up.",
        desc: "Survival checks attach to each record, so weak sites surface instead of vanishing.",
      },
      {
        n: "03",
        title: "SITE REPORTS",
        line: "Counts that mean something.",
        desc: "Reports distinguish planted from surviving — the number that actually matters.",
      },
    ],
    tech: [
      { group: "FRONTEND", items: "REACT + MAP SDK" },
      { group: "BACKEND", items: "ASP.NET CORE" },
      { group: "DATABASE", items: "SQL SERVER" },
    ],
    outcome:
      "Plantation drives went from paper counts to a living map. Sites are tracked over time, survival is measured, and greening programs finally have the data to improve.",
  },
  {
    id: "ekyc",
    index: "07",
    title: "eKYC",
    type: "Identity & Security",
    year: "2023",
    featured: false,
    accent: "#4F46E5",
    tagline: "VERIFIED ONCE, USED EVERYWHERE.",
    description:
      "Secure digital identity verification for government operations — document checks, role-based access, and full audit logs.",
    overview:
      "An eKYC service that verifies identity once and shares it across JDA applications. Document verification, role-based access control, and audit logs for sensitive operations.",
    problem:
      "Every government service re-verified citizens manually. Documents were re-submitted, identities re-checked, and there was no consistent record of who accessed what.",
    system:
      "A shared verification service with document checks and structured identity records. Applications integrate through REST APIs, and every verification and access event lands in an audit log.",
    features: [
      {
        n: "01",
        title: "DOCUMENT VERIFICATION",
        line: "Checked once, consistently.",
        desc: "Identity documents verified through one structured process instead of per-service re-checks.",
      },
      {
        n: "02",
        title: "ROLE-BASED ACCESS",
        line: "The right people, the right data.",
        desc: "Access control enforced at the service level, tied to verified identities.",
      },
      {
        n: "03",
        title: "AUDIT LOG",
        line: "Every access, on record.",
        desc: "Sensitive operations leave a trail — who, what, and when, always answerable.",
      },
    ],
    tech: [
      { group: "BACKEND", items: "ASP.NET CORE" },
      { group: "APIS", items: "RESTFUL" },
      { group: "IDENTITY", items: "eKYC + RBAC" },
      { group: "DATABASE", items: "SQL SERVER" },
    ],
    outcome:
      "Verification became a shared service instead of a per-app ritual. Onboarding is faster, access is consistent, and sensitive operations carry the audit trail government work requires.",
  },
  {
    id: "officers",
    index: "08",
    title: "OFFICERS DASHBOARD",
    type: "Admin Platform",
    year: "2024",
    featured: false,
    accent: "#334155",
    tagline: "THE DEPARTMENT, AT A GLANCE.",
    description:
      "An internal dashboard aggregating JDA operations — KPIs, department views, and alerts in one screen for decision-makers.",
    overview:
      "An officers' dashboard that aggregates operations data from across JDA applications into one screen: KPIs, department views, alerts, and exportable reports.",
    problem:
      "Decision-makers had to open several systems to answer one question. The operational picture was assembled manually, and it was stale by the time it existed.",
    system:
      "A read-optimized dashboard over the department's existing data: KPI cards, per-department breakdowns, and alert surfaces, with reports that export without a spreadsheet scramble.",
    features: [
      {
        n: "01",
        title: "KPI OVERVIEW",
        line: "The numbers that matter, first.",
        desc: "Key operational metrics assembled from across systems into one screen.",
      },
      {
        n: "02",
        title: "DEPARTMENT VIEWS",
        line: "Breakdowns, not just totals.",
        desc: "Drill into any department or zone to see its part of the picture.",
      },
      {
        n: "03",
        title: "ALERTS",
        line: "Problems surface themselves.",
        desc: "Escalations and overdue items rise to the top instead of hiding in a system.",
      },
    ],
    tech: [
      { group: "FRONTEND", items: "REACT" },
      { group: "BACKEND", items: "ASP.NET CORE" },
      { group: "DATABASE", items: "SQL SERVER" },
    ],
    outcome:
      "One screen replaced a tour of systems. Officers get a current, department-level view of operations — and the reports they need without assembling them by hand.",
  },
  {
    id: "rims",
    index: "09",
    title: "RIMS",
    type: "Records System",
    year: "2022–23",
    featured: false,
    accent: "#9A3412",
    tagline: "RECORDS YOU CAN ACTUALLY SEARCH.",
    description:
      "An internal records and infrastructure management system — searchable records, document storage, and approval workflows.",
    overview:
      "RIMS is an internal records system for JDA operations: searchable records, stored documents, and approval workflows that replaced cabinets and shared drives.",
    problem:
      "Operational records lived in files and shared drives — searchable only by whoever remembered where they were. Approvals traveled by email with no single state.",
    system:
      "A structured records platform with full-text search, attached documents, and workflow-driven approvals. Every record has metadata, an owner, and a status.",
    features: [
      {
        n: "01",
        title: "RECORD SEARCH",
        line: "Find it, don't remember it.",
        desc: "Full-text and filtered search across operational records.",
      },
      {
        n: "02",
        title: "DOCUMENT STORAGE",
        line: "Attachments with their records.",
        desc: "Files live attached to the record they belong to — never in a separate drive.",
      },
      {
        n: "03",
        title: "APPROVAL WORKFLOWS",
        line: "One state per request.",
        desc: "Approvals have a defined path and a visible status instead of an email trail.",
      },
    ],
    tech: [
      { group: "FRONTEND", items: "ASP.NET MVC" },
      { group: "DATABASE", items: "SQL SERVER" },
      { group: "INTEGRATION", items: "REST APIS" },
    ],
    outcome:
      "Cabinets and drives became a searchable platform. Records are findable, documents stay attached to their cases, and approvals carry a visible, auditable state.",
  },
  {
    id: "treeguard",
    index: "10",
    title: "TREE GUARD",
    type: "Citizen Service",
    year: "2023",
    featured: false,
    accent: "#15803D",
    tagline: "PROTECTION, REQUESTED AND TRACKED.",
    description:
      "A tree guard service portal — citizens request tree protection, departments approve, and installation status is tracked.",
    overview:
      "A service portal for tree guard requests: citizens request protection for trees, the request routes to the right department, and installation status is tracked to completion.",
    problem:
      "Tree guard requests arrived by letter and phone with no record of progress. Citizens couldn't check a request, and departments couldn't see the pending load.",
    system:
      "A structured service workflow — request, verify, approve, install — with status visible to the citizen at every step and routing handled by department.",
    features: [
      {
        n: "01",
        title: "SERVICE REQUESTS",
        line: "One form, one record.",
        desc: "Citizens submit a request and get a reference they can track.",
      },
      {
        n: "02",
        title: "DEPARTMENT ROUTING",
        line: "The right desk, automatically.",
        desc: "Requests reach the team that acts on them without manual forwarding.",
      },
      {
        n: "03",
        title: "INSTALLATION STATUS",
        line: "Visible to the requester.",
        desc: "Approval and installation progress shown to the citizen — no calls required.",
      },
    ],
    tech: [
      { group: "FRONTEND", items: "ASP.NET MVC" },
      { group: "DATABASE", items: "SQL SERVER" },
      { group: "WORKFLOW", items: "DEPARTMENT ROUTING" },
    ],
    outcome:
      "A letter-and-phone service became a tracked workflow. Citizens see their request's state, and departments see the pending load across the city.",
  },
];

export const getProject = (id) => projects.find((p) => p.id === id);