/**
 * Aether UI · Zero-Dependency Bundler
 *
 * Emits:
 * - dist/aether-tokens.css  (Pure theme color tokens: iris / amber × light / dark)
 * - dist/aether-ui.css      (Complete stylesheet)
 * - dist/aether-ui.esm.js   (Self-contained ESM bundle with embedded CSS)
 * - dist/aether-ui.iife.js  (Tampermonkey @require global bundle: window.AetherUI)
 */

import fs from 'node:fs';
import path from 'node:path';
import { Script } from 'node:vm';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('../', import.meta.url));
const distDir = path.join(root, 'dist');
const pkg = JSON.parse(fs.readFileSync(path.join(root, 'package.json'), 'utf8'));

const read = (rel) => fs.readFileSync(path.join(root, rel), 'utf8');

const styleOrder = [
  'src/styles/themes.css',
  'src/styles/core.css',
  'src/styles/components.css',
  'src/styles/aura.css'
];

const tokensCSS = read('src/styles/themes.css');
const fullCSS = styleOrder.map(read).join('\n\n');

const moduleOrder = [
  'src/tokens/themes.js',
  'src/tokens/mode.js',
  'src/motion/spring.js',
  'src/motion/depth.js',
  'src/motion/island.js',
  'src/motion/responsive.js',
  'src/shell/icons.js',
  'src/shell/toast.js',
  'src/shell/scrollbar.js',
  'src/components/widgets.js',
  'src/shell/console.js'
];

function stripModuleSyntax(source) {
  return source
    .replace(/^\s*import\s+[\s\S]*?from\s+['"][^'"]+['"];?\s*$/gm, '')
    .replace(/\bexport\s+(?=(?:const|let|var|function|class)\b)/g, '')
    .trim();
}

const banner = `/*! Aether UI v${pkg.version} | MIT License | Author: ${pkg.author} */\n`;

const combinedBody = [
  `const AETHER_VERSION = ${JSON.stringify(pkg.version)};`,
  `const AETHER_CSS = ${JSON.stringify(fullCSS)};`,
  `const AETHER_TOKENS_CSS = ${JSON.stringify(tokensCSS)};`,
  ...moduleOrder.map((file) => {
    let code = stripModuleSyntax(read(file));
    if (file === 'src/shell/console.js') {
      code = code.replace("css = '',", 'css = AETHER_CSS,');
    }
    return `// --- ${file} ---\n${code}`;
  })
].join('\n\n');

const exportsList = [
  'AETHER_VERSION',
  'AETHER_CSS',
  'AETHER_TOKENS_CSS',
  'BUILTIN_THEMES',
  'registerTheme',
  'getTheme',
  'listThemes',
  'renderThemeCSS',
  'VALID_MODES',
  'normalizeMode',
  'resolveMode',
  'createModeController',
  'sampleIslandSpring',
  'sampleSpringFrames',
  'installSpringControls',
  'computeDepthTravel',
  'clearDepthHandoff',
  'animateDepthTransition',
  'createWindowMorphController',
  'captureResponsiveMotion',
  'finishResponsiveMotion',
  'animateReorder',
  'installDetailsMotion',
  'installOverlayScrollbar',
  'AETHER_ICONS',
  'icon',
  'createToastManager',
  'createVirtualQueue',
  'createIncrementalLog',
  'setConditionalVisible',
  'setConditionalGroup',
  'createDateRangePicker',
  'createTimePicker',
  'createDateTimePicker',
  'createDateTimeRangePicker',
  'createSegmentedControl',
  'createTaskToolbar',
  'createAetherConsole'
];

const esmBundle = `${banner}${combinedBody}\n\nexport {\n  ${exportsList.join(',\n  ')}\n};\n`;

const iifeBundle = `${banner}(function (globalScope) {\n  "use strict";\n\n${combinedBody}\n\n  const api = {\n    ${exportsList.join(',\n    ')}\n  };\n  globalScope.AetherUI = api;\n})(typeof unsafeWindow !== 'undefined' ? unsafeWindow : globalThis);\n`;

// Syntax-validate IIFE bundle with Node's VM parser
new Script(iifeBundle);

fs.mkdirSync(distDir, { recursive: true });
fs.writeFileSync(path.join(distDir, 'aether-tokens.css'), tokensCSS);
fs.writeFileSync(path.join(distDir, 'aether-ui.css'), fullCSS);
fs.writeFileSync(path.join(distDir, 'aether-ui.esm.js'), esmBundle);
fs.writeFileSync(path.join(distDir, 'aether-ui.iife.js'), iifeBundle);

console.log('Built Aether UI artifacts:');
for (const file of ['aether-tokens.css', 'aether-ui.css', 'aether-ui.esm.js', 'aether-ui.iife.js']) {
  const stat = fs.statSync(path.join(distDir, file));
  console.log(`  dist/${file} (${(stat.size / 1024).toFixed(1)} KB)`);
}
