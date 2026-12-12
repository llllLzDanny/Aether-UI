/**
 * Aether UI · Zero-Dependency Bundler
 *
 * Emits one self-contained product per theme (Iris / Amber). Both products share
 * the exact same structure, geometry and motion code; only the color tokens and
 * the embedded stylesheet differ.
 *
 * dist/<theme>/aether-tokens.css   Pure color tokens (+ shared structural tokens)
 * dist/<theme>/aether-ui.css       Complete stylesheet for that theme
 * dist/<theme>/aether-components.css  Component layer only (no shell/layout)
 * dist/<theme>/aether-ui.esm.js    ESM bundle with the theme stylesheet embedded
 * dist/<theme>/aether-ui.iife.js   Tampermonkey @require global bundle
 * dist/<theme>/aether-motion.js    Shared spring/FLIP/scroll-ratio bridge
 * dist/<theme>/aether-geometry.js  Pure window resize/placement math
 * dist/<theme>/aether-icons.js     Shared icon path set
 * dist/<theme>/aether-scrollbar.js Overlay scrollbar installer
 * dist/<theme>/aether-feedback.js  Toast + confirm factories
 * dist/<theme>/aether-docked.js    Docked shell markup for hosts with own CSS
 * dist/<theme>/aether-drag.js      Titlebar drag controller
 * dist/<theme>/aether-resize.js    Eight-handle resize controller
 * dist/<theme>/aether-morph.js     Docked island morph controller
 * dist/<theme>/aether-ball.js      Docked window ↔ ball flight
 * dist/<theme>/aether-conditional.js
 * dist/<theme>/aether-autosave.js
 * dist/<theme>/manifest.json       Version + SHA-256 of every artifact above
 */

import fs from 'node:fs';
import path from 'node:path';
import { Script } from 'node:vm';
import { createHash } from 'node:crypto';
import { fileURLToPath } from 'node:url';
import { renderThemeTokens } from './render-theme.mjs';

const root = fileURLToPath(new URL('../', import.meta.url));
const distDir = path.join(root, 'dist');
const pkg = JSON.parse(fs.readFileSync(path.join(root, 'package.json'), 'utf8'));

const read = (rel) => fs.readFileSync(path.join(root, rel), 'utf8');

// The default brand version in console.js must track package.json; fail loudly instead of drifting.
if (!read('src/shell/console.js').includes(`version: '${pkg.version}'`)) {
  throw new Error(`src/shell/console.js default brand version does not match package.json (${pkg.version})`);
}

const THEMES = ['iris', 'amber'];

// Colour tokens are generated from themes.js; structure.css owns mode-aware
// structural tokens (shadows, glass, aura fallbacks) shared by both palettes.
const structureCSS = read('src/styles/structure.css');
const themeTokens = {
  iris: renderThemeTokens('iris') + '\n\n' + structureCSS,
  amber: renderThemeTokens('amber') + '\n\n' + structureCSS
};
const sharedStyles = ['src/styles/core.css', 'src/styles/components.css', 'src/styles/aura.css']
  .map(read)
  .join('\n\n');
const fullCSSFor = (theme) => themeTokens[theme] + '\n\n' + sharedStyles;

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
  'src/shell/geometry.js',
  'src/components/widgets.js',
  'src/components/primitives.js',
  'src/storage/autosave.js',
  'src/shell/decoupled-selects.js',
  'src/shell/nav-slider.js',
  'src/shell/log-dock.js',
  'src/shell/aura-dialog.js',
  'src/shell/home-bar.js',
  'src/shell/console.js'
];

function stripModuleSyntax(source) {
  return source
    .replace(/^\s*import\s+[\s\S]*?from\s+['"][^'"]+['"];?\s*$/gm, '')
    .replace(/^\s*export\s*\{[^}]*\}\s*from\s+['"][^'"]+['"];?\s*$/gm, '')
    .replace(/\bexport\s+(?=(?:const|let|var|function|class)\b)/g, '')
    .trim();
}

const banner = `/*! Aether UI v${pkg.version} | theme: __THEME__ | MIT License | Author: ${pkg.author} */\n`;
const cssBanner = (theme) => banner.replace('__THEME__', theme);

const exportsList = [
  'AETHER_VERSION',
  'AETHER_BUILT_THEMES',
  'AETHER_CSS',
  'AETHER_TOKENS_CSS',
  'BUILTIN_THEMES',
  'DEFAULT_THEME',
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
  'AETHER_WINDOW_SIZES',
  'computeResizeGeometry',
  'computeDragPosition',
  'computeBallTransitionFrames',
  'resolveResizeLayout',
  'computeResizeMaxWidth',
  'computeResizeMaxHeight',
  'RESIZE_LAYOUT_THRESHOLDS',
  'computeWindowAuraGeometry',
  'isWindowAuraVisible',
  'createRadioCards', 'createStepper', 'createTagEditor', 'createSearchBox', 'createSortableList', 'createImageGrid', 'createFloatingActions', 'createLogDock', 'createPageOverlays',
  'limitText', 'createCountedInput', 'createKeywordFields', 'installDecoupledSelects', 'createAutoSaveManager', 'createAetherConsole'
];

const moduleCode = moduleOrder.map((file) => {
  let code = stripModuleSyntax(read(file));
  if (file === 'src/shell/console.js') code = code.replace("css = '',", 'css = AETHER_CSS,');
  return { file, code };
});

function combinedBodyFor(theme) {
  return [
    `const AETHER_VERSION = ${JSON.stringify(pkg.version)};`,
    `const AETHER_BUILT_THEMES = ${JSON.stringify([theme])};`,
    `const AETHER_CSS = ${JSON.stringify(fullCSSFor(theme))};`,
    `const AETHER_TOKENS_CSS = ${JSON.stringify(themeTokens[theme])};`,
    ...moduleCode.map(({ file, code }) => `// --- ${file} ---\n${code}`)
  ].join('\n\n');
}

function bundlesFor(theme) {
  const body = combinedBodyFor(theme);
  const esm = `${banner.replace('__THEME__', theme)}${body}\n\nexport {\n  ${exportsList.join(',\n  ')}\n};\n`;
  const iife = `${banner.replace('__THEME__', theme)}(function (globalScope) {\n  "use strict";\n\n${body}\n\n  const api = {\n    ${exportsList.join(',\n    ')}\n  };\n  globalScope.AetherUI = api;\n})(typeof unsafeWindow !== 'undefined' ? unsafeWindow : globalThis);\n`;
  new Script(iife);
  return { esm, iife };
}

function bridgesFor(theme) {
  const head = banner.replace('__THEME__', theme);
  const motion = head + ['src/motion/spring.js', 'src/motion/reorder.js', 'src/shell/scroll-ratio.js'].map((file) => stripModuleSyntax(read(file))).join('\n') + '\n';
  const conditional = head + 'const AetherConditionalMotion = (() => {\n' + stripModuleSyntax(read('src/motion/conditional.js')) + '\nreturn {setConditionalVisible,setConditionalGroup,resizeConditionalContent,animateRowFold};\n})();\n';
  const autosave = head + 'const AetherAutoSave = (() => {\n' + stripModuleSyntax(read('src/storage/autosave.js')) + '\nreturn {createAutoSaveManager};\n})();\n';
  const geometry = head + 'const AetherGeometry = (() => {\n' + stripModuleSyntax(read('src/shell/geometry.js')) + '\nreturn {computeResizeGeometry, computeDragPosition, computeBallTransitionFrames, resolveResizeLayout, computeResizeMaxWidth, computeResizeMaxHeight, computeWindowAuraGeometry, isWindowAuraVisible, RESIZE_LAYOUT_THRESHOLDS, AETHER_WINDOW_SIZES};\n})();\n';
  const icons = head + 'const AetherIcons = (() => {\n' + stripModuleSyntax(read('src/shell/icons.js')) + '\nreturn {AETHER_ICONS, icon};\n})();\n';
  const scrollbar = head + 'const AetherScrollbar = (() => {\n' + stripModuleSyntax(read('src/shell/scrollbar.js')) + '\nreturn {installOverlayScrollbar};\n})();\n';
  const feedback = head + 'const AetherFeedback = (() => {\n' + stripModuleSyntax(read('src/shell/toast.js')) + '\n' + stripModuleSyntax(read('src/shell/confirm.js')) + '\nreturn {createToastManager, createConfirmDialog};\n})();\n';
  const docked = head + 'const AetherDocked = (() => {\n' + stripModuleSyntax(read('src/shell/docked.js')) + '\n' + stripModuleSyntax(read('src/shell/home-bar.js')) + '\nreturn {renderDockedShell, mountDockedShell, DOCKED_SHELL_REFS, installHomeBarGesture, createLayoutCycler, installTitleLayoutCycle};\n})();\n';
  const drag = head + 'const AetherDrag = (() => {\n' + stripModuleSyntax(read('src/shell/geometry.js')) + '\n' + stripModuleSyntax(read('src/shell/window-drag.js')) + '\nreturn {installWindowDrag, computeDragPosition};\n})();\n';
  const morph = head + 'const AetherMorph = (() => {\n' + stripModuleSyntax(read('src/motion/spring.js')) + '\n' + stripModuleSyntax(read('src/shell/docked-island.js')) + '\nreturn {createDockedIslandMorph};\n})();\n';
  const logDock = head + 'const AetherLogDock = (() => {\n' + stripModuleSyntax(read('src/shell/scroll-ratio.js')) + '\n' + stripModuleSyntax(read('src/shell/log-dock.js')) + '\nreturn {createLogDock};\n})();\n';
  const auraDialog = head + 'const AetherAuraDialog = (() => {\n' + stripModuleSyntax(read('src/shell/aura-dialog.js')) + '\nreturn {installAuraDialogs};\n})();\n';
  const nav = head + 'const AetherNav = (() => {\n' + stripModuleSyntax(read('src/shell/nav-slider.js')) + '\nreturn {createNavSlider};\n})();\n';
  const selects = head + 'const AetherSelects = (() => {\n' + stripModuleSyntax(read('src/shell/decoupled-selects.js')) + '\nreturn {installDecoupledSelects};\n})();\n';
  const ball = head + 'const AetherBall = (() => {\n' + stripModuleSyntax(read('src/shell/geometry.js')) + '\n' + stripModuleSyntax(read('src/shell/docked-ball.js')) + '\nreturn {createDockedBallFlight};\n})();\n';
  const resize = head + 'const AetherResize = (() => {\n' + stripModuleSyntax(read('src/shell/geometry.js')) + '\n' + stripModuleSyntax(read('src/shell/window-resize.js')) + '\nreturn {installWindowResize, resolveResizeLayout, computeResizeMaxWidth, computeResizeMaxHeight};\n})();\n';
  new Script(motion);
  new Script(conditional);
  new Script(autosave);
  new Script(geometry);
  new Script(icons);
  new Script(scrollbar);
  new Script(feedback);
  new Script(docked);
  new Script(drag);
  new Script(resize);
  new Script(morph);
  new Script(ball);
  new Script(selects);
  new Script(nav);
  new Script(logDock);
  new Script(auraDialog);
  return { motion, conditional, autosave, geometry, icons, scrollbar, feedback, docked, drag, resize, morph, ball, selects, nav, logDock, auraDialog };
}

fs.mkdirSync(distDir, { recursive: true });

for (const theme of THEMES) {
  const dir = path.join(distDir, theme);
  fs.mkdirSync(dir, { recursive: true });
  const { esm, iife } = bundlesFor(theme);
  const bridges = bridgesFor(theme);

  fs.writeFileSync(path.join(dir, 'aether-tokens.css'), cssBanner(theme) + themeTokens[theme]);
  fs.writeFileSync(path.join(dir, 'aether-ui.css'), cssBanner(theme) + fullCSSFor(theme));
  fs.writeFileSync(path.join(dir, 'aether-components.css'), cssBanner(theme) + read('src/styles/components.css'));
  fs.writeFileSync(path.join(dir, 'aether-ui.esm.js'), esm);
  fs.writeFileSync(path.join(dir, 'aether-ui.iife.js'), iife);
  fs.writeFileSync(path.join(dir, 'aether-motion.js'), bridges.motion);
  fs.writeFileSync(path.join(dir, 'aether-conditional.js'), bridges.conditional);
  fs.writeFileSync(path.join(dir, 'aether-autosave.js'), bridges.autosave);
  fs.writeFileSync(path.join(dir, 'aether-geometry.js'), bridges.geometry);
  fs.writeFileSync(path.join(dir, 'aether-icons.js'), bridges.icons);
  fs.writeFileSync(path.join(dir, 'aether-scrollbar.js'), bridges.scrollbar);
  fs.writeFileSync(path.join(dir, 'aether-feedback.js'), bridges.feedback);
  fs.writeFileSync(path.join(dir, 'aether-docked.js'), bridges.docked);
  fs.writeFileSync(path.join(dir, 'aether-drag.js'), bridges.drag);
  fs.writeFileSync(path.join(dir, 'aether-resize.js'), bridges.resize);
  fs.writeFileSync(path.join(dir, 'aether-morph.js'), bridges.morph);
  fs.writeFileSync(path.join(dir, 'aether-ball.js'), bridges.ball);
  fs.writeFileSync(path.join(dir, 'aether-selects.js'), bridges.selects);
  fs.writeFileSync(path.join(dir, 'aether-nav.js'), bridges.nav);
  fs.writeFileSync(path.join(dir, 'aether-log-dock.js'), bridges.logDock);
  fs.writeFileSync(path.join(dir, 'aether-aura-dialog.js'), bridges.auraDialog);

  const artifactNames = [
    'aether-tokens.css', 'aether-ui.css', 'aether-components.css', 'aether-ui.esm.js', 'aether-ui.iife.js',
    'aether-motion.js', 'aether-conditional.js', 'aether-autosave.js', 'aether-geometry.js', 'aether-icons.js', 'aether-scrollbar.js', 'aether-feedback.js'
  ];
  const manifest = {
    name: pkg.name,
    version: pkg.version,
    theme,
    themes: [theme],
    auras: ['default', 'off'],
    files: Object.fromEntries(artifactNames.map((file) => {
      const body = fs.readFileSync(path.join(dir, file));
      return [file, 'sha256:' + createHash('sha256').update(body).digest('hex')];
    }))
  };
  fs.writeFileSync(path.join(dir, 'manifest.json'), JSON.stringify(manifest, null, 2) + '\n');
}

// Remove the pre-2.0 dual-theme artifacts so the working tree has one unambiguous layout.
const legacyArtifacts = [
  'aether-tokens.css', 'aether-tokens-iris.css', 'aether-tokens-amber.css', 'aether-ui.css',
  'aether-ui.esm.js', 'aether-ui.iife.js', 'aether-motion.js', 'aether-conditional.js',
  'aether-autosave.js', 'manifest.json'
];
for (const file of legacyArtifacts) fs.rmSync(path.join(distDir, file), { force: true });

console.log(`Built Aether UI ${pkg.version} theme products:`);
for (const theme of THEMES) {
  for (const file of ['aether-tokens.css', 'aether-ui.css', 'aether-components.css', 'aether-ui.esm.js', 'aether-ui.iife.js']) {
    const stat = fs.statSync(path.join(distDir, theme, file));
    console.log(`  dist/${theme}/${file} (${(stat.size / 1024).toFixed(1)} KB)`);
  }
}
