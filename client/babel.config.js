module.exports = function (api) {
  api.cache(true);
  return {
    // NativeWind: makes `className` work on components.
    presets: [['babel-preset-expo', { jsxImportSource: 'nativewind' }], 'nativewind/babel'],
    // Turns `import x from './0000_foo.sql'` into a plain string, so migrations ship inside the app.
    plugins: [['inline-import', { extensions: ['.sql'] }]],
  };
};
