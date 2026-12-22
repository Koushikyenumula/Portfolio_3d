export const PROJECTS = [
  {
    id: 'velloxprep',
    slug: 'velloxprep',
    slot: 'primary',
    desktopShare: '60%',
    emblem: 'vellox-loop',
    title: 'VelloxPrep',
    subtitle: 'AI-Powered Interview Preparation Platform',
    route: '/projects/velloxprep',
    liveUrl: 'https://velloxprep-frontend.onrender.com',
    previewImage: '/images/velloxprep.png',
    repoUrl: 'https://github.com/Koushikyenumula/VelloxPrep',
    heroLayerIds: ['client', 'gateway', 'service', 'infra'],
    statusLabel: 'Live on Render',
    summary:
      'Full-stack AI interview preparation platform backed by a Java and Spring Boot REST architecture, structured session handling, and monitored cloud deployment.',
    problem:
      'Technical interview candidates often practice in fragmented tools without consistent question progression, structured API-backed feedback loops, or reliable always-on access.',
    architecture:
      'Separates the browser client from a stateless Spring Boot REST API layer that orchestrates prompt workflows, validation, and relational persistence, paired with automated UptimeRobot health checks on Render.',
    stack: ['Java', 'Spring Boot', 'REST APIs', 'Render', 'UptimeRobot'],
    highlights: [
      'RESTful backend services engineered in Java with Spring Boot.',
      'Clear separation between client interface, API routing, core service logic, and deployment infrastructure.',
      'Configured UptimeRobot monitoring against live Render service endpoints to maintain availability.',
    ],
    learnings: [
      'Designing clean request/response DTO contracts reduces coupling between frontend views and backend business logic.',
      'External health-check monitoring helps mitigate cold-start behavior on hosted Render services.',
    ],
    improvements: [
      'Expand automated cold-start and health monitoring telemetry around Render service wake-ups alongside UptimeRobot checks.',
      'Add structured Spring Boot request/error logging and integration test suites covering critical interview session endpoints.',
    ],
    systemTabs: [
      {
        id: 'request-flow',
        label: 'Request Flow',
        summary:
          'Client requests move through stateless Spring Boot REST controllers into validated service classes and persistence.',
        steps: [
          'React UI',
          'REST Controller & DTO Validation',
          'Spring Boot Service Layer',
          'Relational Persistence',
        ],
      },
      {
        id: 'uptime',
        label: 'Uptime & Hosting',
        summary:
          'Frontend and backend services are deployed on Render with UptimeRobot health checks keeping endpoints responsive.',
        steps: [
          'UptimeRobot HTTP Monitor',
          'Render Web Service',
          'Health Endpoint Check',
          'Consistent Availability',
        ],
      },
      {
        id: 'qa',
        label: 'QA & Contracts',
        summary:
          'Predictable JSON response structures and input validation keep UI rendering decoupled from backend changes.',
        steps: [
          'Request DTO Contract',
          'HTTP Status Handling',
          'UI Feedback & Error States',
          'Regression Verification',
        ],
      },
    ],
  },
  {
    id: 'portfolio',
    slug: 'portfolio',
    slot: 'companion',
    desktopShare: '40%',
    emblem: 'portfolio-slab',
    title: 'Personal Portfolio',
    subtitle: 'Obsidian Service Mesh 3D Showcase',
    route: '/projects/portfolio',
    liveUrl: 'https://koushikyenumula.vercel.app',
    previewImage: '/images/portfolio.png?v=2',
    repoUrl: 'https://github.com/Koushikyenumula/Portfolio',
    heroLayerIds: ['client'],
    statusLabel: 'Live on Vercel',
    summary:
      'My developer portfolio built with React, Vite, and an interactive 3D stack diagram that switches to a lightweight 2D view when needed.',
    problem:
      'Many 3D portfolios hide key project details behind slow model downloads or heavy graphics that lag on everyday laptops.',
    architecture:
      'Keeps Three.js and React Three Fiber isolated in a lazy-loaded 3D module using lightweight procedural shapes, while falling back automatically to an interactive SVG diagram on reduced-motion or Lite 2D mode.',
    stack: ['React', 'Vite', 'React Three Fiber', 'CSS Modules', 'Vercel'],
    highlights: [
      'Lightweight procedural 3D shapes with zero external model downloads.',
      'Clean separation between readable HTML sections and the lazy-loaded 3D canvas.',
      'Full parity between the 3D stack view and the Lite 2D SVG diagram.',
    ],
    learnings: [
      'Keeping Three.js behind a strict module boundary prevents 3D dependencies from leaking into page bundles.',
      'Demand-driven rendering with explicit invalidation balances visual depth against corporate laptop battery and GPU limits.',
    ],
    improvements: [
      'Extend build-time bundle telemetry to track initial HTML/CSS versus lazy-loaded 3D vendor chunk budgets across releases.',
      'Enrich case-study architecture stages with crisp static schematic diagrams and verified media previews once assets are ready.',
    ],
    systemTabs: [
      {
        id: 'boundary',
        label: 'Module Isolation',
        summary:
          'Three.js and React Three Fiber live strictly inside src/scene/, keeping the initial page bundle lightweight.',
        steps: [
          'Semantic HTML Components',
          'React.lazy + Suspense',
          'src/scene/ (Three.js + R3F)',
          'SVG Lite 2D Fallback',
        ],
      },
      {
        id: 'frameloop',
        label: 'Demand Rendering',
        summary:
          'The 3D canvas uses frameloop="demand" with IntersectionObserver pausing when scrolled off-screen.',
        steps: [
          'frameloop="demand"',
          'IntersectionObserver Gate',
          'Zustand Store Subscribe',
          'Targeted invalidate()',
        ],
      },
      {
        id: 'a11y',
        label: 'Accessibility',
        summary:
          'Keyboard-first controls, WCAG-checked contrast, and automatic SVG fallback on reduced motion.',
        steps: [
          'Keyboard Layer Rail',
          'prefers-reduced-motion',
          'WebGL Capability Probe',
          'Lite 2D LocalStorage Toggle',
        ],
      },
    ],
  },
];

export const PROJECT_BY_SLUG = Object.fromEntries(
  PROJECTS.map((project) => [project.slug, project]),
);
