# DESIGN.md — Koushik Yenumula Portfolio Redesign

## 1. Brand Positioning & Audience

- **Owner**: Koushik Yenumula (redesign of `https://koushikyenumula.vercel.app`)
- **Positioning**: **Java Backend & Full-Stack Developer**
- **Target Audience**: Java Backend, Full-Stack, and QA / Software Engineering recruiters and hiring managers.
- **Core Principle**: HTML-first engineering portfolio with a restrained procedural 3D hero (**"Obsidian Service Mesh"**). Every piece of readable content, navigation, and project evidence lives in crisp, semantic HTML—never trapped inside WebGL canvases or decorative animations.
- **Explicit Exclusions (Retired Branding)**:
  - Drop all legacy **"Silicon to Software"**, hardware, RTL, or FPGA references, copy, and iconography.
  - Project catalog is **fixed to exactly two projects**: **VelloxPrep** and **Personal Portfolio**. Do not add placeholder or filler projects.

---

## 2. Color Tokens

All colors are defined as CSS custom properties in `src/styles/tokens.css` and mirrored as typed constants only inside `src/scene/` where WebGL materials require hex/RGB values.

| Token Name | CSS Variable | Value | Usage |
| :--- | :--- | :--- | :--- |
| **Background Obsidian** | `--bg-obsidian` | `#11120D` | Root page background and WebGL `<Canvas>` clear color |
| **Elevated Surface** | `--bg-surface` | `#181A14` | Project cards, navbar drawer, detail panels, code/spec blocks |
| **Surface Hover** | `--bg-surface-hover` | `#1F221A` | Interactive card hover, secondary button hover, active table rows |
| **Hairline Structural Border** | `--border-hairline` | `#2A2E24` | 1px structural borders on cards, dividers, header, tags |
| **Primary Ink** | `--ink-primary` | `#FFFBF4` | Warm cream primary headings, body text, high-emphasis values |
| **Muted Ink** | `--ink-muted` | `#A6ABA0` | Subtitles, metadata, timestamps, secondary labels |
| **Signature Accent** | `--accent-ice` | `#BED9F4` | 3D wireframe/mesh edges, active route states, text links, focus rings |
| **Accent Dim Fill** | `--accent-dim` | `rgba(190, 217, 244, 0.14)` | Primary CTA tint, active tag background, subtle selection fill |
| **Status Live Dot** | `--status-live` | `#6EE7B7` | Used **sparingly** exclusively for availability badge and live service uptime indicators |

### Surface & Elevation Rules

- **Flat Elevation Only**: Surfaces distinguish themselves solely through stepping (`#11120D` → `#181A14` → `#1F221A`) and `1px solid #2A2E24` hairline borders.
- **Forbidden Visual Effects**:
  - No frosted-glass (`backdrop-filter: blur(...)`) gradient blobs.
  - No neon purple, pink, or multi-stop radial glows.
  - No heavy drop shadows or floating blurred halos.

---

## 3. Typography

### Font Families

- **Display & Body Font**: `'Poppins', system-ui, -apple-system, sans-serif`
  - Required weights: `400` (regular body), `500` (medium labels/buttons), `600` (semibold subheadings/cards), `700` (bold hero display).
- **Monospace Font**: `'JetBrains Mono', ui-monospace, SFMono-Regular, Menlo, monospace`
  - Required weights: `400` (routes, inline stack tags, metadata), `500` (metrics, status labels, structural indices).

### Type Scale & Hierarchy (Mobile-First)

| Role | Font Family | Weight | Size (`clamp` / mobile → desktop) | Line Height | Tracking |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Hero Display (`h1`)** | `Poppins` | `700` | `clamp(2rem, 5vw, 3.5rem)` | `1.08` | `-0.025em` |
| **Section Heading (`h2`)** | `Poppins` | `600` | `clamp(1.375rem, 2.5vw, 1.875rem)` | `1.2` | `-0.015em` |
| **Card / Detail Title (`h3`)** | `Poppins` | `600` | `clamp(1.125rem, 1.6vw, 1.375rem)` | `1.3` | `-0.01em` |
| **Body Prose** | `Poppins` | `400` | `1rem` (`16px`) | `1.65` | `0` |
| **Technical Meta / Stack Tag** | `JetBrains Mono` | `400` / `500` | `0.75rem` – `0.8125rem` | `1.4` | `0.02em` |
| **Route / Breadcrumb** | `JetBrains Mono` | `400` | `0.8125rem` | `1.4` | `0.01em` |

---

## 4. Layout & Responsive Grid Rules

- **Approach**: Mobile-first CSS (`min-width` media queries at `640px`, `900px`, `1024px`).
- **Max Container Width**: `1200px` centered with `1.25rem` (`20px`) horizontal gutters on mobile and `2rem` (`32px`) on desktop.
- **Semantic Structure**: Single `<header>` (navbar), `<main>` landmark, `<section>` blocks with explicit heading order (`h1` → `h2` → `h3`), and `<footer>`.
- **Hero Section**:
  - Split or layered composition on desktop where crisp semantic HTML sits in the foreground/primary reading column and the **Obsidian Service Mesh** sits cleanly as an unobtrusive architectural backdrop/viewport without obscuring text contrast.
  - **Maximum 2 CTAs in Hero**:
    1. Primary CTA (e.g., `View VelloxPrep` or `Explore Projects` — `--accent-dim` fill + `1px solid #BED9F4` border + `#BED9F4` / `#FFFBF4` ink).
    2. Secondary CTA (e.g., `Resume PDF` or `Contact` — `#181A14` surface + `1px solid #2A2E24` border).
  - Hero Positioning Line: Explicitly states **Java Backend & Full-Stack Developer** with concise backend/architecture focus.
- **Fixed Two-Project Showcase Grid**:
  - **Mobile (`< 900px`)**: Single-column vertical stack (`1fr`), `1.25rem` gap.
  - **Desktop (`>= 900px`)**: Asymmetric **60% / 40%** horizontal grid (`grid-template-columns: 3fr 2fr`, `1.5rem` gap):
    1. **Primary Card (60% width)**: **VelloxPrep** — *AI-Powered Interview Preparation Platform*
       - Live URL: `https://velloxprep-frontend.onrender.com`
       - Stack tags (`JetBrains Mono`): `Java`, `Spring Boot`, `REST APIs`, `Render`, `UptimeRobot`
       - Route link: `/projects/velloxprep`
    2. **Companion Card (40% width)**: **Personal Portfolio** — *Obsidian Service Mesh 3D Showcase*
       - Live URL: `https://koushikyenumula.vercel.app`
       - Stack tags (`JetBrains Mono`): `React`, `Vite`, `React Three Fiber`, `CSS Modules`, `Vercel`
       - Route link: `/projects/portfolio`

---

## 5. Visual & Motion Language — "Obsidian Service Mesh"

### 3D & 2D Parity

The hero visual represents a calm, architectural distributed service topology ("Obsidian Service Mesh"):
- **Geometry**: Procedural nodes (low-poly octahedral/cubic service nodes) connected by clean hairline routing edges.
- **Palette**:
  - Canvas background: `#11120D` (seamless match with `--bg-obsidian`).
  - Node bodies: `#181A14` matte obsidian faces.
  - Edges & active node accents: `#BED9F4` (ice blue) with subtle opacity gradation.
  - Optional single heartbeat pulse along an edge using `#6EE7B7` or `#BED9F4` on user pointer interaction / demand tick.
- **Lite 2D / Reduced-Motion SVG Fallback**:
  - A crisp inline `<svg>` schematic mirroring the exact same node-and-edge service mesh geometry in `#181A14`, `#2A2E24`, and `#BED9F4` strokes—zero layout shift between 3D and 2D modes.

### Motion Restraint Rules

- **No scrolljacking** (native document scroll only).
- **No looping typing animations** (all titles and role labels render immediately in static HTML).
- **No bounce, spring-overshoot, or elastic easing** (`cubic-bezier(0.2, 0, 0, 1)` or linear/subtle ease-out `150ms–220ms` transitions for hover/focus states only).
- **Demand-Driven 3D**: The WebGL scene does not spin an idle 60fps loop; it renders on mount, on subtle pointer parallax / resize, or controlled low-frequency invalidation, and halts completely when `prefers-reduced-motion: reduce` or **Lite 2D** is active.

---

## 6. Interactive States & Accessibility

- **Focus Indicators**: All interactive links, buttons, and the **Lite 2D** navbar toggle use a crisp `2px solid #BED9F4` outline with `2px` offset (`:focus-visible`).
- **Color Contrast**:
  - `#FFFBF4` on `#11120D` (~17.8:1) and on `#181A14` (~16.6:1) — exceeds WCAG AAA.
  - `#A6ABA0` on `#11120D` (~7.8:1) and on `#181A14` (~7.2:1) — exceeds WCAG AAA for body and AA/AAA for small monospace tags.
  - `#BED9F4` on `#11120D` (~13.2:1) — exceeds WCAG AAA.
- **Navbar "Lite 2D" Toggle**:
  - Exposed as an accessible `<button type="button" aria-pressed="...">` in the top navigation bar.
  - Allows recruiters on corporate laptops, battery-constrained devices, or low-GPU environments to switch instantly between the procedural WebGL hero and the static SVG schematic.

