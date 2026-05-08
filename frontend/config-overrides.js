const { override } = require("customize-cra");

module.exports = function override(config, env) {
  console.log("Applying comprehensive webpack overrides for polyfills...");

  if (!config.resolve) {
    config.resolve = {};
  }

  // Add fallbacks for node core modules
  config.resolve.fallback = {
    ...config.resolve.fallback, // Spread existing fallbacks
    http: require.resolve("stream-http"),
    https: require.resolve("https-browserify"),
    stream: require.resolve("stream-browserify"),
    assert: require.resolve("assert/"),
    url: require.resolve("url/"),
    zlib: require.resolve("browserify-zlib"),
  };

  console.log("Webpack fallbacks have been applied.");

  return config;
};
