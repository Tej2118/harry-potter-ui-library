# Contract: WizardUI Component API

## Public Component Contract

All components in `@wizardui/react` and `@wizardui/angular` must expose the same API surface.

### Shared prop/input contracts

| Contract | React Prop | Angular Input | Accepted Values | Notes |
|---|---|---|---|---|
| Theme variant | `variant` | `variant` | `gryffindor`, `slytherin`, `ravenclaw`, `hufflepuff`, `hogwarts` | Applies house and neutral themes |
| Size | `size` | `size` | `sm`, `md`, `lg` | Consistent sizing across components |
| Disabled state | `disabled` | `disabled` | `boolean` | Standard disabled interaction |
| Loading state | `loading` | `loading` | `boolean` | Optional for async actions |
| Button type | `type` | `type` | `button`, `submit`, `reset` | Only for button components |
| Icon name | `icon` | `icon` | string | Name of SVG icon to render |

## Component Families

Each component family will ship with a matching framework adapter and support the contract above.

- `Button` / `wizard-button`
- `Input` / `wizard-input`
- `Modal` / `wizard-modal`
- `Badge` / `wizard-badge`
- `Typography` / `wizard-typography`
- `Icon` / `wizard-icon`
- `Card` / `wizard-card`
- `Toast` / `wizard-toast`
- `Drawer` / `wizard-drawer`
- `DataTable` / `wizard-data-table`

## Token Contract

The token package exports CSS custom properties that must be consumed by both framework packages.

### Example token categories

- `--wizard-color-primary`
- `--wizard-color-secondary`
- `--wizard-background`
- `--wizard-surface`
- `--wizard-typography-display`
- `--wizard-typography-body`
- `--wizard-motion-duration-short`
- `--wizard-motion-easing-magical`

## Theming Contract

- House themes must be available via the `variant` contract.
- Dark mode support must be implemented by CSS custom properties and media queries.
- Neutral default theme `hogwarts` must be available with the same contract.
- `hogwarts` serves as the neutral fallback theme when a house variant is not selected.

## SVG Asset Contract

- SVG sources are optimized with SVGO.
- React exports are typed React components.
- Angular exports are typed Angular components.
- No loose SVG files may be exposed through consumer bundles.

## Quality Contract

- Every component must have Storybook stories covering all variants, interactive states, and dark mode.
- API parity must be validated by shared tests or contract assertions.
- Accessibility compliance must be verified with axe-core and WCAG 2.1 AA.
