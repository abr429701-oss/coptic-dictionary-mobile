const { getDefaultConfig } = require("expo/metro-config");

const config = getDefaultConfig(__dirname);

// Add support for Bible DB, SQL, and WebAssembly
config.resolver.assetExts.push("db", "wasm", "sql");
config.resolver.sourceExts.push("wasm");

module.exports = config;
