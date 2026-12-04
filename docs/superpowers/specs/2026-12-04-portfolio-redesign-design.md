# Portfolio Redesign — Gian Paul Aspacio

Date: 2026-12-04

## Intent and why

Replace the placeholder content and generic look of a Lovable-generated Vite + React
portfolio template with a real, distinctive portfolio for **Gian Paul Aspacio** — a 3rd
year BSIT student at Philippine Christian University Dasmariñas, aiming at software /
backend engineering roles. This is a job-application asset: a hiring manager or recruiter
spends 30–60 seconds scanning it. Everything shown must be real (no fake projects, fake
metrics, stock photos, or fictional employers), and the design must *demonstrate* backend
thinking rather than merely claim it.

The user chose direction **C: terminal shell wrapper + backend systems layer**, and asked
for it to be "more interactive and more unique," using frontend-design discipline.

## Goals

- Every page carries real content about Gian Paul: identity, education, stack, two real
  projects, two real competitions, real contact links.
- The visual identity is unique and thematically coherent: a developer who lives in the
  backend. Terminal + systems motifs, but executed with restraint and craft, not a wall
  of neon-green monospace clichés.
- Interactive moments that serve the "backend engineer" story: a working hero terminal,
  status-code section markers, project pages presented like system design docs, a skills
  section drawn as service dependencies.
- Quality floor: responsive to mobile, keyboard accessible, `prefers-reduced-motion`
  respected, WCAG AA contrast.

## Non-goals / anti-goals

- No fake content of any kind. If a metric or claim can't be attributed, it's cut.
- No contact form that pretends to send anything — the template's form fakes a POST.
  Replace with direct channels (mailto, GitHub).
- No generic "SaaS card grid with rounded cards and soft shadows" look.
- No ALL-CAPS eyebrow labels, no middle-dot meta strings, no gradient washes, no
  fade-up-on-every-section motion (the template's current default and a generative tell).
- No backend or build additions beyond the existing stack (React 18, Vite 5, Tailwind 3,
  shadcn/ui, react-router 6). No new heavy dependencies; framer-motion is allowed for the
  one orchestrated hero moment but plain CSS/IntersectionObserver is preferred where it
  suffices.

## Constraints

- Must run from the extracted template in this worktree (`.tmp-extract/gian-paul-aspacio-portfolio`
  content becomes the project source).
- Keep the existing routing structure (/, /work, /work/:slug, /about, /contact) and the
  shadcn/ui component base — restyle and extend rather than rewrite from scratch.
- Lovable bridge plugins in package.json can be left as-is (harmless) but nothing may
  depend on Lovable services.
- Single accent color discipline: boldness is spent on ONE memorable element per page.

## Real content (the only allowed content)

- **Person**: Gian Paul Aspacio. 3rd Year, BS Information Technology, Philippine Christian
  University Dasmariñas. Aspiring software engineer, backend focus.
- **Stack** (skills section organized by backend-first layers):
  - Languages: Python, Java, PHP, JavaScript/TypeScript (React)
  - Frameworks: Django, Laravel, React
  - Data: PostgreSQL, MongoDB
  - Infra/DevOps: AWS, Docker, Kubernetes
  - Tooling: Git, GitHub Actions
- **Projects**:
  - **Reserba** — reservation system for Barangay Sampaloc II, Dasmariñas City. Residents
    book facilities and borrow equipment online; staff run the queue, walk-in bookings,
    handovers, returns, and cash collection; admins manage accounts, reports, audit, and
    backups. Built with **Laravel API + React** (verified against the public repo
    `MiiikUu/Reservation-Management-System`, language PHP, whose own description
    confirms the architecture). Repo: https://github.com/MiiikUu/Reservation-Management-System
  - **Ecogai** — full-stack mobile app for monitoring pollution levels, AI-powered health
    recommendations, and navigation away from polluted zones. Built with
    **React Native (mobile) + Django (backend)** per the user. Repo:
    https://github.com/MiiikUu/Ecogai-Project — NOTE: this repo is a fork; the builder
    should link it but the project pages must describe Gian Paul's actual contribution
    honestly (the user has not yet specified his role in Ecogai; the page presents the
    project and stack without claiming solo authorship).
- **Experience**:
  - AWS Innovations Cup — November 2025.
  - DICT Startup Challenge 2026 — Regional Finalist.
- **Education**: BSIT, PCU-Dasmariñas, expected graduation **2028**.
- **Hosting**: Vercel or Netlify — `BrowserRouter` works as-is; no router changes needed.
- **LinkedIn**: none; contact = GitHub + email only.
- **Links**: GitHub https://github.com/MiiikUu · email aspaciopaul438@gmail.com

## Approaches considered (visual direction)

1. **A. Terminal, deepened** — keep template's dark/terminal look, add interactive hero
   terminal + command-palette nav. Rejected as the whole answer: terminal portfolios are
   themselves now a cliché among dev portfolios; the neon-green-on-black acid accent is a
   documented generative default.
2. **B. Backend systems aesthetic** — HTTP status-code sections, request-flow motifs,
   dependency-graph skills. Distinctive but, as pure decoration, risks reading as sticker
   code if the underlying design is weak.
3. **C. Fused (chosen)** — the terminal is the *wrapper* (one hero moment, mono type
   discipline) and the backend systems layer is the *content structure* (sections as
   endpoints, projects as design docs, skills as services). Chosen because it demonstrates
   the identity instead of decorating it.

## Design system

### Color

Base: deep graphite, not pure black, with a warm off-white text and a single signal
color. The template's `130 100% 50%` pure neon green is replaced — it is the most common
"dark dev portfolio" accent and fails restraint. New palette:

- `--bg` `#0E1114` (blue-tinted graphite, like a terminal at dusk)
- `--bg-raised` `#151A1F` (cards, terminal window)
- `--ink` `#E8EAED` (primary text, warm gray-white)
- `--ink-dim` `#9AA3AB` (secondary text, AA on bg)
- `--signal` `#5CC8FF` (the one accent: cold cyan-blue — "process is running" — used
  ONLY for interactive/active states and the status-code markers)
- `--ok` `#7EE787` (used only in terminal output where green is semantically correct)
- `--warn` `#FFB86B` (rare, semantic only — e.g. "in progress" statuses)
- borders: `#232A31`

### Type

- **JetBrains Mono** — kept, but now load-bearing everywhere as the *only* family. The
  whole site is set in mono at disciplined sizes; hierarchy comes from weight, size,
  spacing, and color — not from mixing families. (One family, clearly owned, is the
  deliberate choice; two families would dilute the terminal identity.)
- Scale: 12 / 14 / 16 / 20 / 28 / 40 / 56. Body line-height 1.7 for readability; max
  line length ~70ch.
- Headings are NOT all-caps; sentence case, heavier weight, tighter tracking.

### Layout

- 12-col container, max-w-6xl, generous vertical rhythm (~7rem between sections).
- Left-aligned content throughout; the terminal window in the hero is the only centered
  stage piece.
- Each page is structured as an "endpoint": a mono route path acting as the page marker
  (`GET /about`, `GET /work`, `GET /work/reserba`), with an HTTP status code chip
  (200 OK) beside it. This replaces all section labels — the structural device encodes
  the backend identity.

### Principles

1. **One bold thing per page.** Home: the terminal. Work: the request log. Project
   detail: the architecture diagram. Everything else stays quiet.
2. **The theme proves the person.** Every terminal/system element must be *functional*
   (typeable, navigable, honest) — decoration that merely imitates a terminal is cut.
3. **Mono discipline.** Mono everywhere means spacing and color do the work of font
   mixing. No neon glow, no scanlines, no matrix rain.
4. **Honesty is the design.** Real stack, real outcomes, no invented metrics. Where a
   project has no live demo, the button says so honestly or links to code only.

## Page-by-page design

### Home `/`

Hero: the interactive terminal IS the hero — a working terminal window (`--bg-raised`,
window chrome dots, title bar `gian@portfolio: ~`) that auto-runs a short boot sequence
on first visit (reduced-motion: static pre-rendered output), then accepts real input.
Commands: `help`, `whoami`, `education`, `skills`, `projects`, `contact`, `clear`,
`open <page>` (navigates). Below the window, a single line of plain text identity
("Gian Paul Aspacio — 3rd year BSIT, PCU-Dasmariñas. Backend-leaning software
engineer.") and one CTA link (`$ view projects →`).
No second section competing for attention: a compact "recent signals" strip (the two
competition results as one-line log entries, e.g. `[2026] DICT Startup Challenge — Regional
Finalist`) then straight into `/work`.

### Work `/work`

Projects listed as request log entries rather than cards: each project is a row styled
like an access-log line that expands (or routes) — `GET /work/reserba → 200`, with the
project name, one-line description, and stack chips inline. Hover/click behaves like a
request being routed. Two real projects only. Below, a "stack registry" — a compact
table of the technologies with role and confidence level, grouped by layer
(lang/framework/data/infra/tooling).

### Project detail `/work/:slug`

Structured as a **system design doc**:
- Header: `GET /work/reserba` + status chip + one-paragraph problem statement.
- **Architecture** section: an SVG diagram (hand-built, no image assets) showing the
  system's components and data flow — Reserba: clients → app → PostgreSQL + services
  (booking, queue, inventory, cash, audit); Ecogai: mobile client → API → pollution
  data + AI recommendation service. Builder draws honest boxes from the real build; if a
  component is uncertain, it's omitted rather than invented.
- **What I built** — features as user-facing capabilities.
- **Hard parts** — real engineering challenges, written honestly.
- **Stack chips** + links (GitHub repo if public, else nothing).
- Footer: `← previous endpoint` navigation between the two projects.

### About `/about`

`GET /about` header. Three beats, no photo (no real photo supplied — do NOT use stock):
1. **whoami** — identity paragraphs (student, backend trajectory, why backend).
2. **education** — PCU-Dasmariñas, BSIT, 3rd year, expected graduation stated as year.
3. **experience** — the two competitions as a mini timeline with honest one-line
   descriptions.
Skills appear here only as a pointer to /work's stack registry (no duplication).

### Contact `/contact`

`GET /contact` header. No form. Two large, obvious channels:
- `mailto:aspaciopaul438@gmail.com` — "the fastest way to reach me"
- `https://github.com/MiiikUu` — "where my code lives"
Plus a single line: open to internships and junior backend/software roles.

### 404

Styled as `404 Not Found` with the terminal voice: `command not found: <path>` and a
link home. The Styleguide page is deleted (template-only).

### Global chrome

- Header: `$ gian` wordmark; nav links rendered as flags: `--home --work --about
  --contact`, active flag in `--signal`.
- Footer: name, year, GitHub + email, and a live-clock "uptime" line (`session: 03:12:44`,
  monotonic) as the single quiet piece of terminal flavor — cut if it reads gimmicky in
  review.
- Motion: one orchestrated load sequence on Home (terminal boot); elsewhere motion only
  answers user action (expand, route). All animation behind `prefers-reduced-motion`.
- Command palette (Cmd/Ctrl+K) as global nav: jump to pages, toggle terminal focus.
  Uses shadcn `command` (cmdk) — already in the dependency tree. This is the second
  interactive layer beyond the hero terminal; scoped out if it balloons.

## Builder-check resolutions (recorded)

- **One endpoint marker per page**, plain mono dividers between sections (not per-section
  status codes).
- **Colors converted to HSL** for the existing shadcn token system; hex in this doc is
  the reference.
- **Dead template utilities** (`glow-primary`, `bg-grid`, `hover-lift`,
  `animate-fade-in-up`, staggers) deleted along with every usage across pages.
- **Terminal on mobile**: tap-to-focus only (no autofocus — soft keyboard), scrollable
  output, `type="text"` + `autoCapitalize="none"` + `autoComplete="off"`.
- **Command palette (Ctrl+K)** is the first thing cut if scope balloons; terminal +
  flag nav survive independently.
- **Footer uptime clock**: build it; cut in review if it reads gimmicky.
- **Reserba repo** is public and self-describing (Laravel API + React); Ecogai repo is
  public but a fork — link it, describe contribution honestly, no solo-authorship claims.
- **No photo on About** unless the user later supplies a real one.

## What's left to the builder

- Exact SVG architecture diagrams (grounded in the verified stacks; omit uncertain
  components rather than invent).
- Terminal command grammar and parser (simple, no dependency; command registry object).
- Copy polish throughout — sentence case, active voice, no filler.
- Lighthouse/keyboard/responsive verification before completion.
