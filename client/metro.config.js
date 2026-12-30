const { getDefaultConfig } = require('expo/metro-config');
const { withNativeWind } = require('nativewind/metro');

/** @type {import('expo/metro-config').MetroConfig} */
const config = getDefaultConfig(__dirname);

// Lets the app import the .sql migration files (see babel.config.js).
config.resolver.sourceExts.push('sql');

// Web only: SQLite runs in the browser as WebAssembly, which needs these two headers.
config.resolver.assetExts.push('wasm');
config.server.enhanceMiddleware = (middleware) => (req, res, next) => {
  res.setHeader('Cross-Origin-Embedder-Policy', 'credentialless');
  res.setHeader('Cross-Origin-Opener-Policy', 'same-origin');
  middleware(req, res, next);
};

// inlineRem: 16 makes sizes match the web, so `p-4` is 16px (NativeWind's default on phones is 14).
module.exports = withNativeWind(config, { input: './src/global.css', inlineRem: 16 });
