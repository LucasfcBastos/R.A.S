module.exports = function (api) {
  api.cache(true);
  return {
    presets: [
      [
        'babel-preset-expo',
        {
          // Force Babel to transform private class fields/methods.
          // hermes-stable profile skips @babel/plugin-transform-class-properties,
          // causing "private properties are not supported" when react-native-reanimated
          // and react-native-worklets ship compiled JS with #privateField syntax.
          // Using 'default' profile ensures full Babel transform regardless of Hermes version.
          unstable_transformProfile: 'default',
          // Disable React Compiler beta — it's unstable and can interfere with
          // private field transforms and Reanimated worklet detection.
          'react-compiler': false,
        },
      ],
    ],
    plugins: [
      // Explicit private class field transforms as a safety net for node_modules
      // that ship source with private fields (#field syntax).
      ['@babel/plugin-transform-class-properties', { loose: true }],
      ['@babel/plugin-transform-private-methods', { loose: true }],
      ['@babel/plugin-transform-private-property-in-object', { loose: true }],
      // Reanimated plugin MUST be last — it transforms worklet functions
      // and needs to see the final AST after all other transforms.
      'react-native-reanimated/plugin',
    ],
  };
};
