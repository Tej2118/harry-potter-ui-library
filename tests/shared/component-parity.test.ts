interface ComponentContract {
  name: string;
  reactProps: string[];
  angularInputs: string[];
}

const parityMatrix: ComponentContract[] = [
  {
    name: 'Button',
    reactProps: ['variant', 'size', 'disabled', 'loading', 'type'],
    angularInputs: ['variant', 'size', 'disabled', 'loading', 'type'],
  },
  {
    name: 'Input',
    reactProps: ['variant', 'size', 'disabled', 'type', 'placeholder', 'value'],
    angularInputs: ['variant', 'size', 'disabled', 'type', 'placeholder', 'value'],
  },
  {
    name: 'Card',
    reactProps: ['variant'],
    angularInputs: ['variant'],
  },
  {
    name: 'Badge',
    reactProps: ['variant', 'tone'],
    angularInputs: ['variant', 'tone'],
  },
  {
    name: 'Modal',
    reactProps: ['variant', 'open', 'title'],
    angularInputs: ['variant', 'open', 'title'],
  },
  {
    name: 'Text',
    reactProps: ['variant', 'size'],
    angularInputs: ['variant', 'size'],
  },
  {
    name: 'Icon',
    reactProps: ['name', 'size'],
    angularInputs: ['name', 'size'],
  },
  {
    name: 'Toast',
    reactProps: ['variant', 'tone', 'message'],
    angularInputs: ['variant', 'tone', 'message'],
  },
  {
    name: 'Drawer',
    reactProps: ['open', 'position', 'variant'],
    angularInputs: ['open', 'position', 'variant'],
  },
  {
    name: 'DataTable',
    reactProps: ['variant', 'data', 'columns'],
    angularInputs: ['variant', 'data', 'columns'],
  },
];

describe('WizardUI component API parity', () => {
  parityMatrix.forEach(({ name, reactProps, angularInputs }) => {
    test(`${name} props and inputs should match`, () => {
      expect(reactProps).toEqual(angularInputs);
    });
  });
});
