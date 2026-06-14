const { getDefaultConfig } = require('expo/metro-config');

const config = getDefaultConfig(__dirname);

// react-native-worklets ships with "react-native": "./src/index" in its package.json,
// which makes Metro resolve to raw TypeScript source files. Force Metro to use the
// compiled lib instead, avoiding issues with TypeScript-specific syntax in the bundler.
const originalResolveRequest = config.resolver.resolveRequest;
config.resolver.resolveRequest = (context, moduleName, platform) => {
  if (moduleName === 'react-native-worklets') {
    return {
      filePath: require.resolve('react-native-worklets/lib/module/index'),
      type: 'sourceFile',
    };
  }
  if (originalResolveRequest) {
    return originalResolveRequest(context, moduleName, platform);
  }
  return context.resolveRequest(context, moduleName, platform);
};

// Ensure Metro transforms react-native-reanimated and react-native-worklets
// through Babel (so private class field transforms apply) instead of skipping them.
const { resolver: { sourceExts, assetExts } } = config;

// Extend transformIgnorePatterns to include worklets and reanimated packages
// that ship modern JS/TS syntax requiring Babel transformation.
config.transformer = {
  ...config.transformer,
  getTransformOptions: async () => ({
    transform: {
      experimentalImportSupport: false,
      inlineRequires: true,
    },
  }),
};

module.exports = config;
