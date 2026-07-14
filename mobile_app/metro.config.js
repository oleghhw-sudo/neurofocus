const { getDefaultConfig } = require('expo/metro-config')
const path = require('path')

const config = getDefaultConfig(__dirname)

// Zustand v5's ESM build (esm/middleware.mjs) contains `import.meta.env`
// which Metro/babel-preset-expo does not transform for web, causing
// "Cannot use import.meta outside a module" at runtime.
// Force Zustand imports to resolve to the CJS builds which have no import.meta.
const zustandRoot = path.resolve(__dirname, 'node_modules/zustand')

const originalResolveRequest = config.resolver.resolveRequest
config.resolver.resolveRequest = (context, moduleName, platform) => {
  // Redirect zustand ESM entry points to CJS equivalents
  if (moduleName === 'zustand' || moduleName === 'zustand/middleware') {
    const cjsFile =
      moduleName === 'zustand' ? 'index.js' : 'middleware.js'
    return {
      type: 'sourceFile',
      filePath: path.resolve(zustandRoot, cjsFile),
    }
  }

  if (originalResolveRequest) {
    return originalResolveRequest(context, moduleName, platform)
  }

  return context.resolveRequest(context, moduleName, platform)
}

module.exports = config
