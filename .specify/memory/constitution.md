<!--
SYNC IMPACT REPORT
==================

Version Change: N/A → 1.0.0 (Initial Constitution)
  Rationale: First formal constitution for WizardUI dual-framework component library

Added Principles:
  - I. TypeScript Strict Mode (MANDATORY)
  - II. Package Architecture & Framework Separation
  - III. Design System & Theming (CSS Custom Properties First)
  - IV. Component API Parity (Framework Symmetry)
  - V. SVG Assets & Icon Delivery
  - VI. Performance Standards (Tree-Shakeable & Minimal Bundles)
  - VII. Testing & Quality Assurance (Dual-Framework Parity Tests)
  - VIII. Storybook & Documentation Standards

Added Sections:
  - Build & Deployment (CI/CD gates and standards)
  - Governance (Amendment process and enforcement)

Templates Requiring Updates:
  ✅ .specify/templates/spec-template.md - Compatible; add framework selection (React/Angular/Both)
  ✅ .specify/templates/plan-template.md - Compatible; Constitution Check already present
  ✅ .specify/templates/tasks-template.md - Compatible; organize by component (Button, Input, etc.)
  ⚠ README.md - Pending: Add constitution summary and link

Deferred Items: None

Key Enforcement Points in CI:
  - TypeScript strict mode compilation
  - API parity validation (React props ↔ Angular @Inputs)
  - Dual-framework test execution (Jest + RTL for React, Jest + ATL for Angular)
  - Bundle size limits (8 KB for primitives)
  - WCAG 2.1 AA accessibility
  - 90% code coverage minimum
  - Visual regression (Storybook + Chromatic)
-->

# WizardUI Constitution

## Core Principles

### I. TypeScript Strict Mode (MANDATORY)
All code MUST compile with TypeScript strict mode enabled. No `any` types permitted
except in unavoidable third-party integrations (with `@ts-ignore` comments
justified). Type safety is non-negotiable; every prop, return value, and function
parameter must have explicit types. All framework-specific code enforces strict
mode at the package level.

### II. Package Architecture & Framework Separation
The library consists of three publishable packages with no runtime cross-framework
dependencies:

- **@wizardui/tokens**: Design tokens as CSS custom properties; zero framework
  dependencies; available to both React and Angular consumers
- **@wizardui/react**: React components using functional components, hooks, and
  forwardRef patterns; may depend only on @wizardui/tokens
- **@wizardui/angular**: Angular components using standalone components and
  signals only; no NgModules; may depend only on @wizardui/tokens

Each package ships independently and must be tree-shakeable. Importing one
component must not pull in unrelated components or framework code from the other
framework's package.

### III. Design System & Theming (CSS Custom Properties First)
All design values—colors, spacing, typography, motion—MUST be defined exclusively
in @wizardui/tokens as CSS custom properties. No hardcoded style values in
component code. Component code reads from token variables via `var(--wizard-*)`.

Every component supports five theme variants: **gryffindor**, **slytherin**,
**ravenclaw**, **hufflepuff**, and **hogwarts** (neutral default). Theme variant
selection applies appropriate CSS custom property overrides.

Dark mode is mandatory from day one using CSS custom properties and media queries
(`prefers-color-scheme: dark`). No JavaScript-based theming; all mode switching
happens via CSS.

Typography: Display headings use a Hogwarts-era serif (Cinzel or equivalent);
body text uses parchment-style readable serif. All fonts delivered via
@wizardui/fonts with subsetting and `font-display: swap`.

### IV. Component API Parity (Framework Symmetry)
Every prop name in @wizardui/react MUST have an exact matching Angular `@Input()`
name with identical accepted values and types. If a React component exposes
`variant`, `size`, and `disabled`, the Angular component MUST expose
`@Input() variant`, `@Input() size`, and `@Input() disabled` with equivalent
types. API symmetry is enforced in CI.

### V. SVG Assets & Icon Delivery
All SVG files MUST be processed through SVGO before export. SVGs are delivered
as typed React components (`React.FC`) in @wizardui/react and typed Angular
components in @wizardui/angular. No loose SVG files exposed to consumer bundles;
all assets are compiled.

### VI. Performance Standards (Tree-Shakeable & Minimal Bundles)
Individual components MUST be tree-shakeable in both frameworks. Base primitives
(Button, Input, Badge, Text) MUST NOT exceed 8 KB gzipped including styles.
Complex components (Modal, Drawer, DataTable, Combobox) support dynamic imports
in both frameworks.

No CSS-in-JS runtime permitted. All styles are pure CSS using shared token
variables. Build output must be statically analyzable by bundlers.

### VII. Testing & Quality Assurance (Dual-Framework Parity Tests)
Every component MUST pass tests in both frameworks:
- **React**: Jest + React Testing Library
- **Angular**: Jest + Angular Testing Library

Behavioral test specs are written once and run against both framework adapters to
guarantee parity. Visual regression is enforced via Storybook + Chromatic;
component stories must render identically across frameworks.

Accessibility tests via axe-core are mandatory; all components MUST pass
WCAG 2.1 AA. Minimum 90% code coverage enforced in CI for both packages.

**A component does not ship until it passes tests in both frameworks.**

### VIII. Storybook & Documentation Standards
No component ships without a Storybook story covering:
- All five house variants (gryffindor, slytherin, ravenclaw, hufflepuff, hogwarts)
- All interactive states (hover, focus, active, disabled)
- Dark mode rendering

Motion and animations must reference magical metaphors (spell arcs, parchment
unfurl, potion transitions) and use token values from @wizardui/tokens. No
arbitrary animation values in component code.

## Build & Deployment

Packages are published independently to npm. CI enforces:
- TypeScript strict mode compilation
- API parity validation between frameworks
- Unit + integration tests in both frameworks
- Visual regression via Chromatic
- Bundle size analysis (8 KB limit for primitives)
- WCAG 2.1 AA accessibility compliance
- 90% code coverage minimum

## Governance

This constitution supersedes all other development practices for WizardUI. All
PRs and code must verify compliance before merge. Violations of the Core
Principles must be justified and documented. The constitution is reviewed and
amended at the start of each major version cycle.

Amendment process: Changes require clear rationale, migration plan (if
backward-incompatible), and version bump. MAJOR version for principle removals or
redefinitions; MINOR for new principles or expanded guidance; PATCH for
clarifications.

**Version**: 1.0.0 | **Ratified**: 2026-05-07 | **Last Amended**: 2026-05-07
