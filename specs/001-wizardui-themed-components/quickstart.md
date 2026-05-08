# Quickstart: WizardUI Themed Component Library

## Install

For React:

```bash
npm install @wizardui/tokens @wizardui/react
```

For Angular:

```bash
npm install @wizardui/tokens @wizardui/angular
```

## Import the shared token stylesheet

In both frameworks, import the shared CSS variables from `@wizardui/tokens` so theme variants and dark mode are available.

```css
/* styles.css */
@import "@wizardui/tokens/dist/tokens.css";
```

## React Usage

```tsx
import React from 'react';
import { Button, Card, Input, Badge } from '@wizardui/react';
import '@wizardui/tokens/dist/tokens.css';

export function App() {
  return (
    <div data-wizard-theme="gryffindor">
      <Card>
        <h1>WizardUI</h1>
        <Badge variant="gryffindor">Gryffindor</Badge>
        <Input size="md" placeholder="Spell name" />
        <Button variant="gryffindor">Cast Spell</Button>
      </Card>
    </div>
  );
}
```

## Angular Usage

```ts
import { Component } from '@angular/core';
import { WizardButtonComponent, WizardCardComponent, WizardInputComponent, WizardBadgeComponent } from '@wizardui/angular';
import '@wizardui/tokens/dist/tokens.css';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [WizardButtonComponent, WizardCardComponent, WizardInputComponent, WizardBadgeComponent],
  template: `
    <div data-wizard-theme="gryffindor">
      <wizard-card>
        <h1>WizardUI</h1>
        <wizard-badge variant="gryffindor">Gryffindor</wizard-badge>
        <wizard-input size="md" placeholder="Spell name"></wizard-input>
        <wizard-button variant="gryffindor">Cast Spell</wizard-button>
      </wizard-card>
    </div>
  `,
})
export class AppComponent {}
```

## Theming

WizardUI components automatically consume the shared token stylesheet. Use one of the supported theme variants:

- `gryffindor`
- `slytherin`
- `ravenclaw`
- `hufflepuff`
- `hogwarts`

### Dark mode

Dark mode is enabled through CSS custom properties and `prefers-color-scheme: dark` in the token package. No JavaScript theme switching is required for the built-in dark palette.

## No custom CSS required

This library is designed so developers can compose fully themed interfaces without writing custom component styles. The shared token package and framework adapters provide all required theme, layout, and interactive styling for standard WizardUI components.
