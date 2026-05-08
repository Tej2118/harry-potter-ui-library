# Feature Specification: WizardUI Themed Component Library

**Feature Branch**: `[001-wizardui-themed-components]`  
**Created**: 2026-05-08  
**Status**: Draft  
**Input**: User description: "I am building WizardUI — a Harry Potter and Hogwarts Legacy themed UI component library. The goal is to provide developers with a complete set of themed components (buttons, inputs, modals, badges, typography, icons, cards, toasts, drawers, data tables) that feel native to the wizarding world. Each component must support all four Hogwarts house themes and a neutral default. The library targets both React and Angular developers who want a drop-in Material UI alternative with a magical aesthetic. Success means a developer can install one package and compose a fully themed wizard-world UI without writing any custom CSS."

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Themed Component Composition (Priority: P1)

A frontend developer wants to build a wizarding-world interface using only WizardUI components and theme props, without writing any custom CSS.

**Why this priority**: This is the core value proposition. Delivering a complete set of drop-in components that work together thematically is the primary product requirement.

**Independent Test**: Verify a page can be assembled from WizardUI components with house theme props only, and that no additional CSS rules are required to achieve the expected appearance.

**Acceptance Scenarios**:

1. **Given** a developer installs the package and imports Button, Input, Card, Modal, and Badge, **when** they apply the `gryffindor` theme prop, **then** each component renders with the Gryffindor color palette, typography, and dark mode support.
2. **Given** the same page in a `hufflepuff` theme variant, **when** the developer composes notifications and cards, **then** the UI appears consistent with the Hufflepuff aesthetic across all supported components.

---

### User Story 2 - Framework Parity and Developer Experience (Priority: P2)

A developer using React or Angular wants the same component API names and theme options across both frameworks so they can switch or support both without learning different interfaces.

**Why this priority**: API parity is essential for a dual-framework library and ensures the product feels coherent across React and Angular.

**Independent Test**: Validate that React props and Angular `@Input()` names match for the same components, and that both framework adapters support the same themes and sizes.

**Acceptance Scenarios**:

1. **Given** a React Button with `variant="slytherin"`, **when** the equivalent Angular button is configured with `variant="slytherin"`, **then** both components share the same appearance and behavior.

---

### User Story 3 - Magical UI Coverage and Accessibility (Priority: P3)

A design-conscious developer wants a complete wizard-themed component set with accessible defaults and a Hogwarts-inspired aesthetic that fits modern UI expectations.

**Why this priority**: Comprehensive component coverage and accessibility are required for the library to be a viable Material UI alternative.

**Independent Test**: Confirm that the component library includes the target component set and that each component passes accessibility checks at the library level.

**Acceptance Scenarios**:

1. **Given** the library exports buttons, inputs, modals, badges, typography, icons, cards, toasts, drawers, and data tables, **when** a developer browses the documentation, **then** they can find the complete component list and usage guidance.

### Edge Cases

- How should the library behave when a developer requests an unsupported theme value? It should fall back to the neutral `hogwarts` style.
- How does the library handle theme switching between light and dark modes? It should flow through the available theme tokens and CSS custom properties.
- How are complex components like DataTable and Drawer composed in a responsive layout? They must adapt without requiring additional CSS.

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: The library MUST provide a complete set of wizard-themed UI primitives and complex components, including buttons, inputs, modals, badges, text/typography, icons, cards, toasts, drawers, and data tables.
- **FR-002**: Each component MUST support four Hogwarts house themes (`gryffindor`, `slytherin`, `ravenclaw`, `hufflepuff`) plus a neutral `hogwarts` default theme.
- **FR-003**: The library MUST expose the same prop names in React and the same `@Input()` names in Angular for matching component features, including theme variant, size, disabled state, and visual state.
- **FR-004**: Developers MUST be able to compose UI using only package components and theme props without writing any custom CSS for standard component styling.
- **FR-005**: Each component MUST support dark mode through CSS custom properties and theme tokens rather than JavaScript-based theme switches.
- **FR-006**: The package MUST include a shared token set for colors, spacing, typography, and motion values to ensure consistent magical theming across both frameworks.
- **FR-007**: The library MUST include documentation and Storybook stories demonstrating all four house themes, neutral default, interactive states, and dark mode.
- **FR-008**: The component library MUST support a magical aesthetic inspired by Harry Potter and Hogwarts Legacy, while remaining consistent within each component and avoiding conflicting visual styles. The aesthetic MUST rely on Hogwarts-era serif typography, token-driven palettes, and coherent illustrated iconography, with no incompatible art styles mixed within a single component.
- **FR-009**: The library MUST deliver font assets through `@wizardui/fonts` with subsetting and `font-display: swap`.

### Key Entities *(include if feature involves data)*

- **Component Set**: Represents the catalog of UI building blocks included in WizardUI.
- **Theme Variant**: Represents the five supported visual themes (`gryffindor`, `slytherin`, `ravenclaw`, `hufflepuff`, `hogwarts`).
- **Design Token**: Represents CSS custom property values for color, spacing, typography, and motion used by all components.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: Developers can build a wizard-world interface by importing WizardUI components and applying theme props, without adding any custom CSS for those components.
- **SC-002**: All core components support the four house themes and the neutral default, and at least one example page is available for each theme.
- **SC-003**: React and Angular adapters expose matching component APIs for theme, size, and disabled states, with parity validated by shared component test specs.
- **SC-004**: The library includes documentation or stories covering each supported component in all theme variants and dark mode.
- **SC-005**: Component defaults are accessible and meet WCAG 2.1 AA criteria for color contrast and interactive state support.
- **SC-006**: Font assets are delivered from `@wizardui/fonts` with subsetting and `font-display: swap`.

## Assumptions

- This feature focuses on library design, API parity, and theming rather than providing full application scaffolding.
- Developers will install one framework-specific package (`@wizardui/react` or `@wizardui/angular`) plus the shared `@wizardui/tokens` package and the shared font package `@wizardui/fonts` as needed.
- Standard application layout CSS is out of scope; the library must provide component styling but not app-level grid or layout utilities.
- Magical visual aesthetics are delivered through token-driven theming, not through mixed or inconsistent art styles within a single component.
