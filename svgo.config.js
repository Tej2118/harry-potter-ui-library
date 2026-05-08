module.exports = {
  multipass: true,
  plugins: [
    'preset-default',
    'removeDimensions',
    'removeAttrs',
    {
      name: 'removeViewBox',
      active: false
    }
  ]
};
