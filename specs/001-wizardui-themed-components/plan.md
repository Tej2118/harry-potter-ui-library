# Implementation Plan: WizardUI Themed Component Library

**Branch**: `001-wizardui-themed-components` | **Date**: 2026-05-08 | **Spec**: ../spec.md
**Input**: Feature specification from `/specs/001-wizardui-themed-components/spec.md`

**Note**: This plan establishes the initial design and engineering approach for WizardUI, a TypeScript monorepo with shared tokens and framework-specific adapters.

## Summary

WizardUI will be built as a web component design system for React and Angular. It will deliver three publishable packages:

- `@wizardui/tokens` for shared CSS custom properties, house theme palettes, typography, spacing, and motion tokens
- `@wizardui/react` for React functional components using hooks and `forwardRef`
- `@wizardui/angular` for standalone Angular components using signals only
- `@wizardui/fonts` for font delivery with subsetting and `font-display: swap`

The first release will focus on the core component set required by the spec: Button, Input, Modal, Badge, Text, Icon, Card, Toast, Drawer, and DataTable. The implementation prioritizes token-driven theming, API parity across frameworks, dark mode via CSS, tree-shakeable package boundaries, and dual-framework testing.

## Technical Context

**Language/Version**: TypeScript 5.x+ with `strict` mode enabled
**Primary Dependencies**:
- React 18+ and `@types/react`
- Angular 16+ with standalone components and signals
- Jest, React Testing Library, Angular Testing Library
- Storybook and Chromatic for visual regression
- axe-core for accessibility validation
- SVGO for SVG optimization
- Build tooling: Vite/Rollup/tsup or comparable TypeScript bundler
- Shared font package for font delivery: `@wizardui/fonts`
**Storage**: N/A
**Testing**: Jest + RTL for React, Jest + ATL for Angular, shared behavioral spec adapters, Storybook snapshots, axe-core accessibility audits
**Target Platform**: Browser-based web applications using React or Angular
**Project Type**: Library / design system
**Performance Goals**: Base primitives sized at or below 8 KB gzipped; dynamic import support for complex components; no CSS-in-JS runtime overhead
**Constraints**: No runtime cross-framework dependencies; all component design values must be CSS custom properties from `@wizardui/tokens`; dark mode via CSS only; Angular uses standalone components and signals only; React uses functional components with hooks and `forwardRef`
**Scale/Scope**: Three publishable packages, ten core component families, five theme variants, and a shared token contract

## Constitution Check

*GATE: Must pass before Phase 0 research. Re-check after Phase 1 design.*

The feature aligns with the WizardUI constitution by enforcing:
- package separation and no runtime cross-framework dependencies
- token-first design values via CSS custom properties
- API parity between React props and Angular `@Input()` names
- dual-framework testing and Storybook validation
- dark mode through CSS and no JavaScript theming
- tree-shakeable package architecture

No constitution violations are identified at this stage. The research and package design will preserve these constraints.

## Project Structure

### Documentation (this feature)

```text
specs/001-wizardui-themed-components/
├── plan.md
├── research.md
├── data-model.md
├── quickstart.md
├── contracts/
│   └── component-api.md
└── tasks.md
```

### Source Code (repository root)

```text
packages/
├── tokens/
│   ├── src/
│   ├── dist/
│   ├── package.json
│   └── README.md
├── react/
│   ├── src/
│   ├── dist/
│   ├── package.json
│   └── README.md
├── angular/
│   ├── src/
│   ├── dist/
│   ├── package.json
│   └── README.md
└── fonts/ (optional companion package for subsetting and font-face delivery)
    ├── src/
    ├── dist/
    └── package.json

.storybook/

tests/
  ├── react/
  ├── angular/
  └── shared/

scripts/
  └── build/  
```

**Structure Decision**: Use a monorepo with independent package boundaries. `@wizardui/tokens` provides the shared CSS variable contract, while `@wizardui/react` and `@wizardui/angular` implement separate framework-specific adapters.

## Complexity Tracking

No constitution-level violations require justification at this stage. The architecture remains intentionally simple while satisfying the dual-framework, token-driven design system requirements.
