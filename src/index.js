/**
 * Aether UI · Public Entry Point
 *
 * Neumorphic Materiality × AI Thinking Aura
 * Standalone Shadow DOM UI System for Tampermonkey & Userscripts.
 */

export {
  BUILTIN_THEMES,
  registerTheme,
  getTheme,
  listThemes,
  renderThemeCSS
} from './tokens/themes.js';

export {
  VALID_MODES,
  normalizeMode,
  resolveMode,
  createModeController
} from './tokens/mode.js';

export {
  sampleIslandSpring,
  sampleSpringFrames,
  installSpringControls
} from './motion/spring.js';

export {
  computeDepthTravel,
  animateDepthTransition
} from './motion/depth.js';

export { createWindowMorphController } from './motion/island.js';
export {
  captureResponsiveMotion,
  finishResponsiveMotion,
  animateReorder,
  installDetailsMotion
} from './motion/responsive.js';
export { installOverlayScrollbar } from './shell/scrollbar.js';

export { AETHER_ICONS, icon } from './shell/icons.js';
export { createToastManager } from './shell/toast.js';
export { createAetherConsole } from './shell/console.js';

export { createVirtualQueue, createIncrementalLog, setConditionalVisible, setConditionalGroup, createDateRangePicker, createDateTimePicker, createDateTimeRangePicker, createTimePicker, createSegmentedControl, createTaskToolbar } from './components/widgets.js';
