// module.exports = {
//   transformer: {
//     getTransformOptions: async () => ({
//       transform: {
//         experimentalImportSupport: false,
//         inlineRequires: true, // Enable inline requires for better performance
//       },
//     }),
//   },
//   resolver: {
//     sourceExts: ['jsx', 'js', 'ts', 'tsx'], // Add additional extensions if needed
//   },
// };




const { getDefaultConfig } = require('expo/metro-config');

const defaultConfig = getDefaultConfig(__dirname);

defaultConfig.resolver.sourceExts.push('cjs');
defaultConfig.resolver.unstable_enablePackageExports = false;

module.exports = defaultConfig;
