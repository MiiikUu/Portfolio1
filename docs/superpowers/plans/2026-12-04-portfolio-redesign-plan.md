# Portfolio Redesign Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Transform the Lovable portfolio template into Gian Paul Aspacio's distinctive terminal + backend-systems portfolio (3rd-year BSIT @ PCU-Dasmariñas, backend engineer trajectory).

**Architecture:** A single JetBrains Mono typography system, graphite/cyan design tokens, interactive hero terminal, command palette (cmdk), request-log work view, and system-design-doc project detail pages. Deletes styleguide and template placeholders.

**Tech Stack:** React 18, Vite 5, TypeScript, Tailwind CSS 3, shadcn/ui (radix), react-router-dom 6, cmdk.

**Spec:** `docs/superpowers/specs/2026-12-04-portfolio-redesign-design.md`

## Global Constraints

- Typography: **JetBrains Mono** only, across all headings, body, and code.
- Colors: HSL tokens aligned with `--background: 216 16% 6%` (`#0E1114`), `--primary: 197 100% 68%` (`#5CC8FF` cold cyan).
- Dead template utilities (`glow-primary`, `bg-grid`, `hover-lift`, `animate-fade-in-up`, staggers) are fully removed.
- No fake metrics, no stock photos, no simulated contact form.
- Target deployment: Vercel / Netlify (`BrowserRouter` compatible).

## Review Focus

1. **Terminal keyboard handling on mobile**: ensure input does not trigger unwanted virtual keyboard popups on load (tap-to-focus only, `autoCapitalize="none"`, `autoComplete="off"`).
2. **Command execution safety**: unknown commands in hero terminal return clear `zsh: command not found` error rather than crashing.
3. **Router fallback**: `/work/reserba` and `/work/ecogai` load correct system design doc without undefined errors.
4. **Reduced motion**: `prefers-reduced-motion: reduce` disables the typing cursor blink and boot sequence, rendering static text instantly.
5. **Accessibility**: color contrast of `--primary` (`#5CC8FF`) on `--background` (`#0E1114`) exceeds WCAG AA (4.5:1).

---

### Task 1: Design tokens & typography cleanup

**Files:**
- Modify: `src/index.css`
- Modify: `index.html`

**Interfaces:**
- Consumes: Tailwind classes and CSS variables.
- Produces: Updated design tokens (`--background`, `--primary`, etc.) and font family setup.

- [ ] **Step 1: Edit `src/index.css` to replace neon green with cold cyan `#5CC8FF`, graphite background `#0E1114`, and mono-only rules**
- [ ] **Step 2: Delete dead template animation/utility classes (`glow-primary`, `bg-grid`, `hover-lift`, `animate-fade-in-up`, staggers) from `src/index.css`**
- [ ] **Step 3: Verify build compiles cleanly**
  Run: `npm run build`
  Expected: Success without CSS syntax errors

---

### Task 2: Global chrome & command palette

**Files:**
- Modify: `src/components/layout/Header.tsx`
- Modify: `src/components/layout/Footer.tsx`
- Modify: `src/App.tsx`
- Create: `src/components/CommandPalette.tsx`

**Interfaces:**
- Consumes: `cmdk`, `react-router-dom`
- Produces: CLI-flag header navigation (`--home --work --about --contact`), uptime footer clock, Ctrl+K command palette.

- [ ] **Step 1: Write `src/components/CommandPalette.tsx` using `cmdk` for quick page jumps**
- [ ] **Step 2: Update `src/components/layout/Header.tsx` to render CLI-style nav (`--home`, `--work`, `--about`, `--contact`) and wire up Ctrl+K trigger**
- [ ] **Step 3: Update `src/components/layout/Footer.tsx` to include monotonic session uptime counter and real links (GitHub MiiikUu, mailto)**
- [ ] **Step 4: Mount `CommandPalette` in `src/App.tsx`**

---

### Task 3: Interactive hero terminal & Home page

**Files:**
- Create: `src/components/Terminal.tsx`
- Modify: `src/pages/Home.tsx`

**Interfaces:**
- Consumes: Terminal commands registry (`whoami`, `skills`, `projects`, `contact`, `clear`, `open`), `useNavigate`
- Produces: Interactive terminal component and redesigned Home page.

- [ ] **Step 1: Write `src/components/Terminal.tsx` with boot sequence, command input, history, and navigation handlers**
- [ ] **Step 2: Rewrite `src/pages/Home.tsx` to feature the terminal hero, concise identity intro, and competition highlights**
- [ ] **Step 3: Test terminal input and command execution in dev server**

---

### Task 4: Work page & stack registry

**Files:**
- Modify: `src/pages/Work.tsx`

**Interfaces:**
- Consumes: Projects data array
- Produces: Request-log style project list (`GET /work/reserba → 200`) and structured stack registry.

- [ ] **Step 1: Rewrite `src/pages/Work.tsx` to render projects as expandable request-log entries with status codes and stack chips**
- [ ] **Step 2: Add the Stack Registry section grouped by layer (Languages, Frameworks, Data, Infra, Tooling)**

---

### Task 5: Project detail system design docs

**Files:**
- Modify: `src/pages/ProjectDetail.tsx`

**Interfaces:**
- Consumes: `useParams`, project slugs (`reserba`, `ecogai`)
- Produces: System design doc layout with SVG architecture diagram, challenges, features, and public GitHub links.

- [ ] **Step 1: Update `src/pages/ProjectDetail.tsx` with verified data for Reserba (Laravel API + React) and Ecogai (React Native + Django)**
- [ ] **Step 2: Embed clean inline SVG system architecture diagrams for both projects**
- [ ] **Step 3: Add public GitHub repository links (`https://github.com/MiiikUu/Reservation-Management-System`, `https://github.com/MiiikUu/Ecogai-Project`)**

---

### Task 6: About, Contact, & 404 pages

**Files:**
- Modify: `src/pages/About.tsx`
- Modify: `src/pages/Contact.tsx`
- Modify: `src/pages/NotFound.tsx`
- Delete: `src/pages/Styleguide.tsx`

**Interfaces:**
- Consumes: Personal background (PCU-Dasmariñas, BSIT 2028, AWS Innovations Cup, DICT Regional Finalist)
- Produces: Restyled About, Contact (no fake form), and terminal-style 404. Delete Styleguide.

- [ ] **Step 1: Rewrite `src/pages/About.tsx` with real education, backend trajectory, and competition timeline (no stock photo)**
- [ ] **Step 2: Rewrite `src/pages/Contact.tsx` to remove the simulated form and provide direct mailto / GitHub links**
- [ ] **Step 3: Rewrite `src/pages/NotFound.tsx` as a terminal error (`command not found`)**
- [ ] **Step 4: Delete `src/pages/Styleguide.tsx` and remove its route from `App.tsx`**

---

### Task 7: Build verification & cleanup

**Files:**
- Modify: `src/App.tsx` (if cleanup needed)

**Interfaces:**
- Consumes: All updated components and pages
- Produces: Clean, warning-free production build.

- [ ] **Step 1: Run production build and fix any TypeScript or bundle errors**
  Run: `npm run build`
  Expected: Clean build output
- [ ] **Step 2: Verify responsive design and keyboard navigation**
