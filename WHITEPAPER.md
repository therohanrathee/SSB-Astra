# WHITEPAPER.md — SSB Astra: Comprehensive Officer Preparation Platform

> **Document Classification:** Master Project Whitepaper & Architecture Specification  
> **Platform Name:** SSB ASTRA  
> **Insignia:** Indian Army-inspired Crossed Swords with Golden Crest Hub  
> **Scope:** Full-Spectrum SSB Preparation (Stage-1 Computerised Screening CSSS + OPAM, Stage-2 Psychological Testing TAT/WAT/SRT/SD, GTO Tactical Planning GPE/PGT, and Interview Drills)  
> **Last Updated:** Brand Pivot to "SSB Astra" & Expanded Multi-Test Scope

---

## 1. Executive Summary & Vision

### 1.1 Beyond Single-Test Screening
While initial development focused on the critical, cutting-edge **Computerised Stage-1 Screening (CSSS & OPAM)** introduced by **DIPR (DRDO)**, **SSB ASTRA** is conceived as the **definitive, all-in-one preparation ecosystem** for Indian Armed Forces officer aspirants (Army, Navy, Air Force).

### 1.2 Full-Spectrum SSB Architecture
Aspirants require comprehensive, cross-disciplinary preparation covering the full 5-day assessment pipeline:
1. **Stage-1 Screening Battery:**
   * **CSSS (Computerised Stage-1 Selection System):** ~70 timed cognitive items (Working memory, space and form perception, auditory discrimination, perceptual speed, verbal reasoning).
   * **OPAM (Objective Personality Assessment Measure):** ~120 psychometric items mapping the 15 OLQs with consistency & Lie/Social Desirability checks.
   * **Legacy / Transition Module:** Traditional OIR paper booklet simulations + PPDT picture perception and story timing.
2. **Stage-2 Psychological Series (Psychological Assessment):**
   * **TAT (Thematic Apperception Test):** 11 ambiguous slides + 1 blank slide (4 minutes per story).
   * **WAT (Word Association Test):** 60 rapid-fire words (15 seconds per word).
   * **SRT (Situation Reaction Test):** 60 practical life/military dilemmas (30 minutes).
   * **SD (Self-Description Test):** 5-paragraph reflective self-assessment (Parents, Teachers, Friends, Self, Goals).
3. **Stage-2 GTO Ground Series (Group Testing Officer Tasks):**
   * **GPE (Group Planning Exercise):** Tactical situation maps, scale calculations, multi-priority crisis response, and plan drafting.
   * **PGT / HGT / Command Task Theory:** Mechanics of cantilever, fulcrum, tying rope, and bridging techniques.
   * **Lecturette & GD Topics:** Current defense & geopolitical intelligence feeds.
4. **Stage-2 Interview & OLQ Profiling:**
   * PIQ (Personal Information Questionnaire) analyzer.
   * Comprehensive 15-Factor OLQ Radar mapping across all performance metrics.

---

## 2. Technology Stack & Design System

### 2.1 Core Technologies
* **Framework:** Next.js 16+ (App Router, Turbopack, React 19, TypeScript)
* **Styling & HUD Design:** Tailwind CSS v4, Lucide React (military/tactical iconography)
* **Motion & Animation:** Framer Motion (vector line scroll drawing, HUD card reveals)
* **Audio Synthesis Engine:** Native Web Audio API (real-time sine-wave frequency generation and acoustic callouts)
* **Backend, Database & Auth (Phase 2):** Supabase (PostgreSQL with Row Level Security, session auth, question bank schema)
* **Hosting & Edge Delivery:** Vercel

### 2.2 Dual-Military Aesthetic (Tri-Services Palette)
To reflect the heritage of the Indian Armed Forces, the user interface supports a dual military design system:
* **Light Mode — Indian Air Force & Navy:**
  * Canvas: Aerodrome whites and high-altitude sky (`#F8FAFC`, `#F1F5F9`)
  * Accents: Air Force Azure & Cockpit Blue (`#0284C7`), Deep Naval Blue (`#0F172A`), Golden Crest highlights (`#D97706`)
* **Dark Mode — Indian Army & Tactical Field Ops:**
  * Canvas: Camo night-black & bivouac charcoal (`#0B0F0A`, `#131911`, `#192217`)
  * Accents: Combat Military Olive (`#4D7C0F`, `#65A30D`), Desert Field Tan (`#CA8A04`, `#EAB308`), Night-vision amber HUD alerts

---

## 3. Product Roadmap & Implementation Status

```mermaid
flowchart TD
    P0[Phase 0: Ground-Truth Research] --> P1[Phase 1: Military Theme & High-UX Homepage]
    P1 --> P2[Phase 2: Auth, Profiles & Audio Calibration]
    P2 --> P3[Phase 3: Candidate Dashboard & Hub Architecture]
    P3 --> P4[Phase 4: Stage-1 Test Engine CSSS + OPAM]
    P4 --> P5[Phase 5: Stage-2 Psych Suite TAT, WAT, SRT]
    P5 --> P6[Phase 6: GTO Suite GPE Tactical Planner]
    P6 --> P7[Phase 7: Unified 15-OLQ Radar Analytics]
```

### Phase Tracker:
- [x] **Phase 0: Ground-Truth Research & Protocol Mapping**
  - Mapped DIPR CSSS & OPAM constraints (per-question timers, audio discrimination, Lie scales, no-backtracking rule).
- [x] **Phase 1: Military Theme, Branding & High-UX Homepage (COMPLETED & REFINED)**
  - Rebranded to **SSB ASTRA** using the **exact Indian Army Crossed Swords** vector (isolated directly from the official military crest, omitting the Ashoka Lion Capital).
  - Web UI: Clean, transparent background featuring the authentic golden straight swords, pierced quillon guards with ball finials, and ring pommels.
  - App Icon & Favicon Suite: Regimental Indian Army Red circular field (`#CC0000`) with golden crossed swords and subtle golden rim, generated across all formats:
    - Android PWA: `/icon-192.png` & `/icon-512.png`
    - iOS Home Screen: `/apple-touch-icon.png` (180x180)
    - Browser & Vercel Tab: `favicon.ico`, `favicon-32x32.png`, `favicon-16x16.png`
  - Web App Manifest configured (`public/manifest.json`).
  - Dual military theme switcher (Air Force Blue Light / Olive Army Dark).
  - Cleaned tags and layout fitted cleanly within viewports.
- [x] **Phase 2: Authentication & Candidate Onboarding (COMPLETED & VERIFIED)**
  - Single Smart Login / Signup flow implemented (`/login`).
  - Supabase PostgreSQL schema executed via `supabase/001_candidate_profiles_and_otp.sql`.
  - Resend live transactional email delivery configured from custom domain: `SSB Astra <mails@ssbastra.in>` with device-adaptive dark/light template.
  - Resolved UI overlapping on onboarding form fields (`select` and inputs updated with `pl-10` clearance and custom chevron indicators).
  - Live Supabase connection configured & verified:
    - User identity check (`/api/auth/check-email`) $\rightarrow$ identifies new vs existing aspirants.
    - 6-digit OTP verification (`/api/auth/verify-otp`) $\rightarrow$ verified against database table `email_otps`.
    - Fast onboarding registration (`/api/auth/complete-onboarding`) $\rightarrow$ provisions `auth.users` and `profiles` dossier.
  - Candidate Dashboard (`/dashboard`) live with dynamic profile data and **30% Profile Completion Bar**.
  - Serial order SQL migrations saved as raw runnable files: `supabase/001_candidate_profiles_and_otp.sql`.
- [x] **Phase 3: Candidate Dashboard & Training Hub Architecture (COMPLETED & REFINED)**
  - Reorganized dashboard layout to professional portal standards:
    - **Header Profile Architecture:**
      - Removed dedicated external logout button from dashboard header.
      - Integrated profile dropdown menu toggled by clicking the avatar icon (contains candidate details, Edit PIQ shortcut, and Sign Out action).
      - **Extended Window State (when PIQ < 100%):** Profile icon on the far right, candidate name/meter in the middle, and **`Complete PIQ` action button on the left**.
      - **Compact State (when PIQ = 100%):** Collapses into a standalone avatar trigger on the right.
    - **Session Persistence & Smart Navigation:**
      - Homepage top bar automatically detects user session via Supabase auth state (`onAuthStateChange`).
      - Logged-in users see a direct **`Go to Dashboard`** button instead of having to log in every time.
    - Replaced static headline with dynamic military greeting engine (`getDynamicOfficerGreeting`):
      - Adapts to time of day (*Good Morning / Good Afternoon / Good Evening*).
      - Randomizes between candidate's first name, *"Future Officer"*, *"Officer Aspirant"*, or *"Cadet"*.
      - Future-ready gender architecture: When `gender` is added in PIQ completion, will automatically unlock *"Gentleman"* (male) or *"Lady"* (female).
    - Built the 3 primary selection assessment suites as prominent cards:
      1. **Screening (Day 01):** CSSS cognitive micro-timers (~70 Qs), OPAM psychometrics (~120 Qs), and legacy OIR/PPDT mode.
      2. **Psychology (Day 02):** Psychological suite covering TAT (4-min slides), WAT (15s words), SRT, and SD.
      3. **GTO (Day 03 & 04):** Ground series featuring GPE tactical sand models, PGT/HGT bridging physics, and Lecturette intelligence.
  - Zero build errors, fully type-checked with TypeScript and Next.js 16.
- [x] **Phase 3.5: PIQ Dossier Architecture, AI Multimodal Engine & UI Overhaul (COMPLETED & VERIFIED)**
  - **Comprehensive DIPR Form 107-A Analysis:** Analyzed official DIPR Questionnaire No. 107-A (Revised) structure across both Page 1 and Page 2 (14 distinct items, 4 complex nested matrices: Family, Education, Sports, Previous SSB attempts).
  - **Sample Blank PIQ Delivery:** Added official DIPR 107-A blank PDF at `public/sample_piq.pdf` with direct 1-click download on candidate profile.
  - **AI Smart Extraction Backend & Image Normalization Pipeline:**
    - Configured dedicated Google Gemini API key (`GEMINI_PIQ_API_KEY`) isolated strictly for PIQ document analysis.
    - Added high-performance image pre-processing with `sharp`: auto-rotates mobile EXIF orientation (`.rotate()`), standardizes resolution to 1600px width, and normalizes into high-contrast 85% JPEG for deterministic multimodal vision processing.
    - Implemented live cascading backend endpoint `/api/piq/analyze` using **`gemini-3.5-flash-lite`** (500 free daily scans quota, ~15,000/month) with automatic failover to `gemini-3.8-flash` and `gemini-flash-latest`.
    - Native multimodal intake supporting 3 distinct acquisition flows:
      1. *2-Page PDF Drop Zone*: Single dedicated drop box with drag-and-drop & file click trigger.
      2. *2 Separate Photo Drop Boxes*: Dedicated Box 1 (Page 1 Front) and Box 2 (Page 2 Back) with live thumbnail previews and staged multi-file submission.
      3. *Live Camera Capture*: Strictly conditionally rendered for mobile/touch devices (`isMobile`), providing 2 distinct shutter triggers for Page 1 & Page 2 before sending to AI.
    - **Client-Side Pre-Compression Engine (Eliminating Vercel HTTP 413 Payload Limit):**
      - Resolved Vercel Serverless Function 4.5 MB hard limit (`FUNCTION_PAYLOAD_TOO_LARGE` / `bom1`) where raw smartphone camera photos (5-15 MB each) or scanned PDFs were rejected before hitting route handlers.
      - Implemented robust `FileReader.readAsDataURL` + HTML5 Canvas downsampling (`compressImageClientSide`): auto-scales image dimensions to max 1600px maintaining aspect ratio with 80% JPEG quality and white background contrast. Reduces 8-15 MB photos down to ~250-350 KB (96% bandwidth reduction) while retaining razor-sharp handwriting legibility.
      - 100% Client-Side PDF Rasterization: ALL PDFs (scanned or digital) are rasterized on-device into compressed 1600px JPEG page images via `pdfjs-dist` and HTML5 Canvas, completely standardizing the ingestion pipeline so the backend and Gemini Vision ALWAYS receive identical, optimized ~250 KB images.
      - Real-time client status streaming: dynamically informs cadet of compression progress, bandwidth savings, and transmission stages before scoring.
    - **Physical Form Field Normalization & Sibling Logic:**
      - *Residence Auto-Resolution (Item 4):* Form 107-A candidates often write "Same as above", "Do", or "-do-" in 4(b) (Present Residence) or 4(c) (Permanent Residence). The system automatically resolves and copies the real place name, district, state, and approximate population from 4(a) (or 4(b)) into 4(b) and 4(c) on both backend and client side, ensuring no literal "Same as above" text is saved.
      - *Family Sibling Normalization (Item 6):* In the family table, brothers and sisters are automatically normalized to "Sibling" (or "Younger Sibling" / "Elder Sibling"), avoiding unilateral gendered assumptions.
      - *Leadership & Responsibility Progress Bar Fixed:* Resolved undeclared `--military-olive` CSS variable in `globals.css` (added `#16a34a` for light mode and `#84cc16` for dark mode) which caused the progress bar to render transparent; added smooth 500ms transitions and clamped percentage boundaries across all 4 pillars.
      - *3-Tier Multi-Strategy PDF Ingestion Pipeline (Safari iOS & Mobile Proof):*
        1. **Tier 1 (Instant Scanned JPEG Stream Extraction):** For smartphone-scanned PDFs (Apple Notes, iOS Files Scan, CamScanner, Adobe Scan), extracts the embedded raw DCT/JPEG page photo streams directly from the binary buffer in <10ms. Bypasses Web Workers, WASM, and WebKit security policies entirely, then downsamples each page via `compressImageClientSide` from ~2.5 MB to ~250 KB (totaling ~500 KB, safely below Vercel's 4.5 MB limit).
        2. **Tier 2 (Legacy Canvas Rasterizer):** For digitally generated or vector PDFs, employs `pdfjs-dist/legacy` with an in-memory `globalThis.pdfjsWorker` loopback and a polyfill for `Promise.withResolvers` (critical for iOS Safari < 17.4), rasterizing up to 2 pages onto 1600px canvas elements.
        3. **Tier 3 (Direct Transmission Fallback):** For compact PDFs $\le 3.5\text{ MB}$, transmits directly to Gemini Vision under the Vercel 4.5 MB ceiling.
    - Resolved WebKit/Safari `DOMException: The string did not match the expected pattern` by standardizing file `accept` MIME types, implementing safe response text parsing, and auto-normalizing extracted dates to `YYYY-MM-DD`.
  - **Officer Candidate Dossier Assessment & PIQ Scoring Engine:**
    - Evaluates candidates across the **4 Classical Assessment Pillars**: Academics & Consistency (25 pts), Sports, NCC & Physical Stamina (25 pts), Leadership & Positions of Responsibility (25 pts), and Hobbies & Drive (25 pts).
    - Emits: Composite **PIQ Score out of 100** with overall verdict badge, positive OLQ indicators (Strengths), vulnerabilities & red flags, **Predicted IO Rapid-Fire Questions**, and tactical recommendations.
  - **UI Layout Overhaul: Full-Width Symmetrical Grid & Header-Tucked Intake Card (`src/app/profile/page.tsx`):**
    - **Removal of Morph Animations & Desktop Sidebar:** Completely removed heavy Framer Motion layoutId morph animations and the restricted 4-column desktop sidebar to give candidate dossiers 100% full-width real estate across the screen (`max-w-7xl`).
    - **Universal Header-Tucked Intake Modal Card:**
      - Added a universal `"Upload / Re-Scan PIQ"` floating action button in the sticky top HUD on both desktop and mobile.
      - Clicking opens an elegant, focused tactical modal card (`intakeModalOpen`) with backdrop blur, keyboard `Escape` dismissal, and backdrop click-to-close.
      - Houses the two core intake actions: *Download Official Blank PIQ (PDF)* and *AI Smart Autofill / Re-Scan* (with 2-Page PDF drop, dual photo upload, and mobile camera).
      - Auto-dismisses upon successful AI extraction.
    - **Symmetrical 12-Column "Puzzle-Fit" Layout:**
      - **Assessment Card Top Row:** Candidate PIQ Score (`lg:col-span-3`) + 4 Classical Pillars (`lg:col-span-9`) aligned in 4 uniform vertical cards (Academics, Sports & NCC, Leadership, Hobbies & Drive).
      - **Assessment Card Middle Row:** Positive OLQ Strengths (6 cols) & Vulnerabilities/Red Flags (6 cols) side-by-side with equal-height matching styling.
      - **Assessment Card Bottom Row:** Predicted IO Rapid-Fire Questions (6 cols) & Tactical Recommendations (6 cols) side-by-side with equal-height matching styling.
      - **Segmented Full-Width Tab Control:** Replaced plain horizontal scroll tabs with a 4-column segmented control (`grid grid-cols-2 sm:grid-cols-4 gap-1.5`) spanning the full width of the questionnaire.
      - **Full-Width Hero Banner (Initial State):** First-time candidates without previous uploads see a clean, full-width callout inviting them to upload or enter manually, seamlessly fitting the grid without displacing content.
    - **Header Clean-Up & Zero-Manual-Save Architecture:**
      - Removed manual save buttons (`SAVE PIQ` in header and `SAVE & COMPLETE PIQ` in bottom bar).
      - Implemented **Real-Time Auto-Save Engine**: debounced (800ms) updates immediately persist changes to `localStorage` and Supabase with live status badges (`AUTO-SAVED` / `SAVING...`).
      - Purged stale demo purge checks from `loadCandidate` that previously reset cached data if names or schools matched legacy mock names.
      - Bottom bar dynamically displays candidate details summary (`Cadet Profile: <NAME> (<ENTRY>) • DOB: <DOB> • Completion: 100%`).
  - **Floating Invisible Header & Global Theme Switcher:**
    - Replaced rigid, empty full-width top headers with floating glassmorphic action pills (`pointer-events-auto` inside transparent `sticky top-0 pointer-events-none` container) on `/profile` and `/dashboard`.
    - Integrated military dual theme switcher (`ThemeToggle`) across all routes (`/`, `/dashboard`, `/profile`, `/login`) with persistent `localStorage` synchronization and flash-prevention script in `src/app/layout.tsx`.
    - Main container has comfortable top padding (`pt-2 sm:pt-4` / `pt-6 sm:pt-8`) so content breathes naturally without sticking to the browser edge.
  - **Database Persistence, Cross-Device Sync & Post Graduation Support:**
    - Saved runnable SQL migration `supabase/002_add_piq_and_assessment.sql` adding `piq_data` (JSONB), `piq_assessment` (JSONB), and `last_piq_uploaded_at` (TIMESTAMPTZ) to `public.profiles`.
    - **Multi-Device Authoritative Sync Engine:**
      - Resolved cross-device data disappearance bug where uploading on mobile showed score and details on mobile, but logging in from desktop showed score/insights while form details appeared blank.
      - Supabase `piq_data` and `piq_assessment` parsers now safely handle both native JSONB objects and JSON strings.
      - Implemented authoritative synchronization: when Supabase contains populated fields (e.g. uploaded from mobile), it takes priority over desktop's local storage and immediately updates desktop's cache.
      - Removed blind local storage overwrite that previously allowed secondary devices with empty cache to clear the form.
      - Strict Auto-Save Guard: debounced auto-save requires meaningful form data before writing to Supabase, preventing secondary blank states from ever overwriting remote database records with `{}`.
      - Bi-directional Auto-Heal: if a device has richer local data than remote, it automatically repairs and syncs the dossier up to Supabase.
    - **DIPR 107-A Item 7 Post Graduation & Education UI Upgrade:**
      - Added standard `DEFAULT_EDUCATION_RECORDS` baseline (10th, 12th, Graduation).
      - Added dedicated `+ Post Graduation` quick button and `+ Qualification` button in Section 3B.
      - Added official DIPR Column 6 `Medium of Instruction` (English, Hindi, etc.) input.
      - Made `Qualification / Degree` fully editable across all rows with individual delete/remove buttons.
      - Updated Gemini extraction prompt in `src/app/api/piq/analyze/route.ts` (Instruction 7) to explicitly capture Post Graduation (M.Tech, M.Sc, MBA, M.A) whenever written by candidates on physical Form 107-A.
    - **PIQ Intake Modal UI Polish & Value Proposition Realignment:**
      - **Zero Technical Clutter:** Removed internal compression telemetry ("Local on-device compression: fast, private & secure", file size KB/MB metrics, and rasterizer debug strings) from user-facing surfaces.
      - **Emphasis on AI Insights & Interview Questions:** Realigned modal header and AI card copy to highlight candidate outcomes: 14 sections autofilled, Officer PIQ Score & 15 OLQ breakdown, and tailored rapid-fire Interviewing Officer (IO) questions and red flags.
      - **Full-Width Segmented Tab Control:** Replaced uneven left-aligned buttons with a responsive grid (`grid-cols-2` on desktop, `grid-cols-3` on mobile) spanning 100% of the intake card width with zero empty space.
      - **Simplified Military Button Labels:** Standardized tab and action labels to concise, clean terms (`PDF`, `Image`, `Camera`), and updated action buttons to `ANALYZE PIQ & GENERATE INSIGHTS`.
      - **Clean Officer Status Messages:** Replaced low-level device strings with high-level military progress indicators (`⚡ Reading PIQ document...`, `⚡ Processing Page scans...`, `⚡ Senior Interviewing Officer AI evaluating dossier...`, `⚡ Formulating OLQ scores & predicting interview questions...`).
    - **Personalised Command Dashboard & 4-Wing Testing Hub (`src/app/dashboard/page.tsx`):**
      - **Personalised Command Briefing:** Displays dynamic salutation (`getDynamicOfficerGreeting`), active SSB Target Entry pill with pulsing radar indicator (`SSB ENTRY: <ENTRY> • ARMED FORCES SELECTION BOARD`), and quick metrics strip (Target Entry, PIQ Score out of 100, Dossier Readiness %, and Predicted IO Questions count).
      - **"Continue Mission / Where You Left Off" Hero Module:** Dedicated tactical HUD card placed prominently at the top of the workspace. Dynamically detects candidate state: points to AI-tailored Personal Interview Drills if PIQ is uploaded/scored, or guides the candidate to complete/scan Form 107-A if pending. Persists drill history in `localStorage` (`ssb_last_activity`) with 1-click `Resume Drill` action.
      - **4 Full Testing Wings & Segmented Tab Navigation:**
        - Integrated the requested **Personal Interview (Day 02-04)** suite alongside **Screening (Day 01)**, **Psychology (Day 02)**, and **GTO (Day 03-04)**.
        - Full-width segmented tab control allows instant toggling between `All 4 Wings`, `Day 1: Screening`, `Day 2: Psychology`, `Day 3-4: GTO`, and `Day 2-4: Interview`.
        - **Dedicated Personal Interview Command Wing:** Incorporates Senior Assessor OLQ matrix (Factor I to IV breakdown), **Candidate-Personalized Predicted IO Questions** (extracted directly from their PIQ dossier with interactive practice modals), and 4 specialized drills: CIQ 1 to 5 Rapid-Fire sequences, Vulnerability & Red Flag Defense, Defense Awareness & Geopolitics, and Officer Motivation/Self-Knowledge.
      - **Candidate Dossier & OLQ Radar Integration:** Bottom dashboard panel dynamically displays the candidate's composite PIQ score, overall recommendation verdict, top identified strength, and interview focus area.
    - **Stage-1 Screening Simulator Hub (`/screening`):**
      - **Dual-Column Command Hub:** Designed and implemented `/screening` with a split-column layout featuring an official operational advisory banner:
        - *Left Column (Operational Protocol):* **Legacy Screening (OIR + PPDT)** — primary active protocol across all SSB boards.
        - *Right Column (Trial Batches):* **New DIPR System (CSSS + OPAM)** — computerized cognitive and psychometric battery.
      - **OIR Digitization & CBT Engine Architecture:**
        - Integrated official Authentic, DDE, and Byju's OIR booklets into `data/oir_raw/`.
        - Implemented dynamic per-question options (supporting 2 options like `Yes/No`, 3 options, 4 options `A/B/C/D`, and 5 options `1/2/3/4/5`).
        - Reconstructs blurry scanned booklet figures into crisp digital vector SVGs and high-resolution snippets, preserving exact authentic booklet numbers (Set 34, Set 35, Set 53, Set 54, Set 71, Set 75D, Set 6) with their official printed question counts and countdown timers.
        - Testbook-style CBT interface featuring a live Question Palette on the right (Answered, Not Answered, Marked for Review, Answered & Marked for Review) and question viewport on the left.
  - **Next Step (Phase 4):** Next developer/agent should launch the Stage-1 Computerised Cognitive & Psychometric Screening System (CSSS + OPAM engines), utilizing the Web Audio API synthesizer and micro-timers.
- [x] **Phase 4: Stage-1 Screening Engine (Legacy OIR + PPDT & CBT Simulator) (COMPLETED & VERIFIED)**
  - **Location & Architecture:**
    - Dual-Column Screening Wing embedded seamlessly inside Dashboard (`/dashboard` with `activeTab === "screening"`) and standalone at `/screening`.
    - Authentic operational advisory: *Legacy System (OIR + PPDT)* on the left (active across all boards) vs *New System (CSSS + OPAM)* on the right (trial batches).
  - **CBT OIR Simulator (`/screening/oir`):**
    - High-fidelity **Testbook-style CBT examination interface** eliminating low-res scanned PDF degradations.
    - **Catalog UI & Naming Standardization (`src/app/screening/oir/page.tsx`):**
      - Combined top hero card explaining the actual SSB Day-1 Stage-1 OIR procedure (Set 1 Verbal + Set 2 Non-Verbal back-to-back, ~20-30s per question, zero negative marking, OIR-1 to OIR-5 composite grading) with the `LAUNCH FULL 2-SET BATTERY` CTA button.
      - Center-aligned **3-tab filter bar** (`All`, `Verbal`, `Non-Verbal`) without vendor/source filter tabs (`Authentic`, `DDE`, `Byju's`).
      - Uniform user-facing booklet naming via `getBookletDisplayMeta`: board sets display as `DIPR Booklet No. {x}` (`35`, `53`, `54C`, `75D`) and practice mocks display sequentially as `Mock Booklet 1` through `Mock Booklet 11`, while preserving full source provenance internally in each building-block question.
    - **Modular Building-Block Question Architecture (`types.ts` & `src/data/oir/booklets/`):**
      - Every single question is an independent, typed building block storing: unique ID (`id`), source (`source`), booklet ID & name (`sourceBookletId`, `sourceBookletName`), sequential number, type (`verbal` / `non_verbal`), subtype, difficulty, tags, prompt text, complete figure specifications (`groupA`, `groupB`, `cubeA`, `cubeB`), dynamic options with embedded cube face models (`cubeFaces`), correct key, and detailed solution.
    - **Expanded Question Banks — 15 Curated Booklets, 752 Verified Questions (`src/data/oir/index.ts`):**
      - Removed legacy placeholder stubs (`booklet34.ts`, `byjus_mock01.ts`) and excluded duplicate PDF `OIR Test 03.pdf`.
      - **Authentic DIPR Booklets (4 booklets, 176 Qs):**
        - [`booklet35.ts`](./src/data/oir/booklet35.ts) (`DIPR-35` — 39 Qs, 17m, mixed V:20/NV:19): Original 3D cube groups, comparisons, and verbal reasoning with illegible Q16 preserved as omitted.
        - [`booklet53.ts`](./src/data/oir/booklet53.ts) (`DIPR-53` — 49 Qs, 20m, mixed V:24/NV:25): SSB Bhopal / Allahabad / Bengaluru authentic verbal & analytical set.
        - [`booklet54c.ts`](./src/data/oir/booklet54c.ts) (`DIPR-54C` — 42 Qs, 18m, mixed V:21/NV:21): DIPR Booklet 54C / Int Test 6 (illegible Q5–12 preserved as omitted).
        - [`booklet75d.ts`](./src/data/oir/booklet75d.ts) (`DIPR-75D` — 46 Qs, 20m, mixed V:23/NV:23): DIPR Booklet 75D / 71 (illegible Q42–45 preserved as omitted).
      - **DDE & SSBCrack Practice Series (5 booklets, 336 Qs):**
        - [`booklets/dde_test01.ts`](./src/data/oir/booklets/dde_test01.ts) (`DDE-01` — 100 Qs, 40m, mixed V:63/NV:37).
        - [`booklets/dde_test02.ts`](./src/data/oir/booklets/dde_test02.ts) (`DDE-02` — 50 Qs, 20m, mixed V:28/NV:22): DDE / SSBCrack 20-Set Set 1.
        - [`booklets/dde_test03.ts`](./src/data/oir/booklets/dde_test03.ts) (`DDE-03` — 50 Qs, 20m, mixed V:28/NV:22): DDE / SSBCrack 20-Set Set 2 from `OIR Test 02.pdf`, with isometric cube groups, Class A/B dual-select figures, and verified solutions.
        - [`booklets/ssbcrack_part1.ts`](./src/data/oir/booklets/ssbcrack_part1.ts) (`SSBCrack-01` — 75 Qs, 30m, mixed V:65/NV:10) & [`booklets/ssbcrack_part2.ts`](./src/data/oir/booklets/ssbcrack_part2.ts) (`SSBCrack-02` — 61 Qs, 25m, mixed V:51/NV:10).
      - **Byju's Exam Prep Mock Series (6 booklets, 240 Qs):**
        - Verbal Mocks: [`byjus_mock02.ts`](./src/data/oir/booklets/byjus_mock02.ts) (`BYJUS-02`, 40 Qs, 18m), [`byjus_mock03.ts`](./src/data/oir/booklets/byjus_mock03.ts) (`BYJUS-03`, 40 Qs, 18m), [`byjus_mock05.ts`](./src/data/oir/booklets/byjus_mock05.ts) (`BYJUS-05`, 40 Qs, 18m), [`byjus_mock11.ts`](./src/data/oir/booklets/byjus_mock11.ts) (`BYJUS-11`, 40 Qs, 18m), [`byjus_mock12.ts`](./src/data/oir/booklets/byjus_mock12.ts) (`BYJUS-12`, 40 Qs, 18m, V:37/NV:3).
        - Non-Verbal Mock: [`byjus_nv01.ts`](./src/data/oir/booklets/byjus_nv01.ts) (`BYJUS-NV-01`, 40 Qs, 20m, NV:40) featuring affine-projected isometric dice cubes (`isoCubeSvg`), cross nets (`diceNetCross`), Venn/folding/mirror/water-image vector graphics, and visually verified geometric distractors.
      - **Shared SVG Vector Engine (`src/data/oir/svgHelpers.ts`):** Theme-aware (`currentColor`) vector generators (`svgCanvas`, `svgFramed`, `makeHatch`, `svgSeries`, `svgClassAB`, `svgAnalogy`) paired with multi-select grading (`selectCount: 2`) in `src/data/oir/answerUtils.ts`.
      - **Next Agent Handoff:** Phase 4 OIR corpus, SVG visual fidelity, and production build are complete and validated (0 errors across all 752 questions). Next agent should pick up **Phase 5: Stage-1 Trial Battery (CSSS + OPAM Micro-Timer Runner)**.
    - **Dynamic Option Schemas:** Full mathematical support for 2-choice (`Yes/No`), 3-choice (`Cubes 1/2/3` with 3D models embedded in option buttons), 4-choice, and 5-choice question structures.
    - **Crisp Vector Isometric Cubes & Shared Figure Renderer (`CubeRenderer.tsx`, `QuestionFigures.tsx`):** Programmatic 3D SVG isometric cube renderer supporting dynamic text scaling, Unicode shapes (`○`, `●`, `✕`, `△`, `▲`, `□`, `■`, `↑`, `→`, `↘`, `✉`, `⇦`, `θ`, `ɣ`), and dark/light mode switching — rendered consistently in both the live CBT viewport and post-submission solution cards.
    - **Testbook-Style Question Palette:** Numbered 1-to-N grid with live status indicators:
      - Attempted/Answered (Green)
      - Not Attempted/Unanswered (Red/Orange)
      - Marked for Review (Purple)
      - Answered & Marked for Review (Purple with Green badge)
      - Not Visited (Slate/Muted)
    - **Test Controls:** Section countdown timer with auto-submit on `00:00`, `Mark for Review & Next`, `Clear Response`, `Previous`, `Save & Next`, and `Submit Test` confirmation modal with unanswered item warnings.
    - **Official DIPR OIR Rating Engine (`calculateOirRating`):** Translates raw test scores into official DIPR grades (OIR 1 to 5) with calibrated Stage-1 screen-in probability meters and senior assessor psychological feedback.
  - **PPDT Simulator (`/screening/ppdt`):**
    - **10-Slide Authentic DIPR Picture Corpus (`public/images/ppdt/` & `src/data/ppdt/scenarios.ts`):** High-fidelity ambiguous social situations covering academic notice boards, nocturnal research, village healthcare, peer counselling, Himalayan trek logistics, rural cottage industry, stuck tractor clearance, rainwater harvesting, improvised river bridging, and storm field patrol.
    - **PPDT Test History & Evaluated Story Archive:** Replaced static rotation grid with an interactive chronological attempt feed. For each past attempt, the candidate can review:
      - Picture # and attempt timestamp.
      - Official Stage-1 screening verdict (`SCREEN-IN`, `BORDERLINE`, `SCREEN-OUT`) and percentage score.
      - Action line and perceived angle.
      - Complete **transcribed story text (OCR extracted from physical sheet image or typed text)** stored directly in history state.
      - One-click access to reload and review the comprehensive psychological evaluation report, OLQ breakdown, and assessor narration coaching.
    - **Blind Unlabelled Stimuli Protocol (Raw Psychological Projection):** To preserve authentic Thematic Apperception and prevent cognitive bias or rote coaching cues, candidates are never shown picture titles, category tags, expected character counts, or theme descriptions before or during the test. Redundant bottom preview inspection tabs and demographic spoiler cards have been completely removed.
    - **100% Unobstructed Projection Canvas:** During the 30-second projection phase, the ambiguous picture is rendered completely unobscured on a pure dark canvas with no bottom overlay banners, ensuring full visual clarity of subtle cues, character expressions, ground conditions, and background details.
    - **Non-Repeating Picture Rotation Engine (`src/data/ppdt/cycleManager.ts`):** Guarantees zero picture repetition across testing sessions. Uses a randomized Fisher-Yates permutation cycle queue where candidates are guaranteed to see every single picture in the pool exactly once before any picture can be repeated. Crucially, picture consumption is registered the exact millisecond the 30-second projection starts (`consumeScenarioOnTestStart`): if a candidate launches a test and immediately closes the tab, shuts their laptop, or navigates away, that picture is permanently recorded as seen for the cycle. Next time they open the website, the engine automatically advances to the next unseen picture in the cycle. Automatically increments to Cycle $N+1$ upon completion with a fresh random shuffle and HUD progress tracking (`completedInCycle / total`).
    - **Authentic Stage-1 Simulation Timers:** 30-second authentic projection phase displaying the actual ambiguous picture with optical vignette and progress countdown $\rightarrow$ 4-minute strict physical writing phase with minute-by-minute milestones and native Web Audio API pen-down buzzer.
    - **Post-Buzzer Submission Latency Tracker:** Live stopwatch tracking seconds taken to submit after the buzzer ($>30$ seconds latency flags potential continued writing in psychological assessment).
    - **Dual Submission Intake & Production Sync Hardening:**
      1. *Physical Sheet Photo Intake*: Drag-and-drop / file selector or Cross-Device QR Live Sync (`/screening/ppdt/mobile-upload?session=...`) with shared client-side canvas JPEG compression (`src/lib/imageUtils.ts`), keeping payloads under serverless limits.
      2. *QR Session Rotation & Multi-Instance Storage*: `sessionId` rotates automatically on every new test launch and photo retake (`DELETE /api/screening/ppdt-sync` immediately clears consumed captures so previous uploads never bleed across attempts). Sync route (`/api/screening/ppdt-sync`) persists records in HMR-safe `globalThis` cache plus optional private Supabase Storage bucket (`ppdt-sync-temp`) for serverless deployments.
      3. *Online DIPR Sheet Entry*: Candidate can open the Digital Character Box (Age, Sex, Mood, Action line) and live word-counter story editor directly **during** the 4-minute writing countdown or post-buzzer.
    - **Printable A4 Answer Sheet:** `Sheet Format Guide` modal includes print-specific styles (`print:hidden` / white A4 template) for clean physical practice sheet printing.
    - **AI Multimodal Psychological Evaluation Engine (`/api/screening/ppdt-evaluate`):**
      - *Model Engine*: Powered by Google `gemini-3.5-flash-lite` (with cascading fallback to `gemini-3.8-flash` and `gemini-flash-latest`), stripping optional markdown JSON fences and normalizing all OLQ/narrative arrays safely.
      - *Accurate Offline/Fallback Handling*: Fallback mode parses real typed character box & story inputs cleanly, and for photo-only uploads when AI Vision OCR is unavailable avoids fabricating fake scores or mock transcriptions.
      - *Multi-POV Perspective Spectrum (Zero Rigid Theming)*: In authentic DIPR psychology, hazy ambiguous pictures allow candidates to project diverse subconscious values. The engine is fed 3 to 5 distinct valid perspectives per slide (e.g. Agricultural Cooperative vs Flood Relief vs Cottage Industry vs Waste Management vs Child Labour Eradication) with visual cue justifications and perceptual boundaries (plausible vs implausible distortions). The evaluator first identifies the candidate's chosen POV, validates its visual plausibility, and evaluates the 15 OLQs based on the quality of planning and execution *within their chosen perspective*, rather than penalizing divergence from a single template.
      - *Tripartite Narrative Architecture Scoring*: Explicit DIPR 3-phase structural audit:
        1. *Past Genesis (~15-20% weight)*: Evaluates backdrop authenticity and plausible trigger circumstances without cinematic melodrama.
        2. *Present Action (~60-70% weight)*: Assesses concrete, step-by-step organizational mobilization, leadership delegation, and practical resource utilization.
        3. *Future Outcome (~15-20% weight)*: Validates lasting constructive closure, community/societal benefit, and handover of sustainable systems.
      - *Hero Demographic Projection Audit*: Compares candidate age/gender to the projected hero, verifying main character encirclement in the box, centrality in the narrative, and psychological ownership.
      - *5 Assessor Red Flag Pitfalls*: Scrutinizes for classic psychological screening traps:
        1. *Superman Syndrome*: Hero single-handedly executing tasks without mobilizing or delegating to the group.
        2. *Passive Bystander*: Hero merely watching, contemplating, or calling outside authorities rather than initiating action.
        3. *Morbid/Crime Obsession*: Forcing accidents, sudden deaths, murders, or suicides onto ambiguous neutral scenes.
        4. *Wishful Thinking*: Unearned happy endings where problems magically resolve without tangible work.
        5. *Pre-cooked/Rote Story*: Pre-memorized coaching stories that violate physical cues in the picture.
      - *Official Stage-1 Recommendation Verdict*: Calibrated assessor outcome (`SCREEN-IN`, `BORDERLINE`, or `SCREEN-OUT`) with detailed psychological verdict reasoning and Stage-1 screen-in probability meter (0-100%).
      - *15 Officer Like Qualities (OLQ) Matrix*: Detailed ratings (Outstanding / High / Above Average / Average / Vulnerable) with assessor observations mapped across Factor I (Planning & Organizing), Factor II (Social Adjustment), Factor III (Social Effectiveness), and Factor IV (Dynamic).
      - *Senior Assessor 1-Minute Individual Narration Strategy*: Exact 60-second delivery breakdown for the subsequent Group Discussion phase.
      - *Alternative POVs for GD Synergy*: Displays other valid themes candidates could encounter from peers in the 15-person chest group discussion.
      - *DIPR Benchmark Reference Model Story*: High-scoring reference narrative provided for candidate comparison.
- [x] **Phase 5: Stage-1 Trial Battery (CSSS + OPAM Micro-Timer Runner) (COMPLETED & VERIFIED)**
  - **DIPR De Novo Computerised Screening Architecture:** Built full-fidelity digital simulation of the computerized Stage-1 screening battery developed by DIPR (DRDO) for SSB trial batches.
  - **Modular Architecture & 3 Distinct Sets per Test Battery:**
    - **CSSS Cognitive Trial Battery (`/screening/csss`):**
      - 3 distinct, fully-modular test sets:
        1. *Set 1 (Alpha Operational Trial)*: `CSSS-ALPHA` — 25 modular items across all 5 subtests.
        2. *Set 2 (Bravo Advanced Spatial & Audio Battery)*: `CSSS-BRAVO` — 25 modular items with micro-pitch intervals and 4x4x4 cube geometry.
        3. *Set 3 (Charlie Neuro-Cognitive Stress Trial)*: `CSSS-CHARLIE` — 25 modular items with high-tempo stress trials and 180° matrix rotations.
      - 5 Core Cognitive Subtests implemented:
        1. *Auditory Discrimination (Headphone Battery)*: Pure synthesizer acoustic signals using native Web Audio API (`csssAudioEngine.ts`) generating pitch pairs (Tone A vs B), rapid pip bursts (count high/low pips), and military NATO callsigns through simulated electronic warfare static crackle.
        2. *Space & Form Perception*: 2D net cube folding to 3D isometric dice with theme-adaptive SVG vectors (`csssSvgHelpers.ts`), painted multi-cut solid cube mathematics, and optical mirror/water images.
        3. *Working Memory & Attention*: Dual-phase presentation engine: 8-second stimulus matrix flash with visual countdown bar $\rightarrow$ automated vanish/mask $\rightarrow$ masked prompt recall with mental rotation and arithmetic verification.
        4. *Perceptual Speed & Visual Closure*: Fast target coordinate scanning, alphanumeric cancellation, odd-one-out mathematical anomalies, and spatial pathfinding.
        5. *Linguistic Reasoning & Verbal Speed*: High-speed military verbal analogies, tactical ciphers, and rapid deductive syllogisms.
      - **Terminal CBT Test Engine (`/screening/csss/test`):**
        - Strict per-question countdown micro-timers (16 to 30 seconds) with visual urgency indicator (green $\rightarrow$ amber $\rightarrow$ pulsing red) and auto-advance on `00:00`.
        - Authentic one-way flow with **zero backtracking** (no back button), strictly mirroring DIPR terminal rules.
        - Automated calculation of DIPR OIR Grade (Grade 1 to 5) and Screen-In Probability Meter.
      - **Cognitive Diagnostics & Question Audit (`/screening/csss/result`):**
        - Comprehensive review screen displaying OIR grade, accuracy %, average response latency, subtest performance breakdown, and a modular question-by-question review list with status filters (All, Correct, Incorrect, Timed Out).
        - Includes audio replay buttons, revealed memory matrix displays, option comparison, and detailed assessor cognitive explanations.
    - **OPAM Psychometric Assessment Suite (`/screening/opam`):**
      - 3 distinct, calibrated psychometric sets:
        1. *Set 1 (Alpha Comprehensive Profile)*: `OPAM-ALPHA` — 30 modular items evaluating all 15 OLQs, Lie Scale traps, and cross-validation twins.
        2. *Set 2 (Bravo Tactical Leadership Battery)*: `OPAM-BRAVO` — 30 modular items focusing on Factor III (Social Effectiveness) and Factor IV (Dynamic).
        3. *Set 3 (Charlie Behavioral Synergy Battery)*: `OPAM-CHARLIE` — 30 modular items evaluating Factor II (Social Adjustment) and Chetwode responsibility markers.
      - Three authentic DIPR question formats:
        1. *5-Point Likert Behavioral Ratings*: Strongly Disagree to Strongly Agree with 1-click & keyboard (`1` to `5`) response.
        2. *Forced-Choice Ipsative Dilemmas*: Pits two positive traits against each other to prevent uniform self-idealization and reveal true behavioral bias.
        3. *Tactical & Social Scenarios*: Micro-dilemmas evaluating crisis management, team load redistribution, and Chetwode ethics.
      - **DIPR Validity & Trap Mechanisms:**
        - *Social Desirability ("Lie Scale / Saint Trap")*: Absolute perfection statements (e.g., *"I have never told a lie"*, *"I never get angry"*). Selecting "Strongly Agree" triggers high coaching/faking warnings.
        - *Cross-Validation Paired Twins*: Evaluates identical psychological traits phrased oppositely across separated items (e.g. Q09 & Q20) to compute consistency index.
        - *Instinctive Pacing*: 20-second per-item tempo engine with auto-advancing submission within 280ms to capture raw instinctive responses.
      - **Psychometric Diagnostics & 15-OLQ Radar (`/screening/opam/result`):**
        - Composite recommendation verdict: `SCREEN-IN (STRONG POTENTIAL)`, `BORDERLINE (FURTHER REVIEW)`, or `SCREEN-OUT (LOW COMPATIBILITY)` with assessor overview.
        - Social Desirability / Lie Scale meter (0-100%) categorized into *Authentic & Natural*, *Minor Idealization*, or *High Coaching Alert*.
        - Consistency Twin variance score and decision latency index.
        - 4 Classical Factors breakdown (Factor I to IV) and 15 individual OLQ ratings with detailed assessor psychological commentary on every question.
  - **Candidate Experience & Assessor Motive Alignment:**
    - Streamlined dashboard top navigation by removing standalone PIQ button (consolidated into avatar dossier window).
    - Replaced long greeting subtitle with dynamic, concise 1-line tactical recommendation computed from candidate dossier metrics.
    - Corrected board nomenclature to official Indian Armed Forces designations: `SERVICES SELECTION BOARD (SSB)`, `AIR FORCE SELECTION BOARD (AFSB)`, and `NAVAL SELECTION BOARD (NSB)`.
    - Removed "All 4 Wings" segmented filter; established direct 4 Day-Wise classifications (`Day 1: Screening`, `Day 2: Psychology`, `Day 3-4: GTO`, `Day 2-4: Interview`).
    - Completely stripped promotional feature copy (e.g. "CBT Exam Mode", "QR Code Mobile Sync", "4-Min Strict Buzzer", "Printable Sheet") across Dashboard and Screening Hub.
    - Re-grounded all module cards strictly in candidate expectations and official assessor evaluation objectives (emphasizing that in PPDT no perspective is right or wrong, but rather how candidates think, structure solutions, and exhibit constructive initiative).
  - **Complete Homepage Redesign (Process-Centric & Flowing Vein Aesthetic):**
    - Redesigned the homepage from scratch around candidate education and authentic SSB process transparency rather than promotional app feature pitches.
    - Implemented the **Flowing Vein Aesthetic**: continuous scroll-driven SVG spine utilizing Framer Motion's `useScroll` and `useSpring`, pulsing in military cyan/emerald/gold.
    - **Stage-1 Screening Bifurcation:** The central vein physically forks into two parallel streams:
      1. *Branch A (Active Operational Standard)*: Legacy OIR verbal & non-verbal booklets + PPDT (30s picture, 1m box, 4m story, 1m individual narration, 10-15m group discussion).
      2. *Branch B (New DIPR Digital Battery)*: CSSS cognitive engine (16-30s micro-timers, headphone audio, flash memory, spatial folding) + OPAM psychometrics (15 OLQs, forced-choice pairs, Lie Scale).
    - **Convergence Gate:** The two veins gracefully fuse into the *Screen-In Junction* (Tri-assessor conference & permanent chest numbers).
    - **Full 5-Day Gauntlet Serial Progression:**
      - *Day 00*: Arrival, MCO reception, document verification, chest number allocation, Joint Director opening address.
      - *Day 01*: Stage-1 Screening Battery (Split pathway).
      - *Day 02*: Stage-2 Psychology (TAT 11+1 slides, WAT 60 words @ 15s, SRT 60 scenarios @ 30m, SD 5 paragraphs).
      - *Day 03-04*: Stage-2 GTO Outdoor Ground Series (GD, GPE sand model, PGT cantilevers, HGT, IOT 10 obstacles, Command Task, Snake Race, Lecturette, FGT).
      - *Day 02-04*: Personal Interview (CIQ 1 to 5 sequences, PIQ Form 107-A cross-examination, military/current affairs).
      - *Day 05*: The Final Board Conference, 15 OLQ cross-synthesis across the three independent techniques (Psychological, Interview, Ground Tasks), roll call of recommended chest numbers, and Special Medical Board (SMB) progression.
    - **App Feature Weaponry Suite (`SSBPlatformFeatures.tsx`):** Highlighted at the bottom of the journey, demonstrating how SSB Astra equips candidates for each specific day of the gauntlet.
    - **Component Architecture:** Added `SSBHero.tsx`, `InteractiveGridBackground.tsx`, `SSBProcessJourney.tsx`, `SSBPlatformFeatures.tsx`, `AuthGuard.tsx`, `src/lib/authClient.ts`, and `src/lib/scrollUtils.ts`; refreshed `Navbar.tsx`, `FAQ.tsx`, `Footer.tsx`, and `src/app/page.tsx`.
  - **Authentication Isolation, Interactive Hero Grid & Smooth Scrolling Optimization:**
    - **Strict Route Protection (`AuthGuard` per page + `src/app/screening/layout.tsx`):** Protected `/dashboard`, `/profile`, `/screening`, `/screening/oir`, `/screening/ppdt`, `/screening/csss/*`, and `/screening/opam/*` against unauthenticated access, redirecting cleanly to `/login?next=...` (excluding `/screening/ppdt/mobile-upload` for phone QR scans). Placed `AuthGuard` inside each page segment rather than blocking `{children}` inside `screening/layout.tsx` so Next.js 16 `cacheComponents` instant-navigation segment validation renders every route cleanly without dropped segments.
    - **Session-Scoped Cache Integrity (`src/lib/authClient.ts`):** Eliminated hardcoded demo fallbacks (`demo-officer` / `Cadet Aspirant`) in `/dashboard` and `/profile`; `signOutCandidate` purges user-specific `localStorage` caches on logout, and `syncActiveUserStorage(userId)` automatically isolates caches per authenticated account ID so data from previous logins never leaks across sessions.
    - **60fps Interactive Hero Graph (`InteractiveGridBackground.tsx`):** Added visible base & sector military coordinate grids across Hero with GPU-composited radial cursor spotlight lighting nearby graph lines dynamically via CSS custom properties (`--gx`, `--gy`) with zero React re-renders.
    - **Scroll & Anchor Performance:** Replaced heavy `blur-[140px..220px]` compositor filters with lightweight CSS radial gradients and added fast eased `smoothScrollToId` (~320ms) across homepage navigation links.
  - **Retina HD Scroll-Zooming PPI Radar & Site-Wide Glassmorphic UI System:**
    - **Retina HD Scroll-Zooming Military Radar (`src/app/layout.tsx`, `InteractiveRadarBackground.tsx`):** Replaced the square grid background across `RootLayout` with a crisp up-to-3x DPR HTML5 `<canvas>` Plan Position Indicator (PPI) radar. Features smooth exponential scroll-linked zoom-out (`2.25x` close-up at top zooming smoothly to `0.28x` on deep pages / proportional zoom on medium pages), world-space concentric range rings (`WORLD_RING_STEP = 96`) that shrink inward as new outer rings and outer contacts appear, fixed perimeter compass ticks (`000/090/180/270`), a calm rotating phosphor sweep wedge (`0.42 rad/s`), seeded contacts including priority red (`kind: "red"`), green/blue, and amber/yellow targets, and polar cursor interaction (radial ring/spoke glow, orbital range-lock arc, bearing vector, blip target-lock brackets, and click/hover ping ripples), with feathered section dividers and `print:hidden` support.
    - **Site-Wide Glassmorphic UI System (`src/app/globals.css`, all routes):** Introduced shared `@layer components` utilities (`.glass-panel`, `.glass-subpanel`, `.glass-chip`, `.glass-modal`) with subtle translucent surface mixes, backdrop blur, and uniform 4-sided perimeter borders (`--glass-border`, `--glass-border-subtle`, `--glass-border-strong`) so every button, pill, input, and card renders a clear closed outline across both themes—applied uniformly across every route and sub-module (`Navbar`, `SSBHero`, `SSBProcessJourney`, `SSBPlatformFeatures`, `FAQ`, `Footer`, `/login`, `/dashboard`, `/profile`, `/screening`, `/screening/oir`, `/screening/ppdt`, `/screening/csss/*`, `/screening/opam/*`), while preserving `bg-black` on 30s PPDT projection and `bg-white`/`print:bg-white` on QR codes and printable A4 answer sheets.
    - **Anchor Scroll Flush Alignment (`scrollUtils.ts`, `SSBProcessJourney.tsx`, `SSBPlatformFeatures.tsx`, `FAQ.tsx`):** Placed `#ssb-journey`, `#features`, and `#faq` anchor targets directly on section header blocks (`scroll-mt-[72px]`, default `headerOffset = 72`) so section titles sit right below the fixed navbar without vertical gap.
    - **SEO Metadata & Simplified Copy (`layout.tsx`, `robots.ts`, `sitemap.ts`, homepage & dashboard components):** Added search metadata/OpenGraph/`robots.txt`/`sitemap.xml` targeting SSB interview preparation queries, simplified copy across homepage sections, standardized `Candidate Dashboard` / `Candidate Portal` / `Screening Hub` naming (removing `"HQ Dashboard"` / `"CANDIDATE HQ"`), and removed the boxed `"Focus"` button in favor of clean symmetric recommendation text alongside the balanced metrics row.
    - **Unified Animated Portal Tab Shell (`PortalWorkspace.tsx`, `src/types/piq.ts`, `DashboardTab.tsx`, `ScreeningHubTab.tsx`, `ProfileTab.tsx`):** Consolidated `/dashboard`, `/screening`, and `/profile` under a persistent symmetrically centered top navigation shell (`Candidate Dashboard` | `Screening Hub` | `PIQ Form`) across both desktop and mobile viewports so switching tabs never drops the selector bar. Added bidirectional directional spring slide transitions (`AnimatePresence mode="popLayout"` + Framer Motion `layoutId` active pill slides) across top portal tabs, Dashboard Day 1–4 tabs, and PIQ Form sections 1–4, syncing URL cleanly via `history.pushState` / `popstate` and keeping PIQ state shared across views.
  - **Next Agent Handoff:** Phase 5, HD Scroll-Zooming Radar, Site-Wide Glassmorphism, Unified Portal Slide Navigation, SEO Copy, and Candidate Dashboard Overhaul are complete and verified. Next agent should pick up **Phase 6: Stage-2 Psychology Suite (TAT, WAT, SRT, SD)**.
- [ ] **Phase 6: Stage-2 Psychology Suite (TAT, WAT, SRT, SD)**
  - Slide projection timers, auto-advancing WAT words, SRT response recorder.
- [ ] **Phase 7: GTO Tactical Planning (GPE)**
  - Interactive map scenarios, resources, constraints, and plan submission.
- [ ] **Phase 8: Scoring & Composite 15-OLQ Intelligence Engine**

---

## 4. Engineering Standards & Conventions
1. **Component Modularity:** UI presentation, state machines, and audio synthesizers are decoupled in `src/components/` and `src/lib/`.
2. **Deterministic Data:** Question schemas must store factor tags, target duration, audio frequency parameters, and paired consistency IDs.
3. **Responsive Simulation:** Desktop-first for faithful terminal reproduction, with complete mobile adaptation for drill preparation.
