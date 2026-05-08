---
description: "Task list for WizardUI Themed Component Library implementation"
---

# Tasks: WizardUI Themed Component Library

**Input**: Design documents from `/specs/001-wizardui-themed-components/`
**Prerequisites**: plan.md, spec.md, research.md, data-model.md, contracts/

## Format: `[ID] [P?] [Story] Description`

- **[P]**: Can run in parallel (different files, no dependencies)
- **[Story]**: Which user story this task belongs to (e.g., US1, US2, US3)
- Include exact file paths in descriptions

## Phase 1: Setup (Shared Infrastructure)

- [X] T001 Create monorepo package scaffold in `packages/tokens`, `packages/react`, `packages/angular`, and `packages/fonts`
- [X] T002 Initialize root `tsconfig.json` and package-level TypeScript configs with `strict` mode enabled
- [X] T003 [P] Configure shared ESLint and Prettier settings in `.eslintrc.cjs` and `prettier.config.js`
- [X] T004 [P] Configure workspace package scripts and build commands in `package.json`
- [X] T005 [P] Setup Storybook configuration for React and Angular in `.storybook/`
- [X] T006 [P] Setup Jest configurations for React and Angular tests in `jest.config.js`, `packages/react/jest.config.ts`, and `packages/angular/jest.config.ts`
- [X] T007 [P] Create CI configuration placeholders for build, test, Storybook, Chromatic, accessibility, and bundle-size checks in `.github/workflows/`

---

## Phase 2: Foundational (Blocking Prerequisites)

- [X] T008 Define shared CSS custom property token contract in `packages/tokens/src/tokens.css` and `packages/tokens/src/index.ts`
- [X] T009 [P] Implement house theme palettes and dark mode overrides in `packages/tokens/src/themes.css`
- [X] T010 [P] Add font-face delivery with subsetting and `font-display: swap` in `packages/fonts/src/fonts.css` and expose from `@wizardui/fonts` as a required shared package
- [X] T011 [P] Implement SVG optimization pipeline and typed SVG export configuration in `packages/react/src/icons/`, `packages/angular/src/icons/`, and `svgo.config.js`
- [X] T012 Create shared component API contract documentation in `specs/001-wizardui-themed-components/contracts/component-api.md`
- [X] T013 Implement React package skeleton with package entry points in `packages/react/src/index.ts` and `packages/react/package.json`
- [X] T014 Implement Angular package skeleton using standalone components and signals in `packages/angular/src/index.ts` and `packages/angular/package.json`
- [X] T015 [P] Create shared theme variant types in `packages/react/src/types/theme.ts` and `packages/angular/src/types/theme.ts`
- [X] T016 Add `@wizardui/tokens` CSS import support in React and Angular package entry points
- [X] T017 Setup axe-core accessibility test integration for React and Angular in `tests/shared/axe-setup.ts`

---

## Phase 3: User Story 1 - Themed Component Composition (Priority: P1) 🎯 MVP

**Goal**: Deliver a core WizardUI component set that can be composed using theme props only, without custom CSS.

**Independent Test**: Build a sample page in `specs/001-wizardui-themed-components/quickstart.md` using only WizardUI components and theme props, then verify the page renders with the expected house theme and dark mode styling.

- [X] T018 [US1] Implement `Button` component in `packages/react/src/components/Button/Button.tsx` and `packages/angular/src/components/button/button.component.ts`
- [X] T019 [US1] Implement `Input` component in `packages/react/src/components/Input/Input.tsx` and `packages/angular/src/components/input/input.component.ts`
- [X] T020 [US1] Implement `Card` component in `packages/react/src/components/Card/Card.tsx` and `packages/angular/src/components/card/card.component.ts`
- [X] T021 [US1] Implement `Badge` component in `packages/react/src/components/Badge/Badge.tsx` and `packages/angular/src/components/badge/badge.component.ts`
- [X] T022 [US1] Implement `Modal` component in `packages/react/src/components/Modal/Modal.tsx` and `packages/angular/src/components/modal/modal.component.ts`
- [X] T023 [US1] Implement `Text` component in `packages/react/src/components/Text/Text.tsx` and `packages/angular/src/components/text/text.component.ts`
- [X] T024 [US1] Implement `Icon` component and typed icon exports in `packages/react/src/components/Icon/Icon.tsx` and `packages/angular/src/components/icon/icon.component.ts`
- [X] T025 [US1] Implement `Toast` component in `packages/react/src/components/Toast/Toast.tsx` and `packages/angular/src/components/toast/toast.component.ts`
- [X] T026 [US1] Implement `Drawer` component in `packages/react/src/components/Drawer/Drawer.tsx` and `packages/angular/src/components/drawer/drawer.component.ts`
- [X] T027 [US1] Implement `DataTable` component in `packages/react/src/components/DataTable/DataTable.tsx` and `packages/angular/src/components/data-table/data-table.component.ts`
- [X] T028 [US1] Add `variant` support for all core components in `packages/react/src/components/*` and `packages/angular/src/components/*`
- [X] T029 [US1] Add `size` and `disabled` support for core components in `packages/react/src/components/*` and `packages/angular/src/components/*`
- [X] T030 [US1] Add quickstart usage examples to `specs/001-wizardui-themed-components/quickstart.md`

---

## Phase 4: User Story 2 - Framework Parity and Developer Experience (Priority: P2)

**Goal**: Ensure React and Angular expose identical component APIs and deliver a seamless developer experience.

**Independent Test**: Verify API parity with shared contract tests and confirm the same theme props render equivalent outcomes in both frameworks.

- [X] T031 [US2] Create shared API parity tests for React props and Angular `@Input()` names in `tests/shared/component-parity.test.ts`
- [X] T032 [US2] Document theme variant, size, disabled, and loading contracts in `specs/001-wizardui-themed-components/contracts/component-api.md`
- [X] T033 [US2] Add React package exports and Angular package exports to maintain separate runtime boundaries in `packages/react/src/index.ts` and `packages/angular/src/index.ts`
- [X] T034 [US2] Create React and Angular Storybook stories that demonstrate equivalent component APIs in `.storybook/` and `packages/react/.storybook/`, `packages/angular/.storybook/`
- [X] T035 [US2] Implement shared theme token import and usage for both packages in `packages/react/src/styles/` and `packages/angular/src/styles/`
- [X] T036 [US2] Expand `specs/001-wizardui-themed-components/quickstart.md` with both React and Angular examples

---

## Phase 5: User Story 3 - Magical UI Coverage and Accessibility (Priority: P3)

**Goal**: Complete the component set with magical visual styling, Storybook coverage, accessibility, and dark mode support.

**Independent Test**: Verify the core component set renders across all house themes, interactive states, and dark mode with accessibility checks passing.

- [ ] T037 [US3] Add Storybook stories for all components and all five variants in `packages/react/.storybook/` and `packages/angular/.storybook/`
- [ ] T038 [US3] Add stories for hover, focus, active, and disabled states for core components in Storybook
- [ ] T039 [US3] Add axe-core accessibility tests for core components in `tests/react/axe/` and `tests/angular/axe/`
- [ ] T040 [US3] Validate WCAG 2.1 AA color contrast for token palettes in `packages/tokens/src/themes.css`
- [ ] T041 [US3] Add Chromatic visual regression configuration in `.storybook/main.js` and package CI workflows
- [X] T042 [US3] Implement neutral `hogwarts` fallback theme support in both packages and document it in `specs/001-wizardui-themed-components/contracts/component-api.md`
- [X] T043 [US3] Add magical motion token references and transitions to component styles in `packages/tokens/src/motion.css`

---

## Phase 6: Polish & Cross-Cutting Concerns

**Purpose**: Finalize package docs, quality checks, and product readiness.

- [ ] T044 [P] [Polish] Write package README content for `packages/tokens`, `packages/react`, and `packages/angular`
- [ ] T045 [P] [Polish] Run bundle size analysis for base primitives and record results in `packages/react/README.md` and `packages/angular/README.md`
- [ ] T046 [Polish] Audit API parity drift and ensure all component prop names match across frameworks
- [X] T047 [Polish] Review and finalize `specs/001-wizardui-themed-components/quickstart.md`, `research.md`, and `contracts/component-api.md`
- [ ] T048 [P] [Polish] Add final CI checks and gating for accessibility, visual regression, and 90% coverage in `.github/workflows/`

---

## Dependencies & Execution Order

- **Setup (Phase 1)** must complete before any foundation or feature implementation.
- **Foundational (Phase 2)** is blocking for all user story work.
- **User Story phases** can begin after Phase 2 completes and are designed to be independently testable.
- **Polish** depends on completion of all core user stories.

## Parallel Opportunities

- Phase 1 configuration tasks (`T003`, `T004`, `T005`, `T006`, `T007`) can run in parallel.
- Phase 2 token, SVG, font, and package scaffolding tasks are mostly parallelizable.
- Component implementation tasks for different components are parallelizable after the foundation is complete.
- Documentation, API parity test implementation, and visual regression story work can run in parallel across teams.

## Implementation Strategy

### MVP Path

1. Complete Phase 1 Setup
2. Complete Phase 2 Foundational infrastructure
3. Deliver US1 core theming and component composition
4. Validate with quickstart sample and component usage
5. Continue with US2 API parity and US3 accessibility/storybook coverage
