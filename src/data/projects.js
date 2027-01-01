/**
 * Projects + case study content.
 * Ordered with TOP flagship projects first (`featured: true`) so the default
 * portfolio view highlights Ritesh's strongest shipped work across Enterprise JDA
 * and verified GitHub deployments. Games live in `category: "games"`.
 */

export const projects = [
  {
    id: "samadhan",
    index: "01",
    title: "SAMADHAN",
    type: "Government Technology",
    category: "govtech",
    source: "enterprise",
    year: "2022–26",
    featured: true,
    accent: "#E0472A",
    stack: ["ASP.NET MVC 5", "SQL Server", "AJAX", "RBAC"],
    tagline: "A BETTER WAY TO MANAGE PUBLIC ISSUES.",
    description:
      "The JDA grievance portal (App & Admin Panel) — citizens file complaints, departments get auto-routed queues, and escalations track resolution end to end.",
    whyBuilt:
      "Citizen grievances arrived via phone calls, letters, and walk-in desks with no shared tracking ID or accountability — Samadhan was built so every complaint has one digital owner and citizens can see live progress without visiting an office.",
    howItWorks:
      "Citizens submit an issue by category and zone to receive a unique tracking ID. The system routes it to the responsible JDA department queue, enforces SLA escalation timers when overdue, and gives officers, admins, and citizens role-scoped views from submission to closure.",
    overview:
      "Samadhan is a government grievance system that connects citizens, departments, and administrators through one structured workflow — delivered as both a citizen-facing portal/app and an administrative operations panel.",
    problem:
      "Citizen complaints arrived through scattered channels: phone calls, letters, walk-ins, and informal notes. Nothing was tracked, ownership was unclear, and departments had no shared view of pending work.",
    system:
      "A single complaint lifecycle with unique IDs, category routing, department assignment, and status tracking. Role-based views for citizens, staff, and administrators, with escalation rules when issues stall.",
    contributions: [
      "Engineered end-to-end complaint submission, department routing, and SLA escalation workflows across citizen app and admin panel.",
      "Implemented SQL Server stored procedures and query optimizations to keep district-wide complaint queues fast.",
      "Built role-based access control (RBAC) separating citizen, department staff, and district administrator views.",
    ],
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
    ],
    tech: [
      { group: "FRONTEND", items: "ASP.NET MVC 5" },
      { group: "DATABASE", items: "SQL SERVER · STORED PROCEDURES" },
      { group: "INTERACTION", items: "JAVASCRIPT + AJAX" },
      { group: "DEPLOYMENT", items: "WINDOWS SERVER / IIS" },
    ],
    outcome:
      "Delivered in production for the Jaipur Development Authority as both citizen app and admin panel — turning scattered grievance channels into one tracked workflow and database.",
  },
  {
    id: "billingapp",
    index: "02",
    title: "CAFEOS (BILLINGAPP)",
    type: "SaaS · POS & Ordering",
    category: "web-saas",
    source: "github",
    year: "2026",
    featured: true,
    accent: "#EA580C",
    screenshot: "/projects/billingapp.png",
    stack: ["Next.js 16", "React 19", "Prisma 7", "PostgreSQL", "Razorpay"],
    githubUrl: "https://github.com/RiteshKumarNitk/BillingApp",
    liveUrl: "https://billing-app-jade-beta.vercel.app",
    tagline: "POS BILLING, QR ORDERS & KITCHEN QUEUE IN ONE.",
    description:
      "A complete cafe management platform combining GST POS billing, table QR & online ordering, kitchen queue, inventory, staff, and a customer ordering app.",
    whyBuilt:
      "Small and mid-size cafes typically juggle disconnected POS machines, paper kitchen slips, and expensive third-party delivery portals. CafeOS was built to put billing, kitchen operations, menu imports, and direct customer QR ordering on a single stack.",
    howItWorks:
      "Cafes sign up through an admin-approved onboarding flow, import menus via CSV/Excel or starter templates, and print table QR codes. Customer QR scans and counter orders flow directly into the live kitchen queue and generate GST-ready bills with embedded UPI payment IDs.",
    overview:
      "CafeOS (BillingApp) unifies `billing-web` (POS, kitchen queue, analytics, inventory, superadmin follow-ups) with `cafeos-app` (customer-facing ordering experience) backed by Next.js 16, Prisma 7, PostgreSQL, and Razorpay.",
    problem:
      "Independent cafes lose margin and speed across fragmented billing tools, manual menu updates, and uncoordinated kitchen-to-counter handoffs.",
    system:
      "Next.js 16 App Router + React 19 frontend, NextAuth authentication, Prisma 7 + PostgreSQL data layer, Recharts revenue analytics, QR/barcode generation, and Cloudinary media storage.",
    contributions: [
      "Built Next.js 16 + React 19 POS billing, kitchen order queue, Recharts revenue dashboard, and customer QR ordering (`billing-web` + `cafeos-app`).",
      "Implemented cafe onboarding workflow with CSV/Excel bulk menu import, starter templates, set-password links, and superadmin follow-up tracking.",
      "Integrated Prisma 7 + PostgreSQL persistence, GST-compliant invoicing with embedded UPI IDs, and Razorpay checkout hooks.",
    ],
    compare: {
      before: ["Separate POS & ordering tools", "Manual menu re-entry", "Paper kitchen tickets"],
      after: ["Unified POS + QR customer app", "CSV / Excel menu import", "Live kitchen queue & GST bills"],
    },
    features: [
      {
        n: "01",
        title: "GST POS & UPI BILLS",
        line: "Fast counter checkout.",
        desc: "Generate GST-compliant invoices with shop UPI QR codes, barcodes, and daily sales summaries.",
      },
      {
        n: "02",
        title: "TABLE QR & ONLINE ORDERS",
        line: "Customers order straight to kitchen.",
        desc: "Dine-in table QR scans and online orders land directly in the kitchen queue without manual re-entry.",
      },
      {
        n: "03",
        title: "CAFE ONBOARDING & CSV IMPORT",
        line: "From sign-up to first bill in minutes.",
        desc: "Set-password onboarding links, CSV/Excel menu import, starter templates, and superadmin follow-up lists.",
      },
    ],
    tech: [
      { group: "FRONTEND", items: "NEXT.JS 16 · REACT 19 · TAILWIND V4 · RECHARTS" },
      { group: "DATABASE", items: "PRISMA 7 + POSTGRESQL" },
      { group: "PAYMENTS & AUTH", items: "RAZORPAY · NEXTAUTH · NODEMAILER" },
      { group: "DEPLOYMENT", items: "VERCEL" },
    ],
    outcome:
      "Live production web deployment integrating POS billing, menu import, analytics, and customer ordering under one codebase.",
  },
  {
    id: "pingmycar",
    index: "03",
    title: "OWNERPING",
    type: "Full-Stack · Privacy",
    category: "web-saas",
    source: "github",
    year: "2026",
    featured: true,
    accent: "#2563EB",
    screenshot: "/projects/pingmycar.png",
    stack: ["Next.js 15", "Prisma 6", "PostgreSQL 17", "Better Auth", "Docker"],
    githubUrl: "https://github.com/RiteshKumarNitk/PingMyCar",
    liveUrl: "https://ping-my-car.vercel.app",
    playStoreUrl: "https://play.google.com/store/apps/details?id=app.pingmycar.pingmycar_mobile&pcampaignid=web_share",
    tagline: "REACH THE VEHICLE OWNER. NEVER EXPOSE THEIR NUMBER.",
    description:
      "A privacy-first QR contact profile for vehicles — anyone scanning the windshield QR can alert the owner without seeing their phone number or installing an app.",
    whyBuilt:
      "Leaving a phone number on a car dashboard invites spam, harassment, and privacy leaks — yet without a contact option, owners miss urgent alerts when their car blocks a gate or headlights stay on.",
    howItWorks:
      "Each registered vehicle gets a unique public token (`/v/<publicToken>`). Scanning the windshield QR opens a browser-ready contact card where visitors send a pre-set or custom alert through IP rate-limited `/api/public/*` endpoints, notifying the owner privately via Better Auth-protected sessions.",
    overview:
      "OwnerPing (PingMyCar) combines a Next.js 15 web app, public QR contact routes, an owner dashboard with live profile preview and printable QR downloads, and a live Flutter app on Google Play.",
    problem:
      "Exposed phone numbers on dashboards compromise owner privacy, while app-only parking solutions fail because passersby will not download an app just to send a 10-second alert.",
    system:
      "Single deployable Next.js 15 App Router + Prisma 6 + PostgreSQL 17 service with Better Auth cookies for web, Bearer tokens for Flutter, Google OAuth, and Docker + Nginx containerization.",
    contributions: [
      "Designed zero-PII public QR contact endpoints (`/v/<publicToken>` → IP rate-limited `/api/public/*`) so visitors reach owners without seeing phone/email.",
      "Implemented Better Auth dual-client authentication (session cookies for Next.js RSC dashboard + Bearer tokens for Flutter Google Play app).",
      "Containerized deployment with Docker + Nginx and automated Playwright unit, integration, and QR scan test suites.",
    ],
    compare: {
      before: ["Exposed phone numbers on glass", "App-download friction for visitors", "Spam risk"],
      after: ["Zero exposed phone/email", "Browser-ready QR scan in 2 sec", "IP rate-limited private alerts"],
    },
    features: [
      {
        n: "01",
        title: "ZERO-PII PUBLIC CONTACT",
        line: "No phone number or email shared.",
        desc: "Visitors message the owner through `/v/<publicToken>` without ever learning personal contact details.",
      },
      {
        n: "02",
        title: "QR PROFILE BUILDER",
        line: "Live preview & printable stickers.",
        desc: "Owners manage multiple vehicles, customize contact cards, and download ready-to-print windshield QRs.",
      },
      {
        n: "03",
        title: "MULTI-CLIENT ARCHITECTURE",
        line: "Web RSC + Google Play Flutter app.",
        desc: "Better Auth handles web cookies and mobile Bearer tokens with Playwright unit & scan test coverage.",
      },
    ],
    tech: [
      { group: "FRONTEND", items: "NEXT.JS 15 · TYPESCRIPT · TAILWIND V4 · SHADCN/UI" },
      { group: "DATABASE", items: "PRISMA 6 + POSTGRESQL 17" },
      { group: "AUTH & MOBILE", items: "BETTER AUTH + GOOGLE OAUTH + FLUTTER" },
      { group: "INFRA & TESTS", items: "DOCKER + NGINX + PLAYWRIGHT" },
    ],
    outcome:
      "Live web deployment + Google Play Android app with automated Playwright test suites covering unit, integration, and QR scan flows.",
  },
  {
    id: "bikie",
    index: "04",
    title: "BIKIE",
    type: "Mobility · Web & Play Store",
    category: "mobile-ai",
    source: "github",
    year: "2026",
    featured: true,
    accent: "#4338CA",
    screenshot: "/projects/bikie.png",
    stack: ["Next.js 16", "TypeScript", "Turborepo", "Flutter", "Vitest"],
    githubUrl: "https://github.com/RiteshKumarNitk/bikie",
    liveUrl: "https://bikie.app",
    playStoreUrl: "https://play.google.com/store/apps/details?id=com.bikie.mobile&pcampaignid=web_share",
    tagline: "TWO-WHEELER RENTALS, RIDE ROOMS & SOS SAFETY.",
    description:
      "Live mobility platform (`bikie.app` + Google Play) powering motorcycle rentals, community Rides & Ride Rooms chat, Partner portal, and a staged live-GPS SOS system.",
    whyBuilt:
      "Local two-wheeler rentals in India lacked unified booking trust, group-ride coordination, and highway SOS emergency tooling. BIKIE was built to combine rental supply with rider community retention and real safety workflows.",
    howItWorks:
      "Riders browse bikes from verified Service Providers on `bikie.app` or the Flutter Google Play app (`v12.0.8+20`), join group Rides and Ride Rooms with live messaging, and can trigger Red Alert (Emergency) or Amber Alert (Assistance) live-GPS SOS alerts.",
    overview:
      "A full Turborepo monorepo (`apps/web`, `apps/mobile` in Flutter, `@bikie/services`, `@bikie/database`) deployed live on `bikie.app` and Google Play with OpenAPI contracts and 610+ Vitest backend tests.",
    problem:
      "Fragmented local bike rentals had no unified marketplace, no community layer, and zero emergency response workflows for touring riders.",
    system:
      "Next.js 16 web + shared REST API + Flutter mobile apps for Riders and Service Providers, verified with 610+ Vitest tests and `flutter analyze`.",
    contributions: [
      "Architected a Turborepo monorepo unifying Next.js 16 web (`bikie.app`), shared REST API contracts (`openapi:generate`), and Flutter mobile (`v12.0.8+20`).",
      "Built motorcycle rental marketplace, community Rides & Ride Rooms chat, and Service Provider partner workflows.",
      "Implemented staged live-GPS Red & Amber SOS emergency flows alongside 610+ Vitest backend service tests.",
    ],
    features: [
      {
        n: "01",
        title: "RENTAL & PARTNER PLATFORM",
        line: "Riders and service providers, synced.",
        desc: "Fleet listings, partner memberships, bookings, and verification across bikie.app and Flutter.",
      },
      {
        n: "02",
        title: "RIDES & RIDE ROOMS",
        line: "Community built into mobility.",
        desc: "Organize group rides with dedicated Ride Rooms and messaging.",
      },
      {
        n: "03",
        title: "RED & AMBER SOS ALERTS",
        line: "Live GPS highway safety.",
        desc: "One-tap Red Alert (Emergency) and Amber Alert (Breakdown/Fuel/Tyre) connect nearby riders and support.",
      },
    ],
    tech: [
      { group: "MONOREPO", items: "TURBOREPO + PNPM + TYPESCRIPT" },
      { group: "WEB & API", items: "NEXT.JS 16 + OPENAPI + VITEST (610+ TESTS)" },
      { group: "MOBILE", items: "FLUTTER (GOOGLE PLAY LIVE)" },
    ],
    outcome:
      "Live at bikie.app and on Google Play Store, backed by 610/611 passing backend service tests across the monorepo.",
  },
  {
    id: "nivara",
    index: "05",
    title: "NIVARA",
    type: "Marketplace · Web & Mobile",
    category: "web-saas",
    source: "github",
    year: "2026",
    featured: false,
    accent: "#0D9488",
    screenshot: "/projects/nivara.png",
    stack: ["Next.js", "TypeScript", "PostgreSQL", "Better Auth", "Flutter"],
    githubUrl: "https://github.com/RiteshKumarNitk/PropertyOLX",
    liveUrl: "https://property99.vercel.app",
    tagline: "JAIPUR REAL ESTATE ACROSS STOREFRONT, ADMIN & APP.",
    description:
      "A residential and commercial property marketplace for Jaipur — storefront, admin moderation console, and Flutter mobile app powered by one Next.js API and PostgreSQL schema.",
    whyBuilt:
      "Regional property listings are cluttered with duplicate broker spam and stale availability because web, mobile, and moderation tools run out of sync. Nivara was built to unify listing discovery, verification moderation, and direct enquiries on one clean core.",
    howItWorks:
      "Buyers and tenants filter Jaipur localities (Jagatpura, Vaishali Nagar, Malviya Nagar, Mansarovar, Ajmer Road) by property type, shortlist homes, and message advertisers directly. Advertisers submit drafts that pass through the protected admin moderation queue before going live across web and Flutter.",
    overview:
      "Nivara (PropertyOLX) pairs a responsive Next.js storefront and protected admin dashboard with a Flutter client, backed by PostgreSQL, Better Auth, Cloudinary image hosting, and Firebase notifications.",
    problem:
      "Unmoderated property portals flood users with expired listings and split web/mobile data across separate databases.",
    system:
      "Shared domain services over PostgreSQL + Prisma, Cloudinary listing photography, Better Auth session + signed Bearer tokens for Flutter, and smoke tests (`scripts/smoke.ts`).",
    compare: {
      before: ["Disconnected web & mobile data", "Unmoderated duplicate listings", "Cluttered search"],
      after: ["Single Next.js + Postgres core", "Draft → Moderation → Publish flow", "Synced web + Flutter discovery"],
    },
    features: [
      {
        n: "01",
        title: "LOCALITY-FIRST DISCOVERY",
        line: "Built around Jaipur neighborhoods.",
        desc: "Filter flats, independent houses, villas, plots, offices, and showrooms across key Jaipur zones.",
      },
      {
        n: "02",
        title: "MODERATION PIPELINE",
        line: "Draft → Review → Publish.",
        desc: "Protected Next.js admin console manages listing approvals, banners, master data, and lead tracking.",
      },
      {
        n: "03",
        title: "UNIFIED WEB + FLUTTER API",
        line: "One database, zero drift.",
        desc: "Both the web storefront and Flutter app share Better Auth tokens, Cloudinary assets, and enquiry state.",
      },
    ],
    tech: [
      { group: "FRONTEND", items: "NEXT.JS + TYPESCRIPT + TAILWIND" },
      { group: "MOBILE", items: "FLUTTER + FIREBASE NOTIFICATIONS" },
      { group: "DATABASE", items: "POSTGRESQL + PRISMA" },
      { group: "MEDIA & AUTH", items: "CLOUDINARY + BETTER AUTH" },
    ],
    outcome:
      "Live Jaipur marketplace storefront with full documentation, API specs, security/UI audits, and smoke-tested database workflows.",
  },
  {
    id: "ricevent",
    index: "06",
    title: "RIC EVENT PORTAL",
    type: "Events · Ticketing & QR",
    category: "web-saas",
    source: "github",
    year: "2026",
    featured: false,
    accent: "#D97706",
    screenshot: "/projects/ricevent.png",
    stack: ["Next.js 15", "Neon Postgres", "Prisma 7.8", "NextAuth v5"],
    githubUrl: "https://github.com/RiteshKumarNitk/RIC-Event-Website",
    liveUrl: "https://ric-event-website-seven.vercel.app",
    tagline: "CULTURAL EVENT BOOKING & QR ENTRY PASSES.",
    description:
      "Event discovery, interactive seat selection, checkout, and instant QR pass generation for Rajasthan International Center, Jaipur.",
    whyBuilt:
      "Major cultural venues host overlapping auditorium and hall events where manual registration and paper guest lists create long entry queues. RIC Event Portal digitizes seat selection, booking, and gate verification.",
    howItWorks:
      "Visitors sign up (Google OAuth via NextAuth v5 or email credentials), browse upcoming cultural events, pick available seats interactively, complete checkout, and receive a scannable QR ticket — while admins manage events and check-ins from a protected panel.",
    overview:
      "Built on Next.js 15.3.8 (App Router + Turbopack), Neon serverless PostgreSQL, Prisma 7.8 with driver adapters, NextAuth v5 + JWT member auth (`jose`), and shadcn/ui.",
    problem:
      "Cultural venues struggled with manual seat allocation, unverified walk-in spreadsheets, and slow event entry.",
    system:
      "Next.js 15 App Router + Neon Serverless PostgreSQL + Prisma 7.8 + dual NextAuth v5 / jose JWT authentication + QR pass generation.",
    compare: {
      before: ["Manual registration forms", "No interactive seat view", "Paper guest lists at gate"],
      after: ["Live seat selection", "Instant QR entry tickets", "Role-based admin dashboard"],
    },
    features: [
      {
        n: "01",
        title: "INTERACTIVE SEAT SELECTION",
        line: "Pick seats in real time.",
        desc: "Browse cultural events and select exact seats before checkout.",
      },
      {
        n: "02",
        title: "INSTANT QR TICKETS",
        line: "Scan and enter.",
        desc: "Every confirmed booking generates a unique QR pass stored in the user's account.",
      },
      {
        n: "03",
        title: "DUAL AUTH & ADMIN PANEL",
        line: "Google OAuth + role access.",
        desc: "NextAuth v5 + jose JWT separation keeps visitor sign-up smooth and admin routes locked down.",
      },
    ],
    tech: [
      { group: "FRONTEND", items: "NEXT.JS 15.3 + SHADCN/UI + TAILWIND" },
      { group: "DATABASE", items: "NEON SERVERLESS POSTGRES + PRISMA 7.8" },
      { group: "AUTH", items: "NEXTAUTH V5 (GOOGLE OAUTH) + JOSE JWT" },
      { group: "DEPLOYMENT", items: "VERCEL" },
    ],
    outcome:
      "Live full-stack event booking and QR ticketing deployment tailored for Jaipur's premier cultural venue.",
  },
  {
    id: "jda-mobile",
    index: "07",
    title: "JDA MOBILE APP",
    type: "Citizen Services · Mobile",
    category: "govtech",
    source: "enterprise",
    year: "2023–25",
    featured: false,
    accent: "#0F6CBD",
    stack: ["Ionic", "Capacitor", "Angular", "ASP.NET Core"],
    tagline: "CITY SERVICES, IN YOUR POCKET.",
    description:
      "The JDA mobile application — puts property records, eKYC verification workflows, complaint tracking, and civic services into a single cross-platform app.",
    whyBuilt:
      "Citizens and JDA field officials had to navigate separate web portals or visit offices for routine property, complaint, and verification tasks. The mobile app was built to unify civic services behind one verified mobile identity.",
    howItWorks:
      "Users authenticate via eKYC-verified login backed by ASP.NET Core Web APIs. Citizens browse a structured service catalogue, file and track complaints with status updates, while officials complete verification approvals directly on mobile.",
    overview:
      "A cross-platform Ionic + Capacitor + Angular mobile application for Jaipur Development Authority services backed by ASP.NET Core APIs and SQL Server.",
    problem:
      "Each civic service lived on a different portal or required an office visit, and every service re-verified identity from scratch.",
    system:
      "Ionic + Capacitor + Angular client communicating with ASP.NET Core REST APIs and SQL Server with eKYC + role-based access control.",
    contributions: [
      "Built cross-platform Ionic + Capacitor + Angular citizen workflows connected to ASP.NET Core Web APIs.",
      "Implemented official and citizen eKYC digital verification flows eliminating repeated manual paperwork.",
    ],
    compare: {
      before: ["Separate portals per service", "Repeated paperwork", "No tracking after submission"],
      after: ["One app, one identity", "eKYC-verified login", "Live status for every request"],
    },
    features: [
      {
        n: "01",
        title: "SERVICE CATALOGUE",
        line: "Every service, one place.",
        desc: "Property records, complaints, and civic services structured as a clear mobile catalogue.",
      },
      {
        n: "02",
        title: "eKYC VERIFICATION",
        line: "Verified once, used everywhere.",
        desc: "Digital verification workflows for citizens and JDA officials cut out repeated paperwork.",
      },
      {
        n: "03",
        title: "LIVE COMPLAINT TRACKING",
        line: "Your request, in your pocket.",
        desc: "Real-time status timeline on every submission from filing to resolution.",
      },
    ],
    tech: [
      { group: "MOBILE", items: "IONIC + CAPACITOR + ANGULAR" },
      { group: "BACKEND", items: "ASP.NET CORE WEB API" },
      { group: "DATABASE", items: "SQL SERVER" },
      { group: "AUTH", items: "eKYC + ROLE-BASED ACCESS" },
    ],
    outcome:
      "Consolidated multiple civic workflows into one cross-platform mobile surface with eKYC verification and real-time complaint tracking.",
  },
  {
    id: "gis",
    index: "08",
    title: "GIS MAPPING",
    type: "Infrastructure · GIS",
    category: "govtech",
    source: "enterprise",
    year: "2024–25",
    featured: true,
    accent: "#0E9F8A",
    stack: ["GIS SDK", "ASP.NET Core", "React.js", "SQL Server"],
    tagline: "THE CITY, MAPPED AND QUERYABLE.",
    description:
      "GIS-Based Rajasthan Government Mapping System — roads, utilities, and civic infrastructure rendered as searchable spatial records.",
    whyBuilt:
      "City road and utility data lived in static CAD drawings and scattered files, forcing engineers to dig manually to check what lay beneath a road or zone. GIS Mapping turns static infrastructure records into an interactive, queryable map.",
    howItWorks:
      "Roads, water lines, plots, and street assets are stored with geospatial coordinates and department attributes in SQL Server. Engineers toggle department layers, run spatial searches by zone or asset ID, and push live field updates directly onto the map.",
    overview:
      "A GIS-based infrastructure management and mapping system for Rajasthan government assets integrating interactive map layers with ASP.NET Core REST APIs and spatial SQL Server storage.",
    problem:
      "Infrastructure data was locked in static drawings with no spatial search or live layer filtering across departments.",
    system:
      "React + interactive Map SDK frontend backed by ASP.NET Core APIs and spatial SQL Server queries organized by department layers.",
    contributions: [
      "Integrated interactive GIS map layers (roads, water lines, street lights, properties) with ASP.NET Core spatial APIs.",
      "Built road information management workflows (RIMS) and attribute search replacing static CAD drawings.",
      "Optimized spatial SQL Server queries for responsive multi-layer map rendering across zones.",
    ],
    compare: {
      before: ["Static CAD drawings", "Data locked in files", "No spatial search"],
      after: ["Live map of assets", "Queryable records", "Department layers, always current"],
    },
    features: [
      {
        n: "01",
        title: "MAP-FIRST RECORDS",
        line: "Assets with coordinates and attributes.",
        desc: "Click any feature on the map to inspect road specs, installation dates, and ownership.",
      },
      {
        n: "02",
        title: "DEPARTMENT LAYERS",
        line: "Each team, its own view.",
        desc: "Toggle water lines, roads, street lights, and property layers independently.",
      },
      {
        n: "03",
        title: "SPATIAL SEARCH",
        line: "Ask the map questions.",
        desc: "Locate road networks and assets by area or attribute in seconds.",
      },
    ],
    tech: [
      { group: "MAPS", items: "GIS / INTERACTIVE MAP SDK" },
      { group: "BACKEND", items: "ASP.NET CORE REST APIS" },
      { group: "DATABASE", items: "SQL SERVER (SPATIAL)" },
      { group: "FRONTEND", items: "REACT.JS" },
    ],
    outcome:
      "Transformed static infrastructure drawings into a queryable spatial system for government engineering teams.",
  },
  {
    id: "convertertool",
    index: "09",
    title: "CONVERTER SUITE",
    type: "Web Utility · Privacy-First",
    category: "web-saas",
    source: "github",
    year: "2025–26",
    featured: false,
    accent: "#4F46E5",
    screenshot: "/projects/convertertool.png",
    stack: ["React 18", "TypeScript", "PDF.js", "Tesseract OCR", "TF.js"],
    githubUrl: "https://github.com/RiteshKumarNitk/ConverterTool",
    liveUrl: "https://converter-tool-chi.vercel.app",
    tagline: "CLIENT-SIDE PDF, OCR & E-SIGNATURE SUITE.",
    description:
      "An all-in-one browser document & image toolkit — Image to PDF, PDF Split/Merge/Compress, E-Signatures, OCR text extraction, and image upscaling without server uploads.",
    whyBuilt:
      "Most online PDF and image converters force users through paywalls, ads, or upload private contracts and IDs to unknown servers. ConverterTool was built so every conversion, signature, and OCR job executes right inside the user's browser.",
    howItWorks:
      "Files stay local in browser memory: `pdf-lib` and `pdfjs-dist` handle merging, splitting, rendering, and compression; `signature_pad` captures handwritten e-signatures onto PDFs; `tesseract.js` extracts text via OCR; and `@tensorflow/tfjs` + `upscaler` enhance images client-side before ZIP/PDF export.",
    overview:
      "A comprehensive client-side document & image processing suite built with React 18, TypeScript, Vite, `pdf-lib`, `pdfjs-dist`, `tesseract.js`, `signature_pad`, and TensorFlow.js.",
    problem:
      "Simple document workflows expose sensitive files to third-party servers and split basic PDF/image tasks across dozens of sites.",
    system:
      "Pure client-side processing pipeline combining PDF manipulation (`pdf-lib`, `pdfjs-dist`), canvas signatures, client OCR (`tesseract.js`), EXIF handling, and drag-and-drop page reordering.",
    compare: {
      before: ["Server file uploads", "Privacy exposure on IDs/contracts", "Scattered single-purpose tools"],
      after: ["100% browser-local processing", "8+ PDF/Image/OCR tools in one", "Instant ZIP & PDF export"],
    },
    features: [
      {
        n: "01",
        title: "FULL PDF WORKBENCH",
        line: "Merge, split, compress & convert.",
        desc: "Drag-and-drop page ordering (`@hello-pangea/dnd`), image-to-PDF, PDF-to-image, and compression in-browser.",
      },
      {
        n: "02",
        title: "E-SIGNATURES & OCR",
        line: "Sign and extract text locally.",
        desc: "Draw signatures via `signature_pad` onto documents and run Tesseract OCR without external API calls.",
      },
      {
        n: "03",
        title: "BATCH IMAGE TOOLS",
        line: "Rename, upscale & package.",
        desc: "TensorFlow.js image upscaling, bulk renaming, and `jszip` archive downloads.",
      },
    ],
    tech: [
      { group: "FRONTEND", items: "REACT 18 · TYPESCRIPT · VITE" },
      { group: "PDF ENGINE", items: "PDF-LIB · PDFJS-DIST · JSPDF" },
      { group: "AI & OCR", items: "TESSERACT.JS · TENSORFLOW.JS · UPSCALER" },
      { group: "DEPLOYMENT", items: "VERCEL" },
    ],
    outcome:
      "Live browser-first document suite handling PDF, OCR, e-signatures, and image workflows with zero server-side file retention.",
  },

  /* ---------- Additional Public GitHub & SaaS Projects ---------- */

  {
    id: "dosewise",
    index: "10",
    title: "DOSEWISE (REMINDME)",
    type: "Healthcare · Web & Flutter",
    category: "mobile-ai",
    source: "github",
    year: "2026",
    featured: false,
    accent: "#6366F1",
    screenshot: "/projects/dosewise.png",
    stack: ["Flutter", "Dart", "Offline-First DB", "Firebase", "Web Portal"],
    githubUrl: "https://github.com/RiteshKumarNitk/RemindMe",
    liveUrl: "https://remind-me-indol.vercel.app",
    tagline: "OFFLINE MEDICINE REMINDERS & CARE RECORDS.",
    description:
      "An elderly-first offline Flutter medicine reminder app paired with a live web healthcare portal for doctor slot discovery, queue tokens, and linked prescriptions.",
    whyBuilt:
      "Elderly patients miss medication when reminder apps demand internet or complex navigation, and families lose paper prescriptions between clinic visits. DoseWise keeps daily medicine prompts simple offline while linking appointments and records online.",
    howItWorks:
      "On mobile, the local database drives reliable offline alarms with oversized TAKEN / SNOOZE / SKIP actions and optional Firebase caregiver missed-dose alerts. On web (`remind-me-indol.vercel.app`), patients search clinics, book real doctor slots, get queue tokens, and keep visit prescriptions attached.",
    overview:
      "Combines an Android-first Flutter reminder app (`RemindMe`) with a deployed web healthcare booking & prescription records portal (`DoseWise`).",
    problem:
      "Cluttered health apps overwhelm seniors, and offline gaps break critical medication schedules.",
    system:
      "Offline-first local DB source of truth on Flutter + optional Firebase Auth/Firestore caregiver sync + live web portal on Vercel.",
    features: [
      {
        n: "01",
        title: "ELDERLY-FIRST REMINDERS",
        line: "Huge TAKE MEDICINE action.",
        desc: "One clear 'Next Medicine' card with TAKEN, SNOOZE, and SKIP notification actions.",
      },
      {
        n: "02",
        title: "CAREGIVER ADHERENCE SYNC",
        line: "Missed-dose alerts for family.",
        desc: "Optional Firebase Auth + Firestore sync notifies caregivers if a scheduled dose is missed.",
      },
      {
        n: "03",
        title: "DOCTOR SLOTS & RECORDS",
        line: "Search, book, visit, keep records.",
        desc: "Live web portal for verified clinic availability, queue tokens, and persistent visit prescriptions.",
      },
    ],
    tech: [
      { group: "MOBILE", items: "FLUTTER + DART (OFFLINE-FIRST)" },
      { group: "CLOUD SYNC", items: "FIREBASE AUTH + FIRESTORE" },
      { group: "WEB", items: "VERCEL DEPLOYMENT" },
    ],
    outcome:
      "Live healthcare portal + documented Flutter app (Play Store release checklist & caregiver sync ready).",
  },
  {
    id: "fabriq",
    index: "11",
    title: "FABRIQ ERP",
    type: "Enterprise · SaaS ERP",
    category: "web-saas",
    source: "github",
    year: "2026",
    featured: false,
    accent: "#7C3AED",
    stack: ["Next.js 14", "NestJS 10", "Prisma", "PostgreSQL", "Zod"],
    githubUrl: "https://github.com/RiteshKumarNitk/FabriQ",
    tagline: "MULTI-TENANT GARMENT MANUFACTURING ERP.",
    description:
      "Production-grade apparel manufacturing SaaS covering Procurement (PR → PO → GRN → 4-point inspection) and Cutting Room ledger (rolls, SVG markers, lay plans, waste tracking).",
    whyBuilt:
      "Garment factories lose significant fabric margin on floor spreadsheets where roll defects, marker efficiency, and cutting waste go unrecorded. FabriQ was built as a traceable, multi-tenant ERP alternative.",
    howItWorks:
      "Each factory runs in an isolated tenant with RBAC permissions enforced at the Prisma query layer. Procurement tracks Supplier → PR → PO → GRN → 4-Point Fabric Inspection → Warehouse Stock, feeding concurrency-safe roll ledgers, interactive SVG marker planning, lay plans, and cutting waste reports across 42 UI pages.",
    overview:
      "A pnpm monorepo (`apps/web` in Next.js 14 + TanStack Table, `apps/api` in NestJS 10, `packages/database` tenant-scoped Prisma client, `packages/shared` RBAC catalog).",
    problem:
      "Apparel factories lack transaction-level traceability between fabric procurement, 4-point quality inspection, and cutting room consumption.",
    system:
      "NestJS 10 API + Next.js 14 frontend + query-layer tenant-isolated PostgreSQL/Prisma with concurrency-safe roll transaction ledgers.",
    features: [
      {
        n: "01",
        title: "PROCUREMENT TO 4-POINT QC",
        line: "PR → PO → GRN → Inspection → Stock.",
        desc: "Every incoming fabric roll is inspected, graded, and logged into warehouse stock.",
      },
      {
        n: "02",
        title: "CUTTING ROOM & SVG MARKERS",
        line: "Track every yard and waste ratio.",
        desc: "Roll ledgers, defect logs, interactive SVG marker canvas, lay plans, and actual cutting consumption.",
      },
      {
        n: "03",
        title: "QUERY-LAYER TENANT ISOLATION",
        line: "Enterprise multi-tenant RBAC.",
        desc: "42 usable pages and 15 admin CRUD entities backed by tenant-scoped Prisma clients.",
      },
    ],
    tech: [
      { group: "FRONTEND", items: "NEXT.JS 14 · TANSTACK TABLE · REACT HOOK FORM · ZOD" },
      { group: "BACKEND", items: "NESTJS 10 + TYPESCRIPT" },
      { group: "DATABASE", items: "PRISMA + POSTGRESQL (TENANT-SCOPED)" },
    ],
    outcome:
      "Phases 1–2 (Platform Foundation & Procurement + Cutting Room Ledger) implemented across 42 UI pages with full RBAC.",
  },
  {
    id: "snapideas",
    index: "12",
    title: "SNAPIDEAS",
    type: "AI · Play Store & API",
    category: "mobile-ai",
    source: "github",
    year: "2026",
    featured: false,
    accent: "#EC4899",
    screenshot: "/projects/snapideas.png",
    stack: ["Flutter", "Dart", "TypeScript API", "Supabase", "Play Store"],
    githubUrl: "https://github.com/RiteshKumarNitk/photo_ideas",
    liveUrl: "https://photo-ideas-api.vercel.app",
    playStoreUrl: "https://play.google.com/store/apps/details?id=com.riteshkumar.photo_ideas_app&hl=en_IN",
    tagline: "AI-ASSISTED POSE DISCOVERY.",
    description:
      "A published Flutter app on Google Play (`2★` on GitHub) paired with a TypeScript API helping photographers and creators find and frame poses during shoots.",
    whyBuilt:
      "Creators waste shoot time scrolling disorganized social boards trying to pick a pose. SnapIdeas organizes pose ideas and framing tips into an instant mobile pocket guide.",
    howItWorks:
      "The Flutter app fetches categorized pose references, face-filter inspirations, and quotes from a TypeScript REST API (`photo_ideas-api`) and Supabase backend so users can filter by mood or setting mid-shoot.",
    overview:
      "Cross-platform Flutter app (`photo_ideas`) published on Google Play, backed by a dedicated TypeScript REST API deployed on Vercel and Supabase schemas.",
    problem:
      "Disorganized inspiration feeds slow down live photography sessions.",
    system:
      "Flutter client + TypeScript API on Vercel + Supabase storage and SQL schemas.",
    features: [
      {
        n: "01",
        title: "CURATED POSE GUIDES",
        line: "Structured by mood and setting.",
        desc: "Quickly browse framing references during a live shoot.",
      },
      {
        n: "02",
        title: "DEDICATED TYPESCRIPT API",
        line: "photo_ideas-api on Vercel.",
        desc: "Serves structured pose data and categories to the Flutter client.",
      },
    ],
    tech: [
      { group: "MOBILE", items: "FLUTTER + DART (GOOGLE PLAY LIVE)" },
      { group: "BACKEND", items: "TYPESCRIPT API + SUPABASE" },
      { group: "HOSTING", items: "VERCEL" },
    ],
    outcome:
      "Published live on Google Play Store and most-starred repository on GitHub (2★ + companion API).",
  },
  {
    id: "kaiindia",
    index: "13",
    title: "KAI INDIA (KARATE ASSOCIATION)",
    type: "National Sports Federation · Web",
    category: "web-saas",
    source: "github",
    year: "2026",
    featured: true,
    accent: "#DC2626",
    screenshot: "/projects/kaiindia.png",
    stack: ["Next.js 16", "React 19", "TypeScript", "@svg-maps/india", "Node Crypto HMAC"],
    githubUrl: "https://github.com/RiteshKumarNitk/kaiindia",
    liveUrl: "https://kaiindia.vercel.app/",
    tagline: "NATIONAL SPORTS FEDERATION PLATFORM & VERIFICATION.",
    description:
      "Official pre-launch web platform for the Karate Association of India — 40+ App Router pages covering governance, RTI, interactive India state association mapping, 2-step membership intake, and HMAC-hardened certificate verification.",
    whyBuilt:
      "National sports federations need transparent public governance, accessible rules and RTI disclosures, state-unit discovery, and tamper-resistant certificate verification — without leaking unapproved placeholder data before official sign-off.",
    howItWorks:
      "Public routes filter records through `published()` (`lib/content-status.ts`) so only approved content renders. Server-simplified `@svg-maps/india` paths power a `?state=<code>` explorer (`AssociateStatesExplorer.tsx`), while `POST /api/certificate-verification` enforces same-origin checks, hashed-IP dual-window rate limits, and constant-time HMAC-SHA256 Aadhaar last-4 verification (returning 503 `unavailable` until an approved India-region database is connected).",
    overview:
      "Built on Next.js 16.4.6, React 19.3, and TypeScript 5.9, KAI India serves as the official digital hub for athletes, coaches, referees, and state associations — combining editorial federation architecture with strict security and pre-launch content controls.",
    problem:
      "Sports bodies often expose incomplete placeholder records or rely on unverified manual forms and insecure name-only certificate lookups.",
    system:
      "Decoupled typed content modules (`content/*.ts`) gated by `content-status.ts`, server-rendered simplified SVG India map (`lib/svg-path.ts`), accessible multi-step forms with honeypot spam checks, and `node:crypto` HMAC certificate verification.",
    contributions: [
      "Server-rendered `@svg-maps/india` vector map with build-time polygon simplification (`lib/svg-path.ts`) and URL-synced `?state=<code>` explorer.",
      "Security-hardened `POST /api/certificate-verification` route with same-origin guard, hashed-IP rate limiting (5/min, 20/hr), and `timingSafeEqual` HMAC-SHA256 Aadhaar last-4 matching.",
      "2-step Club/Academy membership form revealing fees only on Step 2 (never trusted from client) plus content-status gating (`published()`).",
    ],
    scopeStatus: [
      { label: "FULLY IMPLEMENTED", text: "40+ App Router federation routes, interactive India state map, client-validated Contact & 2-step Membership forms, and HMAC verification logic." },
      { label: "ENV / DB GATED", text: "Certificate lookup (`getCertificateRepository()` returns null → 503 unavailable) and form submission endpoints (`endpoint: null`) stay safely disabled until association DB/credentials are supplied." },
      { label: "PRE-LAUNCH / UI", text: "`ComingSoon` panels mark sections awaiting official federation records (athlete/coach logins, galleries)." },
    ],
    features: [
      {
        n: "01",
        title: "INTERACTIVE INDIA STATE EXPLORER",
        line: "Server-simplified SVG map + URL history.",
        desc: "Maps all states and UTs via `@svg-maps/india` with keyboard list/dropdown parity and `?state=` query state.",
      },
      {
        n: "02",
        title: "HMAC CERTIFICATE VERIFICATION API",
        line: "Constant-time Aadhaar last-4 verification.",
        desc: "Validates type, serial, name, and serial-bound HMAC-SHA256 fingerprints with dual-window rate limits and zero PII logging.",
      },
      {
        n: "03",
        title: "ACCESSIBLE 2-STEP MEMBERSHIP & FORMS",
        line: "Validated inputs + honest fallback.",
        desc: "Indian mobile regex, honeypot spam protection, and transparent pre-launch notices when submission endpoints are disabled.",
      },
    ],
    tech: [
      { group: "FRONTEND", items: "NEXT.JS 16.4 · REACT 19.3 · TYPESCRIPT 5.9" },
      { group: "MAPS & UI", items: "@SVG-MAPS/INDIA · CUSTOM SVG SIMPLIFIER · BARLOW / INTER" },
      { group: "SECURITY", items: "NODE:CRYPTO HMAC-SHA256 · TIMINGSAFEEQUAL · RATE LIMITER" },
      { group: "DEPLOYMENT", items: "VERCEL (KAIINDIA.VERCEL.APP)" },
    ],
    outcome:
      "Live pre-launch deployment at kaiindia.vercel.app (HTTP 200 across federation, map, and verification routes) with zero unapproved data leakage.",
  },
  {
    id: "bahikhata",
    index: "14",
    title: "BAHIKHATA",
    type: "Fintech · Billing & Ledger",
    category: "web-saas",
    source: "github",
    year: "2026",
    featured: false,
    accent: "#2563EB",
    screenshot: "/projects/bahikhata.png",
    stack: ["Next.js", "TypeScript", "Prisma", "PostgreSQL"],
    githubUrl: "https://github.com/RiteshKumarNitk/biilingapps",
    liveUrl: "https://biilingapps.vercel.app",
    tagline: "DIGITAL BUSINESS LEDGER & INVOICING.",
    description:
      "A Vyapar-inspired business billing and BahiKhata ledger web app for managing invoices, finances, and party accounts with authenticated workspaces.",
    whyBuilt:
      "Small traders and shopkeepers still rely on paper bahikhata notebooks that make GST invoicing and party balance tracking error-prone.",
    howItWorks:
      "Businesses sign into an authenticated Next.js + Prisma workspace backed by PostgreSQL to record transactions, generate bills, and track account balances digitally.",
    overview:
      "Full-stack Next.js + Prisma billing & ledger platform (`biilingapps.vercel.app`).",
    problem:
      "Paper accounting books lack automated invoice generation and real-time balance visibility.",
    system:
      "Next.js App Router + Prisma ORM + PostgreSQL persistence.",
    features: [
      {
        n: "01",
        title: "AUTHENTICATED LEDGER",
        line: "Secure account workspaces.",
        desc: "Role-gated business billing and ledger accounts powered by Prisma + Postgres.",
      },
    ],
    tech: [
      { group: "FRONTEND", items: "NEXT.JS + TYPESCRIPT" },
      { group: "DATABASE", items: "PRISMA + POSTGRESQL" },
    ],
    outcome:
      "Live billing and accounting platform deployed at biilingapps.vercel.app.",
  },
  {
    id: "mobi",
    index: "15",
    title: "MOBI (BABA COMMUNICATION)",
    type: "B2B eCommerce · Full-Stack",
    category: "web-saas",
    source: "github",
    year: "2026",
    featured: true,
    accent: "#0284C7",
    screenshot: "/projects/mobi.png",
    gallery: [
      { src: "/projects/mobi.png", caption: "BabaComm Storefront & Category Catalog (mobi-nine-sooty.vercel.app)" },
      { src: "/projects/mobi-quickorder.png", caption: "B2B SKU Quick Order Workbench (/quick-order)" },
    ],
    stack: ["Next.js 15", "React 19", "Express 4", "Prisma 6", "PostgreSQL", "Razorpay", "Vitest"],
    githubUrl: "https://github.com/RiteshKumarNitk/Mobi",
    liveUrl: "https://mobi-nine-sooty.vercel.app/",
    tagline: "B2B MOBILE SPARE PARTS ECOMMERCE & ADMIN SUITE.",
    description:
      "Full-stack B2B mobile spare parts platform for repair shops and retailers (`BabaComm`) — SKU catalog, tiered box pricing, paste-to-order `/quick-order`, Razorpay + COD checkout, GST invoices, and 14-route `/admin` operations console.",
    whyBuilt:
      "Mobile repair shops sourcing displays, batteries, and spare parts normally order over fragmented phone calls and WhatsApp price sheets, making bulk pricing, stock checks, and GST invoicing slow and error-prone.",
    howItWorks:
      "A Prisma + Neon PostgreSQL core powers both the Next.js 15 storefront + `/admin` panel (`apps/web`) and the Express 4 REST API (`apps/api` with OpenAPI 3.0 docs). Buyers filter parts by category/brand or paste `SKU xQTY` lists in `/quick-order`; checkout computes server-authoritative box pricing, decrements stock atomically, verifies Razorpay webhooks idempotently, and generates CGST/SGST invoices.",
    overview:
      "Baba Communication (`Mobi`) is an npm workspace monorepo (`apps/web` + `apps/api`) engineered with production financial and inventory safeguards: phone-OTP auth with refresh-token replay revocation, optimistic order state-machine transitions (`ORDER_FLOW`), atomic stock checks (`takeStock`), and Vitest + Supertest integration coverage.",
    problem:
      "Wholesale spare-part distributors lacked searchable SKU catalogs, automated bulk box pricing, GST-compliant invoicing, and concurrency-safe stock/payment workflows.",
    system:
      "Next.js 15 App Router storefront + 14-page `/admin` console alongside an Express 4 + Prisma 6 + PostgreSQL REST API, Razorpay raw-body webhook verifier, and Vitest/Supertest + Playwright test suites.",
    contributions: [
      "Server-authoritative pricing & atomic inventory (`takeStock()` + `ORDER_FLOW` optimistic state machine inside `prisma.$transaction`) preventing overselling and race conditions.",
      "Hardened Razorpay checkout & raw-body HMAC webhook handler with `PaymentEvent` unique-ID deduplication, plus CGST/SGST GST invoice generation (`lib/invoice.ts`).",
      "B2B `SKU xQTY` Quick Order parser (`/quick-order`), device-ID guest carts, phone-OTP auth with refresh-token reuse revocation, and 14-module `/admin` console with CSV product import.",
    ],
    scopeStatus: [
      { label: "FULLY IMPLEMENTED", text: "706-line Prisma schema, Express API + OpenAPI 3.0, Next.js storefront, Quick Order, guest tracking, 14 `/admin` modules, GST invoices, and Vitest + Supertest suites." },
      { label: "ENV / PROVIDER GATED", text: "SMS OTP uses `OTP_DEBUG` in dev without SMS gateway keys; Razorpay falls back cleanly to COD when payment keys are unconfigured; Swagger `/api/docs` requires `API_DOCS_ENABLED=true`." },
      { label: "NOT IN REPO", text: "Root README mentions a companion Android app, while the repository houses `apps/api` and `apps/web` only." },
    ],
    features: [
      {
        n: "01",
        title: "B2B QUICK ORDER & BULK PRICING",
        line: "Paste SKUs, auto-apply box rates.",
        desc: "Shopkeepers paste `SKU-CODE x10` lines on `/quick-order`; server merges quantities and applies `boxPrice` thresholds automatically.",
      },
      {
        n: "02",
        title: "RAZORPAY WEBHOOK & ORDER MACHINE",
        line: "Idempotent payments & GST invoices.",
        desc: "Raw-body HMAC webhook verification with `PaymentEvent` deduplication, `ORDER_FLOW` transitions, and CGST/SGST `INV-` invoices.",
      },
      {
        n: "03",
        title: "14-MODULE ADMIN OPERATIONS",
        line: "Inventory, orders, returns & CSV import.",
        desc: "Dedicated `/admin` portal with 30-day sales analytics, stock adjustment logs, RMA returns, coupons, RBAC roles, and audit logs.",
      },
    ],
    tech: [
      { group: "FRONTEND", items: "NEXT.JS 15.1 · REACT 19 · TYPESCRIPT 5.7" },
      { group: "BACKEND API", items: "EXPRESS 4.22 · ZOD · HELMET · OPENAPI 3.0" },
      { group: "DATABASE & PAY", items: "PRISMA 6.5 · POSTGRESQL (NEON) · RAZORPAY 2.9" },
      { group: "TESTING & DEPLOY", items: "VITEST · SUPERTEST · PLAYWRIGHT · VERCEL" },
    ],
    outcome:
      "Live full-stack storefront, Quick Order workbench, and `/admin` console deployed at mobi-nine-sooty.vercel.app (HTTP 200 across all tested routes).",
  },
  {
    id: "pethub",
    index: "16",
    title: "PAWSTORE (PETHUB)",
    type: "Commerce & Services · Web",
    category: "web-saas",
    source: "github",
    year: "2026",
    featured: false,
    accent: "#D97706",
    stack: ["TypeScript", "Next.js", "Service Bookings", "Admin Moderation"],
    githubUrl: "https://github.com/RiteshKumarNitk/pethub",
    tagline: "PET SHOP, VERIFIED MARKETPLACE & SERVICE BOOKINGS.",
    description:
      "A production pet-care platform combining a pet products store, verified & community pet marketplace, grooming/vet service bookings, pet profiles, and admin moderation.",
    whyBuilt:
      "Pet owners bounce between generic shopping sites, unverified classifieds, and manual salon appointments. PawStore brings products, verified adoption/marketplace listings, and service bookings together.",
    howItWorks:
      "Customers maintain pet profiles, shop pet supplies, book shop services, or submit marketplace inquiries — while shop admins moderate business-verified and community listings in a dedicated admin panel.",
    overview:
      "Full-featured pet-care commerce and booking platform built for a physical pet-care store.",
    problem:
      "Unverified pet classifieds lacked trust, and physical pet shops needed an online booking and inventory bridge.",
    system:
      "TypeScript web platform uniting eCommerce, booking workflows, pet profiles, and admin moderation.",
    features: [
      {
        n: "01",
        title: "VERIFIED MARKETPLACE",
        line: "Shop + community moderation.",
        desc: "Business-verified and community pet listings gated by admin moderation workflows.",
      },
      {
        n: "02",
        title: "PET PROFILES & BOOKINGS",
        line: "Services tailored to each pet.",
        desc: "Customers manage pet profiles, service appointments, and direct inquiries.",
      },
    ],
    tech: [
      { group: "LANGUAGE", items: "TYPESCRIPT" },
      { group: "MODULES", items: "ECOMMERCE · BOOKINGS · ADMIN MODERATION" },
    ],
    outcome:
      "1★ GitHub repository delivering end-to-end pet-care commerce, bookings, and moderation.",
  },
  {
    id: "cab-services",
    index: "17",
    title: "ARADHANA CAB SERVICES",
    type: "Travel · Booking Platform",
    category: "web-saas",
    source: "github",
    year: "2026",
    featured: false,
    accent: "#0F766E",
    stack: ["Next.js", "TypeScript", "Prisma", "pnpm"],
    githubUrl: "https://github.com/RiteshKumarNitk/Cab_services",
    tagline: "STRUCTURED CAB BOOKINGS & FLEET DISPATCH.",
    description:
      "A Next.js + Prisma + TypeScript cab booking platform (`aradhana-cab`) with seeded fleet/route catalogs and automated test verification.",
    whyBuilt:
      "Regional cab operators rely heavily on manual phone bookings with no transparent fare or trip record. Aradhana Cab digitizes route selection, booking requests, and fleet management.",
    howItWorks:
      "Built on Next.js App Router with Prisma database seeding (`prisma/seed.ts`) and TypeScript unit/integration tests (`tsx --test`), enabling structured cab discovery and booking workflows.",
    overview:
      "Full-stack Next.js + Prisma + TypeScript travel and cab services application.",
    problem:
      "Local cab services lacked structured web booking and persistent trip records.",
    system:
      "Next.js + Prisma ORM + TypeScript + `tsx --test` automated test suite.",
    features: [
      {
        n: "01",
        title: "FLEET & ROUTE BOOKING",
        line: "Prisma-backed trip data.",
        desc: "Seeded routes and cab categories backed by type-safe Prisma queries.",
      },
    ],
    tech: [
      { group: "STACK", items: "NEXT.JS + TYPESCRIPT + PRISMA + PNPM" },
      { group: "TESTING", items: "TSX --TEST" },
    ],
    outcome:
      "Type-safe cab booking architecture with Prisma seeding and automated test scripts.",
  },
  {
    id: "gympro",
    index: "18",
    title: "GYMPRO SAAS",
    type: "SaaS · Multi-Tenant Fitness",
    category: "web-saas",
    source: "github",
    year: "2026",
    featured: false,
    accent: "#F97316",
    stack: ["React 18", "Express 5", "Prisma", "Supabase", "Flutter"],
    githubUrl: "https://github.com/RiteshKumarNitk/OKComputer_GymSAAS",
    liveUrl: "https://ok-computer-gym-saas.vercel.app",
    tagline: "MULTI-TENANT GYM MANAGEMENT SAAS.",
    description:
      "Multi-tenant gym management platform with 6-role RBAC, QR attendance check-in/out, trainer scheduling, workout & diet plans, CSV export, and Flutter companion (`gymowl_app`).",
    whyBuilt:
      "Independent gyms manage member renewals, trainer schedules, and daily attendance on paper registers. GymPro provides multi-tenant isolation so multiple gym branches run cleanly on one SaaS platform.",
    howItWorks:
      "React 18 + Vite + Tailwind + react-router-dom v6 frontend pairs with an Express 5 + Prisma + Supabase backend. Members scan QR codes for check-in/out while owners, managers, and trainers manage plans and revenue analytics.",
    overview:
      "Comprehensive multi-tenant gym SaaS (`src/`, `server/`, `prisma/`, and `gymowl_app/` Flutter client) with Vitest coverage.",
    problem:
      "Fitness clubs lacked affordable multi-branch software combining QR attendance, trainer slots, and billing.",
    system:
      "React 18 + Vite + Express 5 + Prisma + Supabase Realtime + Flutter companion app.",
    features: [
      {
        n: "01",
        title: "MULTI-TENANT RBAC",
        line: "6 scoped roles.",
        desc: "Super Admin, Gym Owner, Manager, Trainer, Frontdesk, and Member permissions with tenant isolation.",
      },
      {
        n: "02",
        title: "QR ATTENDANCE & PLANS",
        line: "Check-ins, workouts & nutrition.",
        desc: "QR check-in/out tracking, trainer booking, workout/diet assignments, and CSV analytics export.",
      },
    ],
    tech: [
      { group: "FRONTEND", items: "REACT 18 + VITE + TAILWIND + SHADCN/UI" },
      { group: "BACKEND", items: "EXPRESS 5 + PRISMA + SUPABASE" },
      { group: "MOBILE", items: "FLUTTER (GYMOWL_APP)" },
    ],
    outcome:
      "1★ GitHub SaaS repository with complete architecture, security, database, and performance audit documentation.",
  },
  {
    id: "mds-interior",
    index: "19",
    title: "MDS INTERIOR",
    type: "Brand Showcase · Web",
    category: "web-saas",
    source: "github",
    year: "2026",
    featured: false,
    accent: "#78716C",
    stack: ["Next.js", "TypeScript", "GSAP", "Embla Carousel"],
    githubUrl: "https://github.com/RiteshKumarNitk/MDS-INTERIOR",
    tagline: "MOTION-DRIVEN INTERIOR DESIGN SHOWCASE.",
    description:
      "An editorial interior design showcase website built with Next.js, TypeScript, GSAP animations, Embla Carousel, and validated lead-capture forms.",
    whyBuilt:
      "Interior design studios need tactile visual storytelling, smooth gallery transitions, and reliable client enquiry forms rather than static brochure sites.",
    howItWorks:
      "Next.js App Router delivers project galleries powered by `embla-carousel-react` + autoplay, scroll/entrance choreography with `@gsap/react`, and validated enquiry forms via `@hookform/resolvers`.",
    overview:
      "Motion-focused Next.js showcase site for MDS Interior.",
    problem:
      "Static template sites failed to convey spatial craft and smooth portfolio transitions.",
    system:
      "Next.js + TypeScript + `@gsap/react` + `embla-carousel-react` + React Hook Form.",
    features: [
      {
        n: "01",
        title: "GSAP & EMBLA GALLERIES",
        line: "Smooth visual storytelling.",
        desc: "Interactive carousels and GSAP transitions built for residential & commercial interior portfolios.",
      },
    ],
    tech: [
      { group: "FRONTEND", items: "NEXT.JS + TYPESCRIPT + GSAP + EMBLA" },
    ],
    outcome:
      "Production-structured Next.js studio showcase with motion choreography and validated client lead capture.",
  },
  {
    id: "rise-and-move",
    index: "20",
    title: "RISE & MOVE",
    type: "Android · Computer Vision",
    category: "mobile-ai",
    source: "github",
    year: "2026",
    featured: false,
    accent: "#DC2626",
    stack: ["Java", "Android SDK", "Camera Tracking", "Exact Alarms"],
    githubUrl: "https://github.com/RiteshKumarNitk/rise-and-move",
    tagline: "AN ALARM ONLY MOVEMENT CAN STOP.",
    description:
      "A native Android alarm that keeps ringing until the camera verifies real physical movement — exercise reps, yoga holds, or guided breathing.",
    whyBuilt:
      "Conventional phone alarms are too easy to snooze or dismiss half-asleep. Rise & Move was built to force real physical wake-up activity before the alarm stops.",
    howItWorks:
      "Scheduled via Android exact alarms and full-screen notifications, the ringing alarm opens a camera-tracked challenge (reps, yoga, or breathing). Progress saves continuously; locking the screen or leaving the screen keeps the alarm active until the goal completes.",
    overview:
      "Native Java Android utility combining strict alarm lifecycle enforcement with camera-verified exercise detection.",
    problem:
      "Standard alarm dismissals require zero wakefulness and get bypassed subconsciously.",
    system:
      "Native Android (Java) exact alarm scheduler + foreground challenge lifecycle + real-time camera movement verification.",
    features: [
      {
        n: "01",
        title: "CAMERA-VERIFIED GOALS",
        line: "Exercise, yoga, or breathing.",
        desc: "Alarm stops only when the camera confirms completed reps or seconds of movement.",
      },
      {
        n: "02",
        title: "BYPASS-RESISTANT LIFECYCLE",
        line: "Locking the screen won't silence it.",
        desc: "Verified progress persists incrementally while the alarm stays active until completion.",
      },
    ],
    tech: [
      { group: "LANGUAGE", items: "JAVA" },
      { group: "PLATFORM", items: "ANDROID SDK · EXACT ALARMS" },
      { group: "VISION", items: "CAMERA MOVEMENT TRACKING" },
    ],
    outcome:
      "Focused native Android app solving chronic snoozing with computer-vision-verified activity.",
  },

  /* ---------- Games Category (`category: "games"`) ---------- */

  {
    id: "crazygames",
    index: "21",
    title: "CRAZYGAMES (ISLANDRUSH)",
    type: "Web Games · Arcade",
    category: "games",
    source: "github",
    year: "2026",
    featured: false,
    accent: "#9333EA",
    stack: ["JavaScript", "HTML5 Game", "CrazyGames SDK"],
    githubUrl: "https://github.com/RiteshKumarNitk/CrazyGames",
    tagline: "BROWSER ARCADE & ISLAND SURVIVAL GAMES.",
    description:
      "Browser-based web games (`IslandRush` & `IslandOutbreak`) built in JavaScript and packaged for the CrazyGames web gaming ecosystem.",
    whyBuilt:
      "Built to explore real-time browser game loops, responsive arcade controls, and CrazyGames web-portal packaging.",
    howItWorks:
      "Runs directly in the browser with JavaScript game loops, level progression, and packaged CrazyGames builds (`IslandRush_CrazyGames` & `IslandOutbreak`).",
    overview:
      "Repository housing `IslandOutbreak` and `IslandRush_CrazyGames` JavaScript browser games.",
    problem:
      "Web portal games require lightweight assets, crisp controls, and self-contained packaging.",
    system:
      "JavaScript browser game engine with CrazyGames-compatible build packaging.",
    features: [
      {
        n: "01",
        title: "ISLANDRUSH & ISLANDOUTBREAK",
        line: "Two browser game builds.",
        desc: "Includes playable source and packaged CrazyGames distribution bundles.",
      },
    ],
    tech: [
      { group: "LANGUAGE", items: "JAVASCRIPT + HTML5" },
      { group: "PLATFORM", items: "CRAZYGAMES WEB BUNDLES" },
    ],
    outcome:
      "Packaged web game builds ready for browser distribution on CrazyGames.",
  },
  {
    id: "ludo-flutter",
    index: "22",
    title: "LUDO OFFLINE",
    type: "Mobile Game · Flutter",
    category: "games",
    source: "github",
    year: "2026",
    featured: false,
    accent: "#16A34A",
    stack: ["Flutter", "Dart", "Provider", "Just Audio"],
    githubUrl: "https://github.com/RiteshKumarNitk/ludo_flutter",
    tagline: "OFFLINE BOARD GAMING FOR 2–4 PLAYERS.",
    description:
      "Offline Ludo board game for Android and iOS (`1★` on GitHub) — play 2–4 player pass-and-play against friends or computer opponents on one device.",
    whyBuilt:
      "Most mobile Ludo apps bombard players with ads, forced online logins, and bloated coin economies. Ludo Offline restores clean, instant pass-and-play tabletop fun without internet.",
    howItWorks:
      "Built with Flutter (`provider` state management, `just_audio` sound effects, `shared_preferences` persistence), players tap the dice, see only legal pawns glow, and auto-move when only one valid pawn exists under standard fixed rules.",
    overview:
      "Cross-platform offline Ludo game for Android & iOS built with Flutter & Dart.",
    problem:
      "Ad-heavy online board apps ruin quick offline family and travel games.",
    system:
      "Flutter + `provider` turn engine + `just_audio` feedback + local computer AI opponents.",
    features: [
      {
        n: "01",
        title: "2–4 PLAYERS & AI BOTS",
        line: "Friends or computer, zero internet.",
        desc: "Instant local pass-and-play or solo play against computer opponents.",
      },
      {
        n: "02",
        title: "SMART LEGAL-MOVE HINTS",
        line: "Glowing legal pawns.",
        desc: "Highlights valid moves after each dice roll and enforces standard Ludo rules cleanly.",
      },
    ],
    tech: [
      { group: "FRAMEWORK", items: "FLUTTER + DART 3" },
      { group: "STATE & AUDIO", items: "PROVIDER + JUST_AUDIO + SHARED_PREFERENCES" },
    ],
    outcome:
      "1★ GitHub repository delivering a distraction-free offline Ludo experience for Android & iOS.",
  },
  {
    id: "fingertips-game",
    index: "23",
    title: "FINGER CHOOSER (TAPPY)",
    type: "Party Game · Flutter Offline",
    category: "games",
    source: "github",
    visibility: "private",
    year: "2026",
    featured: false,
    accent: "#5A2BE0",
    stack: ["Flutter", "Dart 3.9", "Riverpod", "CustomPainter", "Offline"],
    githubUrl: "https://github.com/RiteshKumarNitk/FingerTipsGame",
    tagline: "OFFLINE MULTI-TOUCH PARTY GAME WITH TAPPY.",
    description:
      "100% offline multi-touch party app (`finger_chooser`) for Android & iOS — up to 10 fingers on screen for Finger Chooser + Dare, Team Splitter (2–4 teams), Last Man Standing, and Secret Impostor.",
    whyBuilt:
      "Group party games often force internet logins, ad breaks, or messy turn-taking. Finger Chooser lets friends drop fingers onto one screen for instant, offline roulettes, team splits, and social deduction.",
    howItWorks:
      "A `Listener` feeds raw multi-touch pointer events into `TouchTracker` (`ChangeNotifier`) bound to `CustomPainter(repaint: ...)`, updating ripples and countdown rings at 60fps without rebuilding widgets (`setState` never runs on the hot path). One `Ticker` drives animations, `ShuffleQueue` deals 72 built-in + custom prompts, and synthesized WAV effects (`tick`, `drumroll`, `fanfare`, `buzzer`, `heartbeat`) play via `audioplayers`.",
    overview:
      "Flutter 3.35+ / Dart 3.9 offline party app featuring a custom 'cartoon sticker' design system (`LilitaOne` + `Nunito`, `#2A0F5C` ink strokes), generated `Tappy` SVG mascot moods, and release builds that strip `INTERNET` permission completely.",
    problem:
      "Standard Flutter widget rebuilds lag under 10 simultaneous moving fingers, while ad-heavy party apps disrupt quick tabletop rounds.",
    system:
      "Flutter + Riverpod (`flutter_riverpod`) + `TouchTracker` (`CustomPainter`) + `Ticker` state machine (`idle → waiting → countingDown → selecting → result`) + `SharedPreferences` custom prompts.",
    contributions: [
      "Built zero-rebuild multi-touch canvas (`TouchTracker` + `CustomPainter(repaint: ...)`) handling up to 10 simultaneous fingers at smooth frame times.",
      "Implemented 4 complete game modes (`Finger Chooser + Dare`, `Team Splitter`, `Last Man Standing`, `Secret Impostor`) plus `ShuffleQueue` non-repeating prompt dealer.",
      "Synthesized 5 offline WAV sound effects (`tool/generate_sounds.dart`), generated SVG mascot assets (`Tappy`), and stripped `INTERNET` permission from release Android builds.",
    ],
    features: [
      {
        n: "01",
        title: "4 MULTI-TOUCH PARTY MODES",
        line: "Chooser, Teams, Last Man & Impostor.",
        desc: "Roulette + Truth/Dare wheel, balanced 2–4 team splitter, lift-disqualification elimination, and pass-around Secret Impostor.",
      },
      {
        n: "02",
        title: "ZERO-NETWORK OFFLINE BUILD",
        line: "Bundled fonts, SVGs & WAV audio.",
        desc: "Zero analytics, ads, or network calls — with `INTERNET` removed in `android/app/src/release/AndroidManifest.xml`.",
      },
    ],
    tech: [
      { group: "MOBILE", items: "FLUTTER · DART 3.9 · FLUTTER_RIVERPOD · CUSTOMPAINTER" },
      { group: "AUDIO & ASSETS", items: "AUDIOPLAYERS · WAKELOCK_PLUS · SYNTHESIZED WAVS" },
      { group: "STORAGE & QA", items: "SHARED_PREFERENCES · VISUAL QA GOLDEN TESTS" },
    ],
    outcome:
      "Complete offline multi-touch Flutter party game (`v1.2.0+3`) with golden visual QA coverage; source in private repo.",
  },

  /* ---------- Remaining Enterprise JDA & Private GitHub Projects ---------- */

  {
    id: "jdaservices",
    index: "24",
    title: "JDA ONLINE SERVICES",
    type: "GovTech · Web Portal",
    category: "govtech",
    source: "github",
    year: "2025–26",
    featured: false,
    accent: "#1D4ED8",
    screenshot: "/projects/jdaservices.png",
    stack: ["JavaScript", "React", "6-Step Wizard", "Vercel"],
    githubUrl: "https://github.com/RiteshKumarNitk/JDASERVICES",
    liveUrl: "https://jdaservices.vercel.app",
    tagline: "STEP-BY-STEP CITIZEN SERVICE APPLICATIONS.",
    description:
      "Guided 6-step online application workflow for JDA property services — plus bilingual infrastructure showcase briefs (`JDAJAIPUR`) for public projects.",
    whyBuilt:
      "Citizens applying for property services or reading government project briefs often drop off due to unclear document requirements and dense forms. These web portals break applications into transparent steps and readable Hindi/English briefs.",
    howItWorks:
      "Applicants walk through 6 clear stages — Select Service, Applicant Profile, Witness Profile, Property Profile, Upload Documents, and Final Submission — with upfront Aadhaar/mobile/registry checklists before starting.",
    overview:
      "Clean, citizen-friendly web portal prototype (`JDASERVICES` + `JDAJAIPUR` infrastructure brief pages) showcasing structured JDA service intake.",
    problem:
      "Unstructured multi-page government forms cause repeated document rejections and citizen confusion.",
    system:
      "Guided multi-step React workflow paired with responsive public infrastructure showcase pages deployed on Vercel.",
    features: [
      {
        n: "01",
        title: "6-STEP GUIDED INTAKE",
        line: "Clear progression before you start.",
        desc: "Shows required Aadhaar, mobile, and registry documents upfront before Step 1.",
      },
      {
        n: "02",
        title: "INFRASTRUCTURE SHOWCASE",
        line: "Bilingual public project briefs.",
        desc: "Clear project scope, budget announcement, and public impact summaries (`jdajaipur.vercel.app`).",
      },
    ],
    tech: [
      { group: "FRONTEND", items: "REACT + JAVASCRIPT" },
      { group: "DEPLOYED", items: "JDASERVICES.VERCEL.APP · JDAJAIPUR.VERCEL.APP" },
    ],
    outcome:
      "Live deployed prototypes demonstrating structured citizen onboarding and public infrastructure showcase pages.",
  },
  {
    id: "fims",
    index: "25",
    title: "FIMS",
    type: "Financial System",
    category: "govtech",
    source: "enterprise",
    year: "2023–24",
    featured: false,
    accent: "#8A5CF6",
    stack: ["ASP.NET Core", "React.js", "SQL Server", "Entity Framework"],
    tagline: "MORTGAGE OPERATIONS, MADE LEGIBLE.",
    description:
      "Financial Institution Management System — structured property mortgage lifecycle from application and valuation to sanction, repayment, and closure.",
    whyBuilt:
      "Property mortgage cases moved across desks as physical folders with zero pipeline visibility or audit trail. FIMS was built so officers, valuers, and approvers work on one traceable digital record.",
    howItWorks:
      "Each mortgage application receives a structured case record linking property details, valuation reports, sanction approvals, and repayment schedules, gated by role-based access control.",
    overview:
      "FIMS is an internal enterprise platform for managing property mortgages and institutional finance workflows.",
    problem:
      "Paper mortgage files left offices blind to bottlenecks and lacked an auditable approval trail.",
    system:
      "React.js frontend + ASP.NET Core + Entity Framework + SQL Server with RBAC across officers, verifiers, and approvers.",
    features: [
      {
        n: "01",
        title: "MORTGAGE LIFECYCLE",
        line: "Application to closure, tracked.",
        desc: "Every case carries an owner, stage, and immutable action history.",
      },
      {
        n: "02",
        title: "VALUATION & REPAYMENTS",
        line: "Property & schedule data linked.",
        desc: "Valuations and repayment schedules attach directly to the primary case record.",
      },
    ],
    tech: [
      { group: "BACKEND", items: "ASP.NET CORE · ENTITY FRAMEWORK" },
      { group: "FRONTEND", items: "REACT.JS" },
      { group: "DATABASE", items: "SQL SERVER" },
    ],
    outcome:
      "Replaced paper mortgage folders with a unified, auditable case pipeline.",
  },
  {
    id: "officers",
    index: "26",
    title: "OFFICERS DASHBOARD",
    type: "Admin Platform",
    category: "govtech",
    source: "enterprise",
    year: "2024–25",
    featured: false,
    accent: "#334155",
    stack: ["React.js", "ASP.NET Core", "SQL Server", "RBAC"],
    tagline: "THE DEPARTMENT, AT A GLANCE.",
    description:
      "Executive workspace for JDA officers — Task Manager, Meeting Calendar, Meeting Cum VC Booking, Room Management, Requisition, Allotment & Life Certificate.",
    whyBuilt:
      "Senior officers managed tasks, video-conferencing rooms, requisitions, and department metrics across separate registers and portals. The Officers Dashboard consolidates all seven operational tools into one workspace.",
    howItWorks:
      "Role-authenticated officers log in to view KPI alerts, assign tasks, schedule meetings with VC room reservations, and process requisitions, allotments, and life certificate workflows backed by optimized SQL Server stored procedures.",
    overview:
      "An internal executive dashboard and administrative suite built for JDA decision-makers.",
    problem:
      "Administrative coordination and KPI tracking were fragmented across disconnected internal registers.",
    system:
      "React.js frontend + ASP.NET Core Web API + SQL Server with query optimization and RBAC.",
    features: [
      {
        n: "01",
        title: "TASK & VC SCHEDULING",
        line: "Task Manager, Calendar & VC Booking.",
        desc: "Track officer action items and book conference/VC rooms without scheduling conflicts.",
      },
      {
        n: "02",
        title: "REQUISITION & ALLOTMENT",
        line: "Internal approvals, tracked.",
        desc: "Digital processing for room management, requisitions, allotments, and life certificates.",
      },
    ],
    tech: [
      { group: "FRONTEND", items: "REACT.JS" },
      { group: "BACKEND", items: "ASP.NET CORE WEB API" },
      { group: "DATABASE", items: "SQL SERVER · QUERY OPTIMIZATION" },
    ],
    outcome:
      "Unified seven administrative workflows and executive KPI reporting into one daily JDA workspace.",
  },
  {
    id: "ekyc",
    index: "27",
    title: "eKYC",
    type: "Identity & Security",
    category: "govtech",
    source: "enterprise",
    year: "2023–25",
    featured: false,
    accent: "#4F46E5",
    stack: ["ASP.NET Core", "REST APIs", "RBAC", "SQL Server"],
    tagline: "VERIFIED ONCE, USED EVERYWHERE.",
    description:
      "Digital eKYC verification workflows for JDA officials across web portals and mobile applications — streamlining verification and approvals.",
    whyBuilt:
      "Manual re-verification across JDA portals slowed down approvals and left inconsistent identity logs. A shared eKYC service lets officials verify once and carry trusted identity across web and mobile.",
    howItWorks:
      "Web portals and Ionic mobile apps call shared ASP.NET Core verification APIs; document checks, duplicate validations, and role permissions execute centrally with every verification recorded in an audit log.",
    overview:
      "Shared digital identity verification and RBAC service integrated across JDA web and mobile applications.",
    problem:
      "Manual identity checks across every portal wasted staff hours and lacked unified audit trails.",
    system:
      "ASP.NET Core REST APIs + SQL Server + role-based access control + immutable audit logging.",
    features: [
      {
        n: "01",
        title: "SHARED VERIFICATION API",
        line: "Web portals & mobile apps.",
        desc: "Single eKYC workflow reused across JDA applications.",
      },
      {
        n: "02",
        title: "AUDIT LOG & RBAC",
        line: "Every verification traceable.",
        desc: "Sensitive official approvals carry strict role checks and timestamped logs.",
      },
    ],
    tech: [
      { group: "BACKEND", items: "ASP.NET CORE WEB API" },
      { group: "IDENTITY", items: "eKYC + RBAC" },
      { group: "DATABASE", items: "SQL SERVER" },
    ],
    outcome:
      "Streamlined digital verification and approval workflows for JDA officials across web and mobile.",
  },
  {
    id: "treego",
    index: "28",
    title: "TREEGO",
    type: "Environment · Mobile",
    category: "govtech",
    source: "enterprise",
    year: "2024–25",
    featured: false,
    accent: "#2F9E44",
    stack: ["React.js", "Map SDK", "ASP.NET Core", "SQL Server"],
    tagline: "PLANTED, MAPPED, ACCOUNTED FOR.",
    description:
      "Geo-tagged plantation & Tree Guard tracking — maps every planted tree, tracks survival checks, and routes citizen tree-protection requests.",
    whyBuilt:
      "Urban plantation drives previously reported only paper totals with no coordinates or survival follow-ups. TreeGo makes every planted tree a mapped, monitored record.",
    howItWorks:
      "Field teams log planting events with GPS coordinates and species; follow-up survival checks attach to the same record, while citizen Tree Guard requests route to the responsible zone team.",
    overview:
      "Combines geo-tagged plantation tracking (TreeGo) and citizen Tree Guard service workflows for urban greening.",
    problem:
      "Paper plantation counts could not show which sites actually survived or needed replanting.",
    system:
      "React + Map SDK frontend with ASP.NET Core APIs and SQL Server spatial/site tracking.",
    features: [
      {
        n: "01",
        title: "GEO-TAGGED PLANTING",
        line: "Every tree on the map.",
        desc: "Stores coordinates, species, caretaker, and planting date per site.",
      },
      {
        n: "02",
        title: "SURVIVAL & GUARD TRACKING",
        line: "Follow-up that follows up.",
        desc: "Tracks survival audits and Tree Guard installations over time.",
      },
    ],
    tech: [
      { group: "FRONTEND", items: "REACT.JS + MAP SDK" },
      { group: "BACKEND", items: "ASP.NET CORE" },
      { group: "DATABASE", items: "SQL SERVER" },
    ],
    outcome:
      "Turned aggregate paper counts into a living, auditable map of urban plantation survival.",
  },
  {
    id: "rims",
    index: "29",
    title: "RIMS & SCHEME SYSTEMS",
    type: "Records & Field Ops",
    category: "govtech",
    source: "enterprise",
    year: "2022–24",
    featured: false,
    accent: "#9A3412",
    stack: ["ASP.NET MVC 5", "Ionic", "SQL Server", "REST APIs"],
    tagline: "RECORDS, TRANSFERS & FIELD ATTENDANCE.",
    description:
      "Road & Infrastructure Records (RIMS), Scheme Transfer workflows, and Guard Attendance tracking — digitizing JDA internal records and site operations.",
    whyBuilt:
      "Operational registers, zone-to-zone scheme allotment transfers, and site guard muster rolls lived in physical files and folders. Digitizing them gave departments searchable records and verified field logs.",
    howItWorks:
      "Staff search road/infrastructure records with attached documents in RIMS, process zone transfer approvals with audit trails in Scheme Transfer, and record verified site check-ins in Guard Attendance.",
    overview:
      "Core internal JDA enterprise modules built with ASP.NET MVC 5, Ionic, and SQL Server.",
    problem:
      "Physical registers and email-based approvals created delays and missing audit trails across JDA zones.",
    system:
      "ASP.NET MVC 5 web portals + Ionic mobile check-in + SQL Server stored procedures and role approvals.",
    features: [
      {
        n: "01",
        title: "RIMS SEARCH & DOCS",
        line: "Road & asset records indexed.",
        desc: "Full-text search with files attached directly to infrastructure records.",
      },
      {
        n: "02",
        title: "SCHEME TRANSFER & GUARD SHIFTS",
        line: "Auditable zone & site ops.",
        desc: "Structured transfer approvals and digital guard shift attendance logs.",
      },
    ],
    tech: [
      { group: "WEB & MOBILE", items: "ASP.NET MVC 5 + IONIC" },
      { group: "DATABASE", items: "SQL SERVER · STORED PROCEDURES" },
    ],
    outcome:
      "Replaced physical registers and manual handoffs with searchable, auditable digital workflows.",
  },
  {
    id: "itacademy-system",
    index: "30",
    title: "HEXA IT ACADEMY",
    type: "Desktop Exam Suite · Python",
    category: "web-saas",
    source: "github",
    visibility: "private",
    year: "2026",
    featured: false,
    accent: "#0369A1",
    stack: ["Python", "Tkinter", "pywin32 COM", "python-docx", "openpyxl", "PyInstaller"],
    githubUrl: "https://github.com/RiteshKumarNitk/ITAcademy_System",
    tagline: "WINDOWS SINGLE-EXE WORD & EXCEL EXAM SUITE.",
    description:
      "Single-executable Windows desktop practical exam & auto-grading platform (`HexaITAcademy.exe`) for MS Word and Excel assessments, supporting multi-session RDP labs and admin test management.",
    whyBuilt:
      "Computer training institutes conducting practical MS Word and Excel exams needed automated grading, anti-tamper student isolation, and one-file Windows deployment instead of separate fragile scripts and manual paper checking.",
    howItWorks:
      "Packaged via PyInstaller (`HexaITAcademy.exe`), the Tkinter Test Library launches Word & Excel assessments in isolated child processes (`--module word` / `--module excel`) so Microsoft Office COM instances stay separate. Students use an always-on-top floating timer + task toolbar while `python-docx`, `openpyxl`, and `pywin32` grade formatting/formulas; `ADMIN LOGIN` unlocks test catalog management, combined results, and multi-test activation.",
    overview:
      "Python Windows desktop suite (`dashboard.py`, `word_test`, `excel_test`, `multi_test_catalog.py`, `admin_auth.py`, `shared_student_session.py`) designed for single-EXE lab and RDP multi-session deployments.",
    problem:
      "Shared Office COM state crashed multi-test runs, and manual grading of Word/Excel formatting tasks consumed instructor hours.",
    system:
      "Python + Tkinter UI + PyInstaller `--onefile` self-relaunching sub-processes + `pywin32` Office COM + `python-docx` / `openpyxl` / `lxml` grading + `%LOCALAPPDATA%` isolation.",
    contributions: [
      "Engineered PyInstaller single-EXE architecture (`HexaITAcademy.exe`) that re-launches itself with `--module word` / `--module excel` to isolate Microsoft Office COM instances.",
      "Built single-window Test Library + role-gated `ADMIN LOGIN` tabs (Word/Excel Management, Combined Results, Multi-Test Activation & Payment Requests).",
      "Implemented combined floating always-on-top Word timer + task instruction toolbar and automated student attempt history.",
    ],
    features: [
      {
        n: "01",
        title: "ISOLATED WORD & EXCEL ENGINES",
        line: "Automated Office COM practical grading.",
        desc: "Grades real MS Word & Excel formatting and formulas via `pywin32`, `python-docx`, and `openpyxl`.",
      },
      {
        n: "02",
        title: "SINGLE-WINDOW ADMIN & LAB MODE",
        line: "RDP-ready student & admin workflows.",
        desc: "Token-gated admin tabs, shared student session isolation, and `%LOCALAPPDATA%` storage per lab machine.",
      },
    ],
    tech: [
      { group: "DESKTOP & OFFICE", items: "PYTHON · TKINTER · PYWIN32 COM · PYTHON-DOCX · OPENPYXL" },
      { group: "PACKAGING", items: "PYINSTALLER SINGLE-EXE · WINDOWS RDP MULTI-SESSION" },
    ],
    outcome:
      "Packaged Windows desktop assessment suite with QA regression checks (`RUN_QA_CHECKS.bat`) and Hindi/English lab documentation.",
  },
  {
    id: "iptl",
    index: "31",
    title: "IPTL (INNOVATEX TECHNOLOGY)",
    type: "Engineering Agency · Next.js",
    category: "web-saas",
    source: "github",
    year: "2026",
    featured: true,
    accent: "#0284C7",
    screenshot: "/projects/iptl.png",
    gallery: [
      { src: "/projects/iptl.png", caption: "InnovateX Technology Homepage (iptl-ashen.vercel.app)" },
      { src: "/projects/iptl-estimate.png", caption: "Interactive INR Price Estimator (/estimate)" },
    ],
    stack: ["Next.js 16", "React 19", "Tailwind v4", "Framer Motion", "Resend API", "Docker"],
    githubUrl: "https://github.com/RiteshKumarNitk/IPTL",
    liveUrl: "https://iptl-ashen.vercel.app/",
    tagline: "SOFTWARE AGENCY PLATFORM, COST ESTIMATOR & APP HUB.",
    description:
      "Full commercial web platform for InnovateX Technology Pvt. Ltd. — featuring an interactive INR project cost estimator (`/estimate`), Resend-powered enquiry API with WhatsApp fallback, and a Play Store app/privacy policy registry (`/apps/[slug]`).",
    whyBuilt:
      "Software buyers struggle to estimate realistic budgets across websites, SaaS MVPs, mobile apps, and games before talking to sales, while published mobile apps require hosted product & Google Play privacy policy routes.",
    howItWorks:
      "Visitors configure project type, features, Android/iOS support, and urgent delivery on `/estimate` (`data/estimate.ts`) to compute live INR ranges and submit via `POST /api/contact` (`app/api/contact/route.ts`). The API validates inputs, rate-limits per IP, and sends HTML emails via Resend — automatically returning a pre-filled WhatsApp fallback (`lib/enquiry.ts`) if `RESEND_API_KEY` is not set (HTTP 503).",
    overview:
      "Built with Next.js 16.2.6 (`output: 'standalone'`), React 19.2, Tailwind CSS v4, Framer Motion, and Swiper, IPTL combines multi-route service/blog/internship pages, JSON-LD SEO, and containerized Docker + GitHub Actions deployment.",
    problem:
      "Opaque agency pricing slows down lead qualification, and broken email configs silently drop customer enquiries.",
    system:
      "Next.js 16 standalone App Router + typed TypeScript data modules (`data/*.ts`) + `/api/contact` Resend handler with IP rate limiting & honeypot + `wa.me` fallback + Docker deployment pipeline.",
    contributions: [
      "Built `/estimate` interactive INR price calculator (`data/estimate.ts`) supporting 8 project types, dynamic add-ons, +40% iOS and +20% urgency multipliers, and `?type=` URL pre-selection.",
      "Engineered `/api/contact` with Resend email dispatch, HTML escaping, honeypot, 5/10min IP rate limit, and graceful `503`-to-WhatsApp pre-filled enquiry fallback (`lib/enquiry.ts`).",
      "Created modular `/apps/[slug]` & `/apps/[slug]/privacy` policy generator (`data/apps/index.ts`) serving Google Play privacy/terms pages, plus Docker standalone + GitHub Actions CI.",
    ],
    scopeStatus: [
      { label: "FULLY IMPLEMENTED", text: "Multi-page agency site, interactive INR `/estimate` calculator, `/api/contact` handler + WhatsApp fallback, `/apps/[slug]` policy pages, JSON-LD SEO, and Docker config." },
      { label: "ENV GATED", text: "Direct Resend email delivery activates when `RESEND_API_KEY` is set; otherwise `sendEnquiry()` smoothly routes users to pre-filled WhatsApp/email." },
      { label: "IN PROGRESS DATA", text: "Select entries in `data/projects.ts` carry internal `[ADD: ...]` timeline/outcome markers pending final copy." },
    ],
    features: [
      {
        n: "01",
        title: "INTERACTIVE INR COST ESTIMATOR",
        line: "8 project types + live add-on pricing.",
        desc: "Computes rounded INR low–high ranges across web, SaaS, mobile, and games, then attaches the breakdown directly to enquiries.",
      },
      {
        n: "02",
        title: "RESILIENT ENQUIRY PIPELINE",
        line: "Resend API + WhatsApp 503 fallback.",
        desc: "Server-side rate limiting, honeypot protection, and zero-drop WhatsApp fallback if mail credentials are absent.",
      },
      {
        n: "03",
        title: "PLAY STORE APP & POLICY HUB",
        line: "Auto-generated `/apps/[slug]/privacy`.",
        desc: "Central registry generating app landing pages and Play Console privacy/terms URLs for Ankur, OwnerPing, and Debug Browser.",
      },
    ],
    tech: [
      { group: "FRONTEND", items: "NEXT.JS 16.2 · REACT 19.2 · TAILWIND V4 · FRAMER MOTION · SWIPER" },
      { group: "BACKEND", items: "NEXT.JS ROUTE HANDLER · RESEND EMAIL API" },
      { group: "INFRA", items: "VERCEL · DOCKER STANDALONE · GITHUB ACTIONS" },
    ],
    outcome:
      "Live production deployment at iptl-ashen.vercel.app (HTTP 200 across homepage, `/estimate`, and `/apps/*` routes).",
  },
  {
    id: "dainandini",
    index: "34",
    title: "DAINANDINI FOUNDATION",
    type: "Non-Profit CMS · Next.js",
    category: "web-saas",
    source: "github",
    year: "2026",
    featured: false,
    accent: "#0F766E",
    screenshot: "/projects/dainandini.png",
    stack: ["Next.js 16", "React 19", "TypeScript", "Tailwind v4", "JSON CMS"],
    githubUrl: "https://github.com/RiteshKumarNitk/DAINANDINI",
    liveUrl: "https://dainandini-seven.vercel.app/",
    tagline: "EDITORIAL NON-PROFIT PLATFORM WITH JSON CMS.",
    description:
      "Multi-page non-profit website for Dainandini Foundation — powered by a 16-file typed JSON content architecture, custom SVG wave transitions, `?area=` work filtering, and animated impact counters.",
    whyBuilt:
      "Non-profit teams need an expressive, trustworthy storytelling site where programmes, field stories, team updates, and impact figures can be edited cleanly in structured JSON files without touching React code.",
    howItWorks:
      "`lib/content.ts` reads and validates 16 typed JSON content models (`site`, `hero`, `initiatives`, `stories`, `stats`, `seo`, etc.) into dynamic Next.js 16 App Router pages (`/work`, `/work/[slug]`, `/stories/[slug]`, `/impact`, `/about`). Client components handle viewport `Reveal` animations, animated `Counter` figures, and `mailto:` enquiry drafts (`ContactForm.tsx`).",
    overview:
      "An editorial Next.js 16.3.4 + React 19.2 + Tailwind v4 web platform combining rich visual pacing (arch image frames, custom SVG wave dividers, 8-section initiative deep dives) with honest placeholder/sample flagging (`SamplePill`, `SampleNote`).",
    problem:
      "Hardcoded NGO websites make programme updates slow for non-developers and often blur illustrative design placeholders with verified field statistics.",
    system:
      "Next.js 16 App Router (`force-dynamic`) + typed 16-file JSON CMS (`lib/content.ts`) + IntersectionObserver `Reveal`/`Counter` + SVG `Wave` layout transitions.",
    contributions: [
      "Architected a 16-model typed JSON CMS (`lib/content.ts`, `lib/types.ts`, `content/*.json`) driving all pages, SEO metadata, and `/work?area=` filtering.",
      "Built custom editorial UI primitives including viewport `Counter` & `Reveal`, SVG `Wave` dividers, 8-band initiative detail pages (`/work/[slug]`), and `SamplePill` transparency markers.",
      "Implemented responsive multi-page navigation (`/about`, `/work`, `/impact`, `/stories`, `/credits`, `/privacy`, `/terms`) with `mailto:` enquiry fallback.",
    ],
    scopeStatus: [
      { label: "FULLY IMPLEMENTED", text: "Complete multi-page editorial Next.js site, 16-file JSON CMS, `?area=` initiative filtering, initiative/story detail routes, and animated counters." },
      { label: "PARTIAL / CLIENT MAIL", text: "`ContactForm.tsx` validates fields and opens a formatted `mailto:` draft; server-side email API is not yet wired." },
      { label: "UI DEMO / PLACEHOLDERS", text: "Impact stats, sample initiatives/stories, and registration office contact details are explicitly tagged with `SamplePill` / `SampleNote` pending verified NGO data." },
    ],
    features: [
      {
        n: "01",
        title: "16-FILE TYPED JSON CMS",
        line: "Content decoupled from React UI.",
        desc: "Programs, stories, stats, focus areas, and SEO metadata live in validated JSON files under `content/`.",
      },
      {
        n: "02",
        title: "8-BAND INITIATIVE PAGES",
        line: "Overview → Challenge → Approach → Gallery.",
        desc: "Dynamic `/work/[slug]` pages with `?area=` category filtering and related field stories.",
      },
      {
        n: "03",
        title: "TRANSPARENT SAMPLE FLAGS",
        line: "Honest placeholder labeling.",
        desc: "`SamplePill` and `SampleNote` clearly distinguish illustrative brief data from verified programme metrics.",
      },
    ],
    tech: [
      { group: "FRONTEND", items: "NEXT.JS 16.3 · REACT 19.2 · TYPESCRIPT 5 · TAILWIND V4" },
      { group: "CONTENT LAYER", items: "16-MODEL JSON CMS (LIB/CONTENT.TS)" },
      { group: "DEPLOYMENT", items: "VERCEL (DAINANDINI-SEVEN.VERCEL.APP)" },
    ],
    outcome:
      "Live deployment at dainandini-seven.vercel.app (HTTP 200 across Home, `/work`, and `/stories`) ready for verified NGO content swap.",
  },
  {
    id: "ankur",
    index: "32",
    title: "ANKUR (अंकुर)",
    type: "Kids Learning · Flutter & Android TV",
    category: "mobile-ai",
    source: "github",
    visibility: "private",
    year: "2026",
    featured: false,
    accent: "#15803D",
    screenshot: "/projects/ankur.png",
    stack: ["Flutter", "Dart", "Android TV", "Offline-First", "English & Hindi"],
    githubUrl: "https://github.com/RiteshKumarNitk/Ankur",
    liveUrl: "https://iptl-ashen.vercel.app/apps/ankur",
    tagline: "CALM BILINGUAL LEARNING FOR AGES 0 TO 8.",
    description:
      "Fully offline bilingual (English & Hindi) learning and play app for Android phones, tablets, and Android TV — with zero ads, zero internet permissions, and Google Play Families compliance.",
    whyBuilt:
      "Children's mobile apps frequently bombard young kids with ads, addictive loops, and third-party tracking SDKs. Ankur was built as a completely offline, parent-controlled learning space from high-contrast baby cards up to age 8.",
    howItWorks:
      "All child profiles (up to 6), daily time limits (35-day rolling history), bedtime schedules, saved drawings, and device TTS story read-alouds run strictly in private on-device storage with zero network requests. Parents access settings and on-device baby-card PDF export behind an adult gate.",
    overview:
      "Published product profile (`com.innovatex.ankur`) designed for Google Play's Families Policy, DPDP Act 2023, COPPA, and GDPR-K with zero personal data collection.",
    problem:
      "Ad-supported kids apps expose children to tracking SDKs and unmoderated screen time.",
    system:
      "Offline-first Flutter app (`Android`, `Tablets`, `Android TV`) using local private storage, device TTS voices, and on-device PDF card generation.",
    contributions: [
      "Engineered strictly zero-network, zero-tracking Flutter architecture compliant with Google Play Families, DPDP 2023, and COPPA.",
      "Implemented up to 6 local child profiles with 35-day rolling daily time limits, bedtime mode, adult-gated parent zone, and local PDF baby cards.",
      "Built bilingual English & Hindi content progression using on-device text-to-speech with zero internet dependency.",
    ],
    features: [
      {
        n: "01",
        title: "ZERO-DATA OFFLINE DESIGN",
        line: "No accounts, ads, or internet permission.",
        desc: "Everything — stories, drawings, 6 child profiles, and TTS read-aloud — stays strictly on the device.",
      },
      {
        n: "02",
        title: "PARENT CONTROLS & BEDTIME",
        line: "Adult-gated limits & PDF cards.",
        desc: "Daily screen-time limits, bedtime dim mode, and on-device printable baby-card PDF generation.",
      },
    ],
    tech: [
      { group: "MOBILE & TV", items: "FLUTTER · DART · ANDROID PHONES, TABLETS & TV" },
      { group: "PRIVACY", items: "100% OFFLINE · ZERO TRACKING · DPDP / COPPA READY" },
      { group: "PRODUCT PAGE", items: "IPTL-ASHEN.VERCEL.APP/APPS/ANKUR" },
    ],
    outcome:
      "Documented product profile live at iptl-ashen.vercel.app/apps/ankur; source hosted in a private repository.",
  },
  {
    id: "chrome-extensions",
    index: "33",
    title: "CHROME EXTENSIONS & SAFEMAILER",
    type: "Browser Tools · MV3 & Node",
    category: "web-saas",
    source: "github",
    visibility: "private",
    year: "2026",
    featured: false,
    accent: "#0284C7",
    stack: ["Chrome MV3", "JavaScript", "Express 4", "Nodemailer", "CSV Parse"],
    githubUrl: "https://github.com/RiteshKumarNitk/Chrome_Extentions",
    tagline: "MANIFEST V3 EXTENSIONS & LOCAL MAILER SUITE.",
    description:
      "Suite of Manifest V3 Chrome browser extensions (`Mapsscraper Clean`, `Justdial Scraper Pro+ v4.0`) paired with `SafeMailer` — a local Express + Nodemailer CSV bulk email runner.",
    whyBuilt:
      "Small research and outreach teams often rely on paid cloud scrapers and SaaS mailers that lock CSV data behind subscriptions. This toolkit keeps browser data extraction and SMTP outreach running locally.",
    howItWorks:
      "MV3 service workers (`background.js`) and DOM content scripts (`content.js`) extract structured research listings directly inside Chrome using `scripting`, `storage`, and `downloads` APIs, exporting CSVs that feed into the `SafeMailer` Node/Express + `csv-parse` + `Multer` + `Nodemailer` server.",
    overview:
      "Combines Manifest V3 Chrome extensions (`CleanVersion`, `JustdialScraper`) with a standalone local Express + Nodemailer utility (`SafeMailer`).",
    problem:
      "Cloud outreach tools impose recurring per-seat limits and expose local research spreadsheets to third-party servers.",
    system:
      "Chrome Extension Manifest V3 (`service_worker`, `content_scripts`, `activeTab`, `scripting`, `downloads`) + Node.js Express 4 (`csv-parse`, `multer`, `nodemailer`).",
    contributions: [
      "Built Manifest V3 Chrome extensions (`background.js` service workers, injected DOM scripts, popup controls, and local CSV downloads).",
      "Engineered `SafeMailer` local bulk mailer (`Express 4`, `csv-parse`, `Multer`, `Nodemailer`) reading CSV recipient lists cleanly from local disk.",
    ],
    features: [
      {
        n: "01",
        title: "MANIFEST V3 RESEARCH EXTENSIONS",
        line: "Local Chrome DOM extraction.",
        desc: "Popup-controlled MV3 extensions (`Mapsscraper Clean` & `JD Scraper Pro+`) with local storage and download exports.",
      },
      {
        n: "02",
        title: "SAFEMAILER NODE UTILITY",
        line: "Local Express + Nodemailer CSV runner.",
        desc: "Parses recipient CSVs via `csv-parse` and dispatches mail via `Nodemailer` from a local Node server.",
      },
    ],
    tech: [
      { group: "EXTENSIONS", items: "CHROME MANIFEST V3 · SERVICE WORKERS · CONTENT SCRIPTS" },
      { group: "COMPANION SERVER", items: "NODE.JS · EXPRESS 4 · NODEMAILER · CSV-PARSE · MULTER" },
    ],
    outcome:
      "Complete local browser automation and CSV outreach toolkit maintained in a private repository.",
  },
];

export const getProject = (id) => projects.find((p) => p.id === id);
