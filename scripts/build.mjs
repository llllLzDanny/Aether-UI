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
import { createHash } from 'node:crypto';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('../', import.meta.url));
const distDir = path.join(root, 'dist');
const pkg = JSON.parse(fs.readFileSync(path.join(root, 'package.json'), 'utf8'));

const read = (rel) => fs.readFileSync(path.join(root, rel), 'utf8');

// The default brand version in console.js must track package.json; fail loudly instead of drifting.
if (!read('src/shell/console.js').includes(`version: '${pkg.version}'`)) {
  throw new Error(`src/shell/console.js default brand version does not match package.json (${pkg.version})`);
}

const styleOrder = [
  'src/styles/themes.css',
  'src/styles/core.css',
  'src/styles/components.css',
  'src/styles/aura.css'
];

const tokensCSS = read('src/styles/themes.css');
// Theme sections are authored separately; shared elevation remains in every build.
const amberStart = tokensCSS.indexOf('/* ---------- Aether Amber');
const sharedStart = tokensCSS.indexOf('/* ---------- Shared Structural');
if (amberStart < 0 || sharedStart < amberStart) throw new Error('Theme section boundaries missing');
const irisCSS = tokensCSS.slice(0,amberStart) + tokensCSS.slice(sharedStart);
const amberCSS = tokensCSS.slice(amberStart,sharedStart) + tokensCSS.slice(sharedStart);
const fullCSS = styleOrder.map(read).join('\n\n');

const moduleOrder = [
  'src/tokens/themes.js',
  'src/tokens/aura.js',
  'src/tokens/mode.js',
  'src/motion/spring.js',
  'src/motion/depth.js',
  'src/motion/island.js',
  'src/motion/reorder.js',
  'src/motion/responsive.js',
  'src/motion/conditional.js',
  'src/shell/icons.js',
  'src/shell/toast.js',
  'src/shell/confirm.js',
  'src/shell/scrollbar.js',
  'src/shell/scroll-ratio.js',
  'src/components/widgets.js',
  'src/components/primitives.js',
  'src/storage/autosave.js',
  'src/shell/console.js'
];

function stripModuleSyntax(source) {
  return source
    .replace(/^\s*import\s+[\s\S]*?from\s+['"][^'"]+['"];?\s*$/gm, '')
    .replace(/^\s*export\s*\{[^}]*\}\s*from\s*['"][^'"]+['"];?\s*$/gm, '')
    .replace(/\bexport\s+(?=(?:const|let|var|function|class)\b)/g, '')
    .trim();
}

const banner = `/*! Aether UI v${pkg.version} | MIT License | Author: ${pkg.author} */\n`;
const cssBanner = `/*! Aether UI v${pkg.version} | MIT License | Author: ${pkg.author} */\n`;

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
  'BUILTIN_AURAS',
  'registerAura',
  'getAura',
  'listAuras',
  'renderAuraCSS',
  'VALID_MODES',
  'normalizeMode',
  'resolveMode',
  'createModeController',
  'AETHER_SPRING_PRESETS',
  'triggerCheckboxUncheck',
  'sampleIslandSpring',
  'sampleSpringFrames',
  'installSpringControls',
  'DEPTH_TURN_SPEEDS',
  'computeDepthTravel',
  'computeDepthTravelY',
  'clearDepthHandoff',
  'animateDepthTransition',
  'createWindowMorphController',
  'captureResponsiveMotion',
  'finishResponsiveMotion',
  'animateReorder',
  'installDetailsMotion',
  'installOverlayScrollbar',
  'syncScrollRatio',
  'AETHER_ICONS',
  'icon',
  'createToastManager',
  'createConfirmDialog',
  'createVirtualQueue',
  'createIncrementalLog',
  'setConditionalVisible',
  'setConditionalGroup',
  'resizeConditionalContent',
  'animateRowFold',
  'computePopupPosition',
  'createDateRangePicker',
  'createTimePicker',
  'createDateTimePicker',
  'createDateTimeRangePicker',
  'createSegmentedControl',
  'createTaskToolbar',
  'AETHER_GEOMETRY',
  'createRadioCards', 'createStepper', 'createTagEditor', 'createSearchBox', 'createSortableList', 'createImageGrid', 'createFloatingActions', 'createLogDock', 'createPageOverlays',
  'limitText', 'createCountedInput', 'createKeywordFields', 'installDecoupledSelects', 'createAutoSaveManager', 'createAetherConsole'
];

const esmBundle = `${banner}${combinedBody}\n\nexport {\n  ${exportsList.join(',\n  ')}\n};\n`;

const iifeBundle = `${banner}(function (globalScope) {\n  "use strict";\n\n${combinedBody}\n\n  const api = {\n    ${exportsList.join(',\n    ')}\n  };\n  globalScope.AetherUI = api;\n})(typeof unsafeWindow !== 'undefined' ? unsafeWindow : globalThis);\n`;

// Syntax-validate IIFE bundle with Node's VM parser
new Script(iifeBundle);

fs.mkdirSync(distDir, { recursive: true });
const motionBridge = banner + ['src/motion/spring.js', 'src/motion/reorder.js', 'src/shell/scroll-ratio.js'].map(file => stripModuleSyntax(read(file))).join('\n') + '\n';
new Script(motionBridge);
fs.writeFileSync(path.join(distDir, 'aether-motion.js'), motionBridge);
const conditionalBridge = banner + 'const AetherConditionalMotion = (() => {\n' + stripModuleSyntax(read('src/motion/conditional.js')) + '\nreturn {setConditionalVisible,setConditionalGroup,resizeConditionalContent,animateRowFold};\n})();\n';
new Script(conditionalBridge);
fs.writeFileSync(path.join(distDir, 'aether-conditional.js'), conditionalBridge);
const autoSaveBridge = banner + 'const AetherAutoSave = (() => {\n' + stripModuleSyntax(read('src/storage/autosave.js')) + '\nreturn {createAutoSaveManager};\n})();\n';
new Script(autoSaveBridge);
fs.writeFileSync(path.join(distDir, 'aether-autosave.js'), autoSaveBridge);

fs.writeFileSync(path.join(distDir, 'aether-tokens.css'), cssBanner + tokensCSS);
fs.writeFileSync(path.join(distDir, 'aether-tokens-iris.css'), cssBanner + irisCSS);
fs.writeFileSync(path.join(distDir, 'aether-tokens-amber.css'), cssBanner + amberCSS);
fs.writeFileSync(path.join(distDir, 'aether-ui.css'), cssBanner + fullCSS);
fs.writeFileSync(path.join(distDir, 'aether-ui.esm.js'), esmBundle);
fs.writeFileSync(path.join(distDir, 'aether-ui.iife.js'), iifeBundle);

const artifactNames = [
  'aether-tokens.css', 'aether-tokens-iris.css', 'aether-tokens-amber.css', 'aether-ui.css',
  'aether-ui.esm.js', 'aether-ui.iife.js', 'aether-motion.js', 'aether-conditional.js', 'aether-autosave.js'
];
const manifest = {
  name: pkg.name,
  version: pkg.version,
  themes: ['iris', 'amber'],
  auras: ['default', 'off'],
  files: Object.fromEntries(artifactNames.map((file) => {
    const body = fs.readFileSync(path.join(distDir, file));
    return [file, 'sha256:' + createHash('sha256').update(body).digest('hex')];
  }))
};
fs.writeFileSync(path.join(distDir, 'manifest.json'), JSON.stringify(manifest, null, 2) + '\n');

console.log('Built Aether UI artifacts:');
for (const file of ['aether-tokens.css', 'aether-ui.css', 'aether-ui.esm.js', 'aether-ui.iife.js']) {
  const stat = fs.statSync(path.join(distDir, file));
  console.log(`  dist/${file} (${(stat.size / 1024).toFixed(1)} KB)`);
}
