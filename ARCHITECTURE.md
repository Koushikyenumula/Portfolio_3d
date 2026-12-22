# ARCHITECTURE.md — Technical & System Specification

## 1. Architectural Overview

This application is a **Vite + React** single-page portfolio engineered around an **HTML-first** architecture. All domain content, recruiter-facing copy, navigation, and case-study evidence live in standard React DOM components styled with **CSS Modules**. The procedural WebGL hero (**Obsidian Service Mesh**) is strictly sandboxed inside `src/scene/`, lazy-loaded behind `React.lazy` + `Suspense`, and backed by an automatic and user-controllable SVG fallback.

### Core Tech Stack

- **Runtime / UI**: React + TypeScript (or strict ES modules; TypeScript recommended for data/route contracts)
- **Bundler**: Vite
- **Routing**: Client-side router (`react-router-dom`)
- **Styling**: CSS Modules (`*.module.css`) + global design tokens (`src/styles/tokens.css`, `src/styles/global.css`)
- **3D Engine (Isolated)**: `three`, `@react-three/fiber` (strictly restricted to `src/scene/`)

---

## 2. Folder Layout & Module Boundaries

```text
Profolio_3d/
├── DESIGN.md
├── ARCHITECTURE.md
├── index.html                   # Google Fonts (Poppins, JetBrains Mono), #11120D pre-paint bg, semantic root
├── package.json
├── vite.config.ts
├── public/                      # Static downloadable assets (e.g., resume PDF once provided)
└── src/
    ├── main.tsx                 # App mount + router provider
    ├── App.tsx                  # Route definitions + top-level Layout + Lite 2D context/state
    ├── styles/
    │   ├── tokens.css           # Exact CSS custom properties from DESIGN.md
    │   └── global.css           # Reset, typography defaults, :focus-visible, container (1200px)
    ├── data/
    │   ├── profile.ts           # Positioning ("Java Backend & Full-Stack Developer"), contact & asset links
    │   ├── projects.ts          # Fixed 2-project catalog (VelloxPrep, Personal Portfolio) + case-study specs
    │   └── capabilities.ts      # Backend / Full-Stack / QA engineering competencies
    ├── components/
    │   ├── Navbar.tsx           # Brand, route links, "Lite 2D" toggle button + Navbar.module.css
    │   ├── Footer.tsx           # Minimal footer with verified links + Footer.module.css
    │   ├── Hero.tsx             # HTML-first hero copy, <=2 CTAs, Suspense/fallback boundary + Hero.module.css
    │   ├── HeroFallbackSvg.tsx  # Deterministic SVG Obsidian Service Mesh schematic (Lite 2D / no-WebGL)
    │   ├── ProjectGrid.tsx      # 60% / 40% desktop asymmetric grid for the 2 fixed projects
    │   ├── ProjectCard.tsx      # Flat #181A14 card with 1px #2A2E24 border + monospace stack tags
    │   └── StatusBadge.tsx      # Sparingly used #6EE7B7 live dot for uptime / availability
    ├── pages/
    │   ├── HomePage.tsx         # "/" — Hero + Fixed 2-Project Grid + Core Engineering Stack + Contact
    │   ├── ProjectDetailPage.tsx# "/projects/velloxprep" & "/projects/portfolio" case-study view
    │   └── NotFoundRedirect     # Wildcard "*" fallback redirecting cleanly to "/"
    └── scene/                   # <-- ONLY directory allowed to import `three` or `@react-three/*`
        ├── ServiceMeshCanvas.tsx# R3F <Canvas dpr={[1, 1.5]} frameloop="demand" gl={{...}} />
        ├── ServiceMeshRig.tsx   # Procedural geometry (nodes, hairline edges), pointer parallax + invalidate()
        └── meshPalette.ts       # Typed hex constants synced with DESIGN.md (#11120D, #181A14, #BED9F4)
```

### Strict Isolation Rule (`src/scene/`)

- **Hard Boundary**: `src/scene/` is the **only** directory permitted to `import` from `three`, `@react-three/fiber`, or any `@react-three/*` package.
- **No 3D Leakage**: `src/components/`, `src/pages/`, and `src/data/` must never import Three.js types, vectors, or R3F hooks.
- **Lazy Boundary**: `Hero.tsx` imports `ServiceMeshCanvas` exclusively via:
  ```tsx
  const ServiceMeshCanvas = React.lazy(() => import('../scene/ServiceMeshCanvas'));
  ```
  wrapped in `<React.Suspense fallback={<HeroFallbackSvg />}>` and an error boundary so WebGL initialization failures gracefully degrade to `<HeroFallbackSvg />`.
- **Enforceability**: During Phase 1 setup, add an ESLint `no-restricted-imports` rule blocking `three` and `@react-three/*` outside `src/scene/**`.

---

## 3. Routing Architecture

| Route Path | Component | Purpose |
| :--- | :--- | :--- |
| `/` | `HomePage` | Primary recruiter landing page: Hero + Obsidian Service Mesh, Fixed 2-Project Grid (60/40), Backend/Full-Stack Architecture & Skills, Contact/Resume links |
| `/projects/velloxprep` | `ProjectDetailPage` (`slug="velloxprep"`) | Deep-dive case study for **VelloxPrep**: architecture, Java/Spring Boot REST APIs, Render deployment, UptimeRobot keep-alive strategy, live link (`https://velloxprep-frontend.onrender.com`) |
| `/projects/portfolio` | `ProjectDetailPage` (`slug="portfolio"`) | Deep-dive case study for **Personal Portfolio**: HTML-first design system, procedural Obsidian Service Mesh, demand-frameloop budget, Lite 2D fallback, live link (`https://koushikyenumula.vercel.app`) |
| `*` | `<Navigate to="/" replace />` | Wildcard fallback routing any unknown path cleanly back to `/` |

*Note*: Deployment configuration (`vercel.json` SPA rewrite) will route all client-side paths to `index.html` so direct navigation to `/projects/velloxprep` or `/projects/portfolio` works without 404s.

---

## 4. Performance & Accessibility Budgets

### WebGL & Geometry Budgets

1. **Procedural Geometry Only**: Zero `.glb`, `.gltf`, `.hdr`, or external texture downloads. All service nodes and mesh edges are constructed procedurally from lightweight Three.js primitives (`BoxGeometry` / `OctahedronGeometry` / `EdgesGeometry` / `BufferGeometry` line segments).
2. **DPR Cap**: `<Canvas dpr={[1, 1.5]} ... />` to prevent unnecessary 3x–4x pixel fill-rate overhead on high-DPI displays.
3. **Demand Frameloop**: `<Canvas frameloop="demand" ... />` paired with explicit `invalidate()` calls only when:
   - The scene mounts or resizes,
   - Pointer position moves inside the hero region (throttled/damped target updates that call `invalidate()` while settling and stop once settled).
   - No continuous `requestAnimationFrame` spin loop when idle.
4. **Bundle Splitting**: `three` and `@react-three/fiber` are isolated into an async chunk via `React.lazy`, keeping the initial HTML, CSS, and React DOM paint fast even before 3D chunks download.
5. **Clear Color Parity**: WebGL renderer clear color is explicitly `#11120D` (`alpha: false`, `antialias: true`) so canvas edges blend seamlessly into `--bg-obsidian` with zero flash.

### Rendering Mode Decision Matrix (3D vs. Lite 2D SVG)

The hero selects between `<ServiceMeshCanvas />` and `<HeroFallbackSvg />` using the following deterministic priority:

1. **User Manual Override ("Lite 2D" Navbar Toggle)**:
   - Persisted in `localStorage` (e.g., `portfolio_lite_2d`).
   - When enabled, WebGL is never mounted or unmounts immediately, and `<HeroFallbackSvg />` renders.
2. **System Reduced Motion (`prefers-reduced-motion: reduce`)**:
   - Observed via `window.matchMedia('(prefers-reduced-motion: reduce)')`.
   - Automatically defaults to `<HeroFallbackSvg />` (static SVG) without mounting WebGL.
3. **WebGL Capability Probe**:
   - Safe synchronous check for `WebGLRenderingContext` / `canvas.getContext('webgl2') || canvas.getContext('webgl')` inside `useEffect` / client state.
   - If unavailable or context creation fails (e.g., headless browser, disabled hardware acceleration), automatically renders `<HeroFallbackSvg />`.
4. **Runtime Error Boundary**:
   - Wraps `<Suspense>` around `ServiceMeshCanvas` so any runtime WebGL context loss falls back cleanly to `<HeroFallbackSvg />` without breaking the page.

### Motion & Interaction Constraints

- **No scrolljacking** (standard browser scrolling only).
- **No looping typing animations** (static, immediately readable headings and role tags).
- **No bounce effects** (strictly linear or short `ease-out` micro-transitions for interactive controls).
- **Semantic HTML & Keyboard Navigation**:
  - Skip-to-content link (`#main-content`) visible on keyboard focus.
  - Logical tab order across Navbar → Lite 2D Toggle → Hero CTAs → Project Cards → Footer.
  - WebGL `<Canvas>` marked `aria-hidden="true"` and non-focusable so screen readers and keyboard users traverse only meaningful HTML controls.

---

## 5. Data Layer Contract (`src/data/projects.ts`)

The data module enforces the **fixed two-project constraint** via a readonly tuple/array of exactly two entries:

1. **`velloxprep`** (Display slot: `primary`, desktop width: `60%`)
   - **Title**: `VelloxPrep`
   - **Subtitle**: `AI-Powered Interview Preparation Platform`
   - **Live URL**: `https://velloxprep-frontend.onrender.com`
   - **Stack**: `['Java', 'Spring Boot', 'REST APIs', 'Render', 'UptimeRobot']`
   - **Route**: `/projects/velloxprep`
2. **`portfolio`** (Display slot: `companion`, desktop width: `40%`)
   - **Title**: `Personal Portfolio`
   - **Subtitle**: `Obsidian Service Mesh 3D Showcase`
   - **Live URL**: `https://koushikyenumula.vercel.app`
   - **Stack**: `['React', 'Vite', 'React Three Fiber', 'CSS Modules', 'Vercel']`
   - **Route**: `/projects/portfolio`

---

## 6. Workspace Audit & Missing Assets (Pre-Phase 1)

Inspection of `c:\OneDrive\Desktop\Profolio_3d` shows an empty directory (no existing source files, `.git` history, resume PDF, images, or contact metadata).

Before or during Phase 1 implementation, confirm or provide the following items so `src/data/profile.ts` and `public/` contain verified links rather than placeholders:
- **Resume PDF**: File to place in `public/` (e.g., `public/Koushik_Yenumula_Resume.pdf`)
- **Contact & Social URLs**: Verified email address, GitHub profile URL, LinkedIn profile URL
- **Project Repo URLs (optional)**: Source repository URLs for VelloxPrep and Personal Portfolio if you want "Source Code" links alongside the live URLs
