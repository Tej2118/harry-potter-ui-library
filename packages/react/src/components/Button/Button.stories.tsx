import React from 'react';
import type { Meta, StoryObj } from '@storybook/react';
import { Button, Card, Input, Badge, Icon } from '../../index';
import type { ThemeVariant } from '../../types/theme';

const themes: ThemeVariant[] = ['gryffindor', 'slytherin', 'ravenclaw', 'hufflepuff', 'hogwarts'];

const meta: Meta<typeof Button> = {
  title: 'WizardUI/React/Button',
  component: Button,
};

export default meta;
type Story = StoryObj<typeof Button>;

export const Primary: Story = {
  args: {
    variant: 'gryffindor',
    size: 'md',
    children: 'Cast Spell',
  },
};

export const ThemeVariants: Story = {
  render: () => (
    <div style={{ display: 'grid', gap: '1.5rem' }}>
      {themes.map((theme) => (
        <Card key={theme} data-wizard-theme={theme} style={{ padding: '1rem' }}>
          <h3 style={{ marginTop: 0, marginBottom: '0.75rem' }}>{theme}</h3>
          <Badge variant={theme} style={{ marginBottom: '1rem' }}>
            {theme}
          </Badge>
          <Input variant={theme} size="md" placeholder="Spell name" />
          <Button variant={theme} size="md" style={{ marginTop: '1rem' }}>
            Cast Spell
          </Button>
          <Icon name="star" size="medium" style={{ marginLeft: '0.5rem' }} />
        </Card>
      ))}
    </div>
  ),
};
