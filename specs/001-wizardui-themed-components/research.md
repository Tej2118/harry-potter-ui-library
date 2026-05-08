# Research: WizardUI Themed Component Library

## Decision

WizardUI will be implemented as a TypeScript-first monorepo with three publishable packages:
- `@wizardui/tokens` for design tokens and CSS custom properties
- `@wizardui/react` for React primitives and complex components using hooks and forwardRef
- `@wizardui/angular` for Angular standalone components using signals only

The shared token package will provide all color, spacing, typography, and motion values as CSS custom properties. All theme variants and dark mode support are delivered through CSS, and no runtime theming or CSS-in-JS is used.

## Rationale

- **Framework separation**: Enforces the mandate that no package may depend on another framework's package at runtime.
- **API parity**: React props and Angular `@Input()` names will be identical, so component contracts are coherent across both frameworks.
- **Performance**: A token-first CSS approach preserves tree-shaking and keeps base primitives under the 8 KB gzipped goal.
- **Theming**: CSS custom properties and `prefers-color-scheme` provide native dark mode support without JavaScript theming.
- **Asset delivery**: SVG assets are optimized with SVGO and exported as typed framework components rather than loose files.
- **Testing**: Shared behavioral specs plus dual-framework test adapters guarantee parity, accessibility, and visual consistency.

## Alternatives Considered

- **CSS-in-JS runtime**: Rejected because it conflicts with the requirement for pure CSS styles and increases bundle size.
- **Single combined package**: Rejected because the constitution demands independent publishable packages and no runtime cross-framework dependencies.
- **JavaScript-based theme switching**: Rejected because dark mode must be implemented via CSS custom properties only.
- **Unoptimized SVG delivery**: Rejected because the requirement explicitly mandates SVGO processing and typed component exports.
- **Framework-specific API differences**: Rejected because API symmetry is a hard requirement enforced by CI.

## Key Research Findings

- CSS custom properties are the correct mechanism for theme variants and dark mode when building a shared design system for React and Angular.
- Angular standalone components and signals align with the requirement to avoid NgModules and enable modern framework architecture.
- React `forwardRef` + hooks are the appropriate pattern for reusable components that remain tree-shakeable and accessible.
- Shared behavioral tests and a contract-driven component API definition are needed to enforce parity and reduce drift.

## Decision Summary

The chosen architecture meets the WizardUI constitution and the user goal of a drop-in magical UI library. It preserves styling consistency through tokens, enforces framework separation, and supports the full component set required for a wizarding world interface.