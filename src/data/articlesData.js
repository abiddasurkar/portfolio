export const articles = [
  {
    slug: '8-agent-pega-to-camunda-langgraph',
    title: 'Designing an 8-Agent Pega-to-Camunda BPMN Pipeline with LangGraph & Azure OpenAI',
    summary:
      'How we engineered an 8-agent orchestration workflow using Python, FastAPI, LangGraph, WebSockets, and Kafka to automate Pega-to-Camunda BPMN XML translation at 89%+ mapping accuracy.',
    publishedAt: '2026-10-18',
    readTime: '6 min read',
    category: 'Multi-Agent Systems',
    tags: ['LangGraph', 'Python', 'FastAPI', 'Azure OpenAI', 'Kafka', 'WebSockets', 'BPMN'],
    relatedProjectSlug: 'job-hunter-ai',
    sections: [
      {
        heading: 'Why Single-Prompt BPMN Translation Breaks Down in Enterprise Migrations',
        paragraphs: [
          'Enterprise financial workflows modeled in Pega encode complex routing rules, subprocess boundaries, SLA timers, exception paths, and service connectors. Passing a full Pega workflow export into a single large language model prompt consistently produces truncated XML, invalid Camunda gateway references, or hallucinated task bindings.',
          'At Synechron, we replaced the monolithic prompt with a structured 8-agent LangGraph pipeline backed by Python, FastAPI, Azure OpenAI, Kafka, and WebSockets. Splitting responsibilities into deterministic parsing, focused specialized agents, and automated structural validation raised end-to-end mapping accuracy above 89%.',
        ],
      },
      {
        heading: 'Decomposing the Pipeline Into 8 Specialized Agents',
        paragraphs: [
          'Each stage in the LangGraph state graph operates on typed intermediate artifacts rather than raw unstructured text, keeping context windows lean and auditable:',
        ],
        bullets: [
          'Ingestion & Structural Parser: Extracts Pega stages, steps, decision tables, and connector metadata into normalized JSON.',
          'Flow & Gateway Architect: Maps sequential steps, parallel splits, and conditional branches into BPMN start/end events and exclusive/parallel gateways.',
          'Service Task & Connector Binder: Translates Pega integrations and data transforms into typed Camunda service tasks and execution listeners.',
          'Subprocess & Call-Activity Resolver: Preserves reusable sub-flows and hierarchy links across multi-file workflows.',
          'Expression & Condition Translator: Converts routing expressions and property comparisons cleanly without losing guard conditions.',
          'BPMN XML Serializer: Emits schema-valid Camunda XML with layout coordinates so diagrams render cleanly in Modeler.',
          'Schema & Semantic Validator: Verifies orphan sequence flows, missing gateway defaults, and XML schema conformance.',
          'Refinement Agent: Consumes structured validation feedback loops to repair flagged nodes automatically before human sign-off.',
        ],
      },
      {
        heading: 'Real-Time Streaming & Event-Driven Validation',
        paragraphs: [
          'Multi-agent pipelines can take dozens of seconds per workflow. Instead of blocking an HTTP request, FastAPI schedules the orchestration asynchronously via Kafka topics and streams node-by-node progress updates back to the React/Next.js frontend over WebSockets.',
          'Because every validation error is emitted as a structured diagnostic object, domain engineers can inspect exact source-to-target traceability for every mapped BPMN element rather than reviewing an opaque block of generated XML.',
        ],
      },
      {
        heading: 'Key Takeaways for Production Multi-Agent Pipelines',
        bullets: [
          'Keep individual agents narrow: one agent extracting connectors performs far more reliably than one generating full XML.',
          'Pair LLM generation with deterministic schema checks in a bounded feedback loop.',
          'Treat event streaming (Kafka + WebSockets) as a core UX requirement for long-running agent graphs.',
        ],
      },
    ],
  },
  {
    slug: 'enterprise-agentic-studio-aks',
    title: 'Building an Enterprise Agentic Studio & LLM Guardrails on Azure Kubernetes Service (AKS)',
    summary:
      'Architectural patterns for designing an AI governance platform and Agentic Studio in banking environments with Next.js, FastAPI, Azure PTU orchestration, and AKS security.',
    publishedAt: '2026-11-08',
    readTime: '6 min read',
    category: 'AI Governance & Cloud',
    tags: ['Next.js', 'FastAPI', 'LangGraph', 'Azure OpenAI', 'Azure PTU', 'AKS', 'Docker', 'OAuth 2.0'],
    relatedProjectSlug: 'banking-dashboard',
    sections: [
      {
        heading: 'The Governance Gap Between PoC Agents and Production Banking AI',
        paragraphs: [
          'Prototype AI agents are fast to wire up locally, yet regulated financial institutions such as Mashreq Bank (UAE) require strict controls before any LLM workflow reaches enterprise teams: environment isolation, predictable Provisioned Throughput Unit (Azure PTU) allocation, identity-aware API authorization, and deterministic guardrail test suites.',
          'To bridge that gap, we built an enterprise Agentic Studio combining a React/Next.js control plane with Python (FastAPI) and LangGraph execution services deployed as Docker containers on Azure Kubernetes Service (AKS).',
        ],
      },
      {
        heading: 'Unified Visual Orchestration + Programmatic Guardrails',
        paragraphs: [
          'Rather than scattering ad-hoc scripts across teams, the Agentic Studio centralizes workflow design, HTTP tool integrations, document retrieval (RAG with pgvector), and file operations behind policy-enforced execution boundaries:',
        ],
        bullets: [
          'Identity & Access Control: End-to-end enterprise security combining OAuth 2.0, SSO, short-lived JWTs, and scoped Personal Access Tokens (PAT).',
          'LLM & Embedding Throughput Routing: Centralized model registry managing Azure OpenAI PTU pools and fallback tiers across dev, UAT, and production.',
          'Structured Guardrail Validation: Automated test suites exercising orchestration branches, prompt-injection boundaries, and schema enforcement prior to promotion.',
          'AKS Container Hardening: Multi-stage Docker builds, Kubernetes health probes, config isolation, and reproducible GitHub Actions CI/CD rollouts.',
        ],
      },
      {
        heading: 'Frontend Design Principles for AI Control Planes',
        paragraphs: [
          'When operators debug an AI workflow, UI responsiveness directly shapes trust. Using TypeScript, React, and Next.js gave us predictable state transitions for live run logs, structured diffs, and approval queues—keeping human-in-the-loop review fast without hiding underlying model telemetry.',
        ],
      },
    ],
  },
  {
    slug: 'figma-to-react-multi-agent-llm',
    title: 'Converting Figma Designs into Production React Code with a 6-Agent LLM Pipeline',
    summary:
      'Lessons from building a 6-agent LangGraph + Claude/GPT workflow that converts Figma design trees into multi-library React components (MUI, Tailwind CSS, shadcn/ui, Ant Design, Chakra UI).',
    publishedAt: '2026-09-14',
    readTime: '5 min read',
    category: 'AI + Frontend Engineering',
    tags: ['LangGraph', 'Claude', 'React', 'Tailwind CSS', 'MUI', 'shadcn/ui', 'Figma'],
    relatedProjectSlug: 'portfolio',
    sections: [
      {
        heading: 'Why Screenshot-to-Code Falls Short in Enterprise Codebases',
        paragraphs: [
          'Sending a flat PNG screenshot of a Figma screen to a vision LLM often creates absolute-positioned divs, inconsistent spacing tokens, and raw HTML elements that ignore an organization’s existing UI library.',
          'Instead of screenshot heuristics alone, our 6-agent solution built on LangGraph, Claude, and GPT models inspects structured Figma design nodes alongside target UI library conventions (MUI, Tailwind CSS, Ant Design, Chakra UI, or shadcn/ui).',
        ],
      },
      {
        heading: 'Six Specialized Stages from Design Tokens to Maintainable JSX',
        bullets: [
          'Figma Hierarchy Decomposer: Splits noisy nested frames into semantic sections (header, toolbar, data card, form group).',
          'Design Token Extractor: Normalizes palette values, typography scales, radii, and flex/grid spacing into clean variables.',
          'Component Mapper: Matches extracted UI patterns to idiomatic primitives in the selected library (e.g., shadcn Card/Button vs MUI Box/Grid).',
          'Responsive Layout Assembler: Converts fixed Figma frame coordinates into responsive CSS Grid and Flexbox layouts.',
          'Accessibility & Props Auditor: Adds semantic landmarks, aria-labels, keyboard handlers, and typed component props.',
          'Code Verification Agent: Validates syntax, unused imports, and design-system adherence before presenting output.',
        ],
      },
      {
        heading: 'Impact on Engineering Velocity',
        paragraphs: [
          'Separating token extraction from library-specific code generation meant engineering teams could switch target component libraries cleanly while preserving consistent layout structure and accessibility standards.',
        ],
      },
    ],
  },
  {
    slug: 'legacy-jquery-to-react-kendo-migration',
    title: 'Modernizing 16+ Legacy jQuery Enterprise Pages into Unified React & Kendo Grid',
    summary:
      'How we consolidated fragmented jQuery reinsurance screens into a cohesive, accessible React architecture using Kendo React Grid, code splitting, and secure .NET API integration.',
    publishedAt: '2025-11-28',
    readTime: '5 min read',
    category: 'Frontend Architecture',
    tags: ['React', 'TypeScript', 'Kendo UI', 'Kendo Grid', 'Performance', 'Migration'],
    relatedProjectSlug: 'banking-dashboard',
    sections: [
      {
        heading: 'The Hidden Cost of Fragmented Legacy UIs',
        paragraphs: [
          'During our modernization engagement for Everest (via Synechron), underwriters and analysts navigated 16+ fragmented legacy jQuery screens with duplicated table sorting logic, inconsistent validation, and full-page reloads on every transition.',
          'Rather than lifting and shifting page-by-page jQuery patterns into React, we redesigned the experience into a single unified React architecture built on reusable Kendo React components and Kendo Grid.',
        ],
      },
      {
        heading: 'Architecture Choices That Drove Maintainability & Speed',
        bullets: [
          'Unified Grid & Filter Abstraction: Standardized sorting, paging, column customization, and export patterns across all 16+ screens through shared Kendo Grid wrappers.',
          'Route-Level Code Splitting: Cut initial JavaScript payload sizes so analysts loading high-density data views experience faster first renders.',
          'Clean .NET REST Service Integration: Isolated API serialization, error handling, and auth headers behind typed service modules to simplify QA and UAT cycles.',
          'Incremental Strangler Rollout: Verified functional parity alongside backend teams so mission-critical reinsurance workflows transitioned cleanly without downtime.',
        ],
      },
    ],
  },
  {
    slug: 'nextjs-16-static-export-windows-rsc-fix',
    title: 'Fixing Next.js 16 Static Export RSC Prefetch 404s on Windows & GitHub Pages',
    summary:
      'Debugging why Next.js 16.5.0 static exports emit nested __next.<route>/__PAGE__.txt directories on Windows while the client router requests flat .txt filenames—and the clean cross-platform fix.',
    publishedAt: '2026-12-03',
    readTime: '4 min read',
    category: 'Next.js & Web Performance',
    tags: ['Next.js 16', 'Static Export', 'GitHub Pages', 'Playwright', 'SEO', 'llms.txt'],
    relatedProjectSlug: 'portfolio',
    sections: [
      {
        heading: 'The Bug: 54 Unexpected 404 Prefetch Errors in Static Export',
        paragraphs: [
          'When migrating this portfolio from Create React App to Next.js 16.5.0 (`output: "export"`, `trailingSlash: true`) and running a full Playwright Chromium E2E test suite against the static `out/` bundle, every route loaded on hard refresh—yet hovering or navigating via `<Link>` logged 404 console errors for files like `/about/__next.about.__PAGE__.txt?_rsc=...`.',
          'Inspecting the emitted `out/` directory on Windows revealed `out/about/__next.about/__PAGE__.txt` (nested directory!) instead of `out/about/__next.about.__PAGE__.txt` (flat filename).',
        ],
      },
      {
        heading: 'Root Cause Inside Next.js Export Path Normalization',
        paragraphs: [
          'In `next/dist/export/index.js`, `collectSegmentPaths` calls Node `path.relative(...)`. On Linux, `path.relative` emits forward slashes (`/`) which `convertSegmentPathToStaticExportFilename` converts cleanly into dots (`.`). On Windows, `path.relative` emits backslashes (`\\`), bypassing the `/` replacement and creating unwanted nested directories.',
        ],
      },
      {
        heading: 'Cross-Platform Fix & GitHub Pages Checklist',
        bullets: [
          'Post-Build Normalizer (`normalize-rsc-segments.mjs`): Recursively flattens any `__next.<dir>/*.txt` directories inside `out/` into `__next.<dir>.<child>.txt`, while safely acting as a no-op on Linux CI runners.',
          'Include `public/.nojekyll` and deploy with `gh-pages -d out -t` (`--dotfiles`) so GitHub Pages serves `/_next/static/*` instead of filtering underscore folders via Jekyll.',
          'Configure `basePath` + `assetPrefix` (`GITHUB_PAGES=true`) and always test both `/` and `/<repo>/` in headless Chrome before publishing.',
        ],
      },
    ],
  },
];
