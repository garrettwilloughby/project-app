module.exports = function (api) {
  api.cache(true);
  return {
    presets: ['babel-preset-expo'],
    // Turns `import x from './0000_foo.sql'` into a plain string, so migrations ship inside the app.
    plugins: [['inline-import', { extensions: ['.sql'] }]],
  };
};
