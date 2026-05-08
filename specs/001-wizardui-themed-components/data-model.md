# Data Model: WizardUI Themed Component Library

## Entities

### Package
- **name**: `@wizardui/tokens`, `@wizardui/react`, `@wizardui/angular`
- **purpose**: Defines the role and boundary for each publishable package
- **relationships**: `react` and `angular` depend on `tokens` for shared CSS variables

### ThemeVariant
- **name**: `gryffindor`, `slytherin`, `ravenclaw`, `hufflepuff`, `hogwarts`
- **colorTokens**: references to `--wizard-color-*` CSS custom properties
- **typographyTokens**: references to display and body font families
- **motionTokens**: references to transition and animation CSS custom properties
- **darkMode**: boolean or CSS media query support (via `prefers-color-scheme`)

### DesignToken
- **id**: token identifier, e.g. `color.primary`, `spacing.small`
- **category**: `color`, `space`, `font`, `motion`
- **cssProperty**: `--wizard-*`
- **value**: raw CSS value, e.g. `#a41e3d`, `1.5rem`, `transform 0.2s ease`
- **scope**: global or theme-specific
- **usage**: components or theme variants that consume the token

### Component
- **name**: Button, Input, Modal, Badge, Typography, Icon, Card, Toast, Drawer, DataTable
- **package**: `react` or `angular`
- **props**: variant, size, disabled, onClick / event handlers, aria attributes
- **states**: hover, focus, active, disabled
- **accessibility**: color contrast, keyboard navigation, ARIA roles

### ComponentProp
- **name**: `variant`, `size`, `disabled`, `loading`, `type`, etc.
- **type**: string union, boolean, function, enum
- **defaultValue**: defined per component
- **acceptedValues**: e.g. `gryffindor | slytherin | ravenclaw | hufflepuff | hogwarts`
- **frameworkParity**: React prop name must match Angular `@Input()`

### Asset
- **type**: `svg`, `font`
- **source**: raw asset input path
- **processedOutput**: typed React component, typed Angular component, font-face CSS
- **optimization**: SVGO or font subsetting

## Relationships

- A **ThemeVariant** is a collection of **DesignTokens** used by **Components**.
- A **Component** consumes one or more **DesignTokens** and exposes a stable **ComponentProp** contract.
- **React** and **Angular** components share the same API contract but implement different framework adapters.
- **Assets** supply visual assets and fonts used by token and component styles.

## Validation Rules

- All `ComponentProp` names must be identical across React and Angular.
- Every `Component` must support the full `ThemeVariant` set plus dark mode.
- `DesignToken` values must be expressed as CSS custom properties and never hardcoded in component code.
- `Asset` exports must be typed and optimized before bundling.
