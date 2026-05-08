import type { Meta, StoryObj } from '@storybook/angular';
import { WizardButtonComponent } from './button.component';
import { CardComponent } from '../../lib/card.component';

const meta: Meta = {
  title: 'WizardUI/Angular/Button',
  component: WizardButtonComponent,
  parameters: {
    actions: { argTypesRegex: '^on.*' },
  },
};

export default meta;

type Story = StoryObj;

export const Primary: Story = {
  render: (args) => ({
    props: args,
    template: "<wizard-button [variant]='variant' [size]='size' [loading]='loading' [disabled]='disabled' type='button'>Cast Spell</wizard-button>",
    moduleMetadata: {
      imports: [WizardButtonComponent],
    },
  }),
  args: {
    variant: 'gryffindor',
    size: 'md',
    loading: false,
    disabled: false,
  },
};

export const ThemeVariants: Story = {
  render: (args) => ({
    props: args,
    template: `
      <div style="display: grid; gap: 1rem;">
        <wizard-card *ngFor="let theme of themes" [attr.data-wizard-theme]="theme" style="padding: 1rem;">
          <h3 style="margin-top: 0; margin-bottom: 0.75rem;">{{ theme }}</h3>
          <wizard-button [variant]="theme" size="md">Cast Spell</wizard-button>
        </wizard-card>
      </div>
    `,
    moduleMetadata: {
      imports: [WizardButtonComponent, CardComponent],
    },
  }),
  args: {
    themes: ['gryffindor', 'slytherin', 'ravenclaw', 'hufflepuff', 'hogwarts'],
  },
};
