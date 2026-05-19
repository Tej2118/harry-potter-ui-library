const config = {
  stories: ['../src/**/*.stories.@(ts)'],
  addons: ['@storybook/addon-essentials'],
  framework: '@storybook/angular',
  core: {
    builder: '@storybook/builder-webpack5',
  },
  babel: async (options) => ({
    ...options,
    presets: [...(options.presets || []), require.resolve('@babel/preset-typescript')],
  }),
};

export default config;
