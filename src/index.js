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
  BUILTIN_AURAS,
  registerAura,
  getAura,
  listAuras,
  renderAuraCSS
} from './tokens/aura.js';

export {
  VALID_MODES,
  normalizeMode,
  resolveMode,
  createModeController
} from './tokens/mode.js';

export {
  AETHER_SPRING_PRESETS,
  triggerCheckboxUncheck,
  sampleIslandSpring,
  sampleSpringFrames,
  installSpringControls
} from './motion/spring.js';

export {
  DEPTH_TURN_SPEEDS,
  computeDepthTravel,
  computeDepthTravelY,
  clearDepthHandoff,
  animateDepthTransition
} from './motion/depth.js';

export { createWindowMorphController } from './motion/island.js';
export {
  captureResponsiveMotion,
  finishResponsiveMotion,
  animateReorder,
  installDetailsMotion
} from './motion/responsive.js';
export { installSlowTextSelection } from './motion/text-selection.js';
export { installOverlayScrollbar } from './shell/scrollbar.js';
export { syncScrollRatio } from './shell/scroll-ratio.js';

export { AETHER_ICONS, registerIcons, scopeSvgIds, icon } from './shell/icons.js';
export { createToastManager } from './shell/toast.js';
export { createConfirmDialog } from './shell/confirm.js';
export { AETHER_GEOMETRY, createAetherConsole } from './shell/console.js';
export { AETHER_WINDOW_SIZES, RESIZE_LAYOUT_THRESHOLDS, computeResizeGeometry, computeDragPosition, computeBallTransitionFrames, resolveResizeLayout, computeResizeMaxWidth, computeResizeMaxHeight, computeWindowAuraGeometry, isWindowAuraVisible } from './shell/geometry.js';
export { renderDockedShell } from './shell/docked.js';
export { installWindowDrag } from './shell/window-drag.js';
export { installWindowResize } from './shell/window-resize.js';
export { createDockedIslandMorph, installIslandRestoreGesture } from './shell/docked-island.js';
export { createDockedBallFlight } from './shell/docked-ball.js';
export { createNavSlider } from './shell/nav-slider.js';
export { installAuraDialogs } from './shell/aura-dialog.js';
export { installHomeBarGesture, createLayoutCycler, installTitleLayoutCycle } from './shell/home-bar.js';

export { createVirtualQueue, createIncrementalLog, computePopupPosition, createDateRangePicker, createDateTimePicker, createDateTimeRangePicker, createTimePicker, createSegmentedControl, createTaskToolbar } from './components/widgets.js';

export { createRadioCards, createStepper, createTagEditor, createSearchBox, createSortableList, createFloatingActions, createLogDock, createPageOverlays, limitText, installDecoupledSelects } from "./components/primitives.js";

export {setConditionalVisible,setConditionalGroup,resizeConditionalContent,animateRowFold} from "./motion/conditional.js";

export { createAutoSaveManager } from './storage/autosave.js';
