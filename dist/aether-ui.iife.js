/*! Aether UI v1.4.0 | MIT License | Author: Danny Liang */
(function (globalScope) {
  "use strict";

const AETHER_VERSION = "1.4.0";

const AETHER_CSS = "/* ==========================================================================\n   Aether UI · Theme Color Tokens (Pure Color Layer)\n   Themes ONLY alter color tokens. Geometry, elevation, shadows, and motion\n   remain 100% identical across all themes.\n   ========================================================================== */\n\n/* ---------- Default / Aether Iris (鸢尾蓝粉) — Light ---------- */\n:host,\n:host([data-aether-theme=\"iris\"][data-theme=\"light\"]),\n.aether-console[data-aether-theme=\"iris\"][data-theme=\"light\"],\n.aether-console[data-theme=\"light\"],\n.aether-island-morph-shell[data-aether-theme=\"iris\"][data-theme=\"light\"],\n.console[data-aether-theme=\"iris\"][data-theme=\"light\"],\n.console[data-theme=\"light\"],\n.aether-ball[data-aether-theme=\"iris\"][data-theme=\"light\"] {\n  --aether-shell-bg:\n    radial-gradient(ellipse 62% 54% at 12% 6%, rgba(147, 197, 253, .24), rgba(147, 197, 253, 0) 68%),\n    radial-gradient(ellipse 58% 50% at 88% 10%, rgba(249, 168, 212, .20), rgba(249, 168, 212, 0) 66%),\n    radial-gradient(ellipse 54% 46% at 84% 92%, rgba(196, 181, 253, .16), rgba(196, 181, 253, 0) 70%),\n    #f3f6fc;\n  --aether-island-bg:\n    radial-gradient(ellipse 70% 120% at 15% 0%, rgba(147, 197, 253, .22), rgba(147, 197, 253, 0) 70%),\n    radial-gradient(ellipse 70% 120% at 85% 100%, rgba(249, 168, 212, .18), rgba(249, 168, 212, 0) 70%),\n    rgba(244, 247, 253, .95);\n  --aether-stage-bg: #ffffff;\n  --aether-card-bg: #f7f9fe;\n  --aether-card-elevated: #ffffff;\n  --aether-surface-hover: #eef3fc;\n  --aether-input-bg: #ffffff;\n  --aether-glass-btn: rgba(255, 255, 255, .58);\n  --aether-glass-btn-hover: rgba(255, 255, 255, .86);\n  --aether-rail-flyout-bg: rgba(255, 255, 255, .80);\n  --aether-primary-grad: linear-gradient(135deg, #4f86f7 0%, #7c6cf6 56%, #c084fc 100%);\n  --aether-primary-ink: #ffffff;\n  --aether-primary-grad-hover: linear-gradient(135deg, #3b76f6 0%, #6d5bf4 56%, #b470fa 100%);\n  --aether-btn-bg: linear-gradient(180deg, #ffffff 0%, #f1f5fc 100%);\n  --aether-text: #0f172a;\n  --aether-muted: #52627a;\n  --aether-muted-2: #7b8ba3;\n  --aether-hairline: rgba(148, 163, 184, .14);\n  --aether-line: rgba(148, 163, 184, .22);\n  --aether-accent: #4f86f7;\n  --aether-accent-2: #9370f8;\n  --aether-accent-3: #ec4899;\n  --aether-accent-soft: rgba(79, 134, 247, .12);\n  --aether-accent-glow: rgba(79, 134, 247, .24);\n  --aether-shadow-tint: rgba(30, 58, 138, .12);\n  --aether-primary-shadow:\n    0 8px 20px -6px rgba(79, 134, 247, .48),\n    0 3px 8px -2px rgba(124, 108, 246, .28),\n    inset 0 1px 1px rgba(255, 255, 255, .42);\n  --aether-aura-spectrum: conic-gradient(\n    from 0deg,\n    #f472b6 0deg,\n    #c084fc 72deg,\n    #4f86f7 156deg,\n    #38bdf8 228deg,\n    #818cf8 300deg,\n    #f472b6 360deg\n  );\n  --aether-aura-glow:\n    radial-gradient(ellipse at 30% 50%, rgba(79, 134, 247, .42), transparent 65%),\n    radial-gradient(ellipse at 72% 50%, rgba(244, 114, 182, .34), transparent 65%);\n  --aether-ring-stop-1: #f472b6;\n  --aether-ring-stop-2: #38bdf8;\n  --aether-ring-stop-3: #a855f7;\n  --aether-log-bg: #151d30;\n  --aether-log-text: #e2eafc;\n  color-scheme: light;\n}\n\n/* ---------- Aether Iris (鸢尾蓝粉) — Dark ---------- */\n:host([data-aether-theme=\"iris\"][data-theme=\"dark\"]),\n.aether-console[data-aether-theme=\"iris\"][data-theme=\"dark\"],\n.aether-console[data-theme=\"dark\"],\n.aether-island-morph-shell[data-aether-theme=\"iris\"][data-theme=\"dark\"],\n.console[data-aether-theme=\"iris\"][data-theme=\"dark\"],\n.console[data-theme=\"dark\"],\n.aether-ball[data-aether-theme=\"iris\"][data-theme=\"dark\"] {\n  --aether-shell-bg:\n    radial-gradient(ellipse 62% 54% at 12% 6%, rgba(59, 130, 246, .18), rgba(59, 130, 246, 0) 66%),\n    radial-gradient(ellipse 58% 50% at 88% 12%, rgba(236, 72, 153, .14), rgba(236, 72, 153, 0) 64%),\n    radial-gradient(ellipse 52% 46% at 82% 92%, rgba(139, 92, 246, .15), rgba(139, 92, 246, 0) 68%),\n    #0c1120;\n  --aether-island-bg:\n    radial-gradient(ellipse 70% 120% at 15% 0%, rgba(59, 130, 246, .20), rgba(59, 130, 246, 0) 70%),\n    radial-gradient(ellipse 70% 120% at 85% 100%, rgba(236, 72, 153, .14), rgba(236, 72, 153, 0) 70%),\n    rgba(18, 25, 43, .95);\n  --aether-stage-bg: #131a2c;\n  --aether-card-bg: #182238;\n  --aether-card-elevated: #1e2a45;\n  --aether-surface-hover: #233150;\n  --aether-input-bg: #101728;\n  --aether-glass-btn: rgba(255, 255, 255, .07);\n  --aether-glass-btn-hover: rgba(255, 255, 255, .14);\n  --aether-rail-flyout-bg: rgba(19, 26, 44, .82);\n  --aether-primary-grad: linear-gradient(135deg, #4f86f7 0%, #816bf6 56%, #d977e8 100%);\n  --aether-primary-ink: #ffffff;\n  --aether-primary-grad-hover: linear-gradient(135deg, #6094fa 0%, #927ef8 56%, #e48af0 100%);\n  --aether-btn-bg: linear-gradient(180deg, #212e4a 0%, #19243b 100%);\n  --aether-text: #eef4ff;\n  --aether-muted: #9aa9c4;\n  --aether-muted-2: #6f809e;\n  --aether-hairline: rgba(148, 163, 184, .10);\n  --aether-line: rgba(148, 163, 184, .16);\n  --aether-accent: #60a5fa;\n  --aether-accent-2: #b48bf8;\n  --aether-accent-3: #f472b6;\n  --aether-accent-soft: rgba(96, 165, 250, .14);\n  --aether-accent-glow: rgba(96, 165, 250, .26);\n  --aether-shadow-tint: rgba(0, 0, 0, .56);\n  --aether-primary-shadow:\n    0 10px 24px -6px rgba(79, 134, 247, .46),\n    0 3px 10px -2px rgba(129, 107, 246, .34),\n    inset 0 1px 1px rgba(255, 255, 255, .28);\n  --aether-aura-spectrum: conic-gradient(\n    from 0deg,\n    #f472b6 0deg,\n    #c084fc 72deg,\n    #60a5fa 156deg,\n    #38bdf8 228deg,\n    #818cf8 300deg,\n    #f472b6 360deg\n  );\n  --aether-aura-glow:\n    radial-gradient(ellipse at 30% 50%, rgba(96, 165, 250, .44), transparent 65%),\n    radial-gradient(ellipse at 72% 50%, rgba(236, 72, 153, .36), transparent 65%);\n  --aether-ring-stop-1: #f472b6;\n  --aether-ring-stop-2: #38bdf8;\n  --aether-ring-stop-3: #b48bf8;\n  --aether-log-bg: rgba(8, 13, 26, .90);\n  --aether-log-text: #dce7fc;\n  color-scheme: dark;\n}\n\n/* ---------- Aether Amber (琥珀暖金) — Light ---------- */\n:host([data-aether-theme=\"amber\"][data-theme=\"light\"]),\n.aether-console[data-aether-theme=\"amber\"][data-theme=\"light\"],\n.aether-island-morph-shell[data-aether-theme=\"amber\"][data-theme=\"light\"],\n.console[data-aether-theme=\"amber\"][data-theme=\"light\"],\n.aether-ball[data-aether-theme=\"amber\"][data-theme=\"light\"] {\n  --aether-shell-bg: radial-gradient(ellipse 62% 54% at 12% 6%, rgba(255, 244, 207, .26), rgba(255, 244, 207, 0) 68%), radial-gradient(ellipse 58% 50% at 88% 10%, rgba(255, 220, 157, .22), rgba(255, 220, 157, 0) 66%), radial-gradient(ellipse 54% 46% at 84% 92%, rgba(244, 172, 120, .16), rgba(244, 172, 120, 0) 70%), #faf6ef;\n  --aether-island-bg: radial-gradient(ellipse 70% 120% at 15% 0%, rgba(255, 244, 207, .24), rgba(255, 244, 207, 0) 70%), radial-gradient(ellipse 70% 120% at 85% 100%, rgba(244, 172, 120, .18), rgba(244, 172, 120, 0) 70%), rgba(250, 246, 239, .95);\n  --aether-stage-bg: #fffdf8;\n  --aether-card-bg: #fffdf8;\n  --aether-card-elevated: #fffdf8;\n  --aether-surface-hover: #f5ecdf;\n  --aether-input-bg: #fffdf8;\n  --aether-glass-btn: rgba(255, 253, 248, .62);\n  --aether-glass-btn-hover: rgba(255, 253, 248, .90);\n  --aether-rail-flyout-bg: rgba(255, 253, 248, .82);\n  --aether-primary-grad: linear-gradient(135deg, #fff4cf 0%, #ffdc9d 56%, #f4ac78 100%);\n  --aether-primary-ink: #594332;\n  --aether-primary-grad-hover: linear-gradient(135deg, #ffedbd 0%, #ffd28e 56%, #efa16b 100%);\n  --aether-btn-bg: linear-gradient(180deg, #fffdf8 0%, #faf6ef 100%);\n  --aether-text: #594332;\n  --aether-muted: #635342;\n  --aether-muted-2: #8c7a66;\n  --aether-hairline: #ecdcc6;\n  --aether-line: #ecdcc6;\n  --aether-accent: #a66b35;\n  --aether-accent-2: #dfad70;\n  --aether-accent-3: #d48a55;\n  --aether-accent-soft: rgba(166, 107, 53, .12);\n  --aether-accent-glow: rgba(255, 220, 157, .24);\n  --aether-shadow-tint: rgba(217, 197, 169, .12);\n  --aether-primary-shadow: 0 8px 20px -6px rgba(255, 220, 157, .46), 0 3px 8px -2px rgba(244, 172, 120, .30), inset 0 1px 1px rgba(255, 255, 255, .44);\n  --aether-aura-spectrum: conic-gradient(from 0deg, #f4ac78 0deg, #ffdc9d 78deg, #fff4cf 156deg, #fff4cf 228deg, #ffdc9d 300deg, #f4ac78 360deg);\n  --aether-aura-glow: radial-gradient(ellipse at 30% 50%, rgba(255, 220, 157, .42), transparent 65%), radial-gradient(ellipse at 72% 50%, rgba(244, 172, 120, .32), transparent 65%);\n  --aether-ring-stop-1: #f4ac78;\n  --aether-ring-stop-2: #fff4cf;\n  --aether-ring-stop-3: #ffdc9d;\n  --aether-log-bg: #302a24;\n  --aether-log-text: #f2e6d5;\n  color-scheme: light;\n}\n\n/* ---------- Aether Amber (琥珀暖金) — Dark ---------- */\n:host([data-aether-theme=\"amber\"][data-theme=\"dark\"]),\n.aether-console[data-aether-theme=\"amber\"][data-theme=\"dark\"],\n.aether-island-morph-shell[data-aether-theme=\"amber\"][data-theme=\"dark\"],\n.console[data-aether-theme=\"amber\"][data-theme=\"dark\"],\n.aether-ball[data-aether-theme=\"amber\"][data-theme=\"dark\"] {\n  --aether-shell-bg: radial-gradient(ellipse 62% 54% at 12% 6%, rgba(243, 205, 152, .17), rgba(243, 205, 152, 0) 66%), radial-gradient(ellipse 58% 50% at 88% 12%, rgba(230, 165, 109, .13), rgba(230, 165, 109, 0) 64%), radial-gradient(ellipse 52% 46% at 82% 92%, rgba(230, 165, 109, .14), rgba(230, 165, 109, 0) 68%), #24211d;\n  --aether-island-bg: radial-gradient(ellipse 70% 120% at 15% 0%, rgba(243, 205, 152, .20), rgba(243, 205, 152, 0) 70%), radial-gradient(ellipse 70% 120% at 85% 100%, rgba(230, 165, 109, .14), rgba(230, 165, 109, 0) 70%), rgba(36, 33, 29, .95);\n  --aether-stage-bg: #302a24;\n  --aether-card-bg: #302a24;\n  --aether-card-elevated: #393129;\n  --aether-surface-hover: #443a30;\n  --aether-input-bg: #393129;\n  --aether-glass-btn: rgba(242, 230, 213, .07);\n  --aether-glass-btn-hover: rgba(242, 230, 213, .14);\n  --aether-rail-flyout-bg: rgba(36, 33, 29, .84);\n  --aether-primary-grad: linear-gradient(135deg, #65503b 0%, #a4784d 56%, #c58a56 100%);\n  --aether-primary-ink: #ffffff;\n  --aether-primary-grad-hover: linear-gradient(135deg, #735b43 0%, #af8052 56%, #d49a66 100%);\n  --aether-btn-bg: linear-gradient(180deg, #393129 0%, #302a24 100%);\n  --aether-text: #f2e6d5;\n  --aether-muted: #bfb09c;\n  --aether-muted-2: #8f7f6b;\n  --aether-hairline: rgba(217, 197, 169, .11);\n  --aether-line: rgba(217, 197, 169, .18);\n  --aether-accent: #f3cd98;\n  --aether-accent-2: #e6a56d;\n  --aether-accent-3: #c58a56;\n  --aether-accent-soft: rgba(243, 205, 152, .14);\n  --aether-accent-glow: rgba(243, 205, 152, .26);\n  --aether-shadow-tint: rgba(0, 0, 0, .60);\n  --aether-primary-shadow: 0 10px 24px -6px rgba(243, 205, 152, .44), 0 3px 10px -2px rgba(230, 165, 109, .34), inset 0 1px 1px rgba(255, 255, 255, .26);\n  --aether-aura-spectrum: conic-gradient(from 0deg, #c58a56 0deg, #e6a56d 78deg, #f3cd98 156deg, #f3cd98 228deg, #e6a56d 300deg, #c58a56 360deg);\n  --aether-aura-glow: radial-gradient(ellipse at 30% 50%, rgba(243, 205, 152, .42), transparent 65%), radial-gradient(ellipse at 72% 50%, rgba(230, 165, 109, .34), transparent 65%);\n  --aether-ring-stop-1: #c58a56;\n  --aether-ring-stop-2: #f3cd98;\n  --aether-ring-stop-3: #e6a56d;\n  --aether-log-bg: rgba(36, 33, 29, .92);\n  --aether-log-text: #f2e6d5;\n  color-scheme: dark;\n}\n\n/* ---------- Shared Structural Elevation Tokens (Mode-Aware, Theme-Neutral) ---------- */\n.aether-console[data-theme=\"light\"] {\n  --aether-glass-shadow:\n    0 4px 12px -4px var(--aether-shadow-tint),\n    inset 0 1px 1px rgba(255, 255, 255, .92);\n  --aether-stage-shadow:\n    0 18px 42px -16px var(--aether-shadow-tint),\n    0 6px 16px -6px rgba(15, 23, 42, .06),\n    inset 0 1px 0 rgba(255, 255, 255, .96);\n  --aether-card-shadow:\n    0 10px 26px -10px var(--aether-shadow-tint),\n    0 3px 8px -2px rgba(15, 23, 42, .05),\n    inset 0 1px 1px rgba(255, 255, 255, .95);\n  --aether-card-shadow-hover:\n    0 16px 34px -10px var(--aether-accent-glow),\n    0 4px 12px -2px rgba(15, 23, 42, .07),\n    inset 0 1px 1px rgba(255, 255, 255, .98);\n  --aether-rail-flyout-shadow:\n    0 16px 40px -8px rgba(15, 28, 56, .20),\n    0 4px 14px -2px rgba(15, 23, 42, .08),\n    0 0 0 1px rgba(255, 255, 255, .75),\n    inset 0 1px 1px rgba(255, 255, 255, .92);\n  --aether-btn-shadow:\n    0 4px 10px -3px var(--aether-shadow-tint),\n    0 1px 3px rgba(15, 23, 42, .06),\n    inset 0 1px 1px rgba(255, 255, 255, .96),\n    inset 0 -1px 2px rgba(148, 163, 184, .18);\n  --aether-input-shadow:\n    inset 0 2px 5px rgba(15, 23, 42, .05),\n    0 1px 0 rgba(255, 255, 255, .92);\n}\n\n.aether-console[data-theme=\"dark\"] {\n  --aether-glass-shadow:\n    0 4px 12px -4px rgba(0, 0, 0, .45),\n    inset 0 1px 0 rgba(255, 255, 255, .12);\n  --aether-stage-shadow:\n    0 20px 48px -14px rgba(0, 0, 0, .64),\n    0 6px 16px -4px rgba(0, 0, 0, .42),\n    inset 0 1px 0 rgba(255, 255, 255, .06);\n  --aether-card-shadow:\n    0 12px 28px -10px rgba(0, 0, 0, .56),\n    0 3px 10px -2px rgba(0, 0, 0, .38),\n    inset 0 1px 0 rgba(255, 255, 255, .08);\n  --aether-card-shadow-hover:\n    0 18px 36px -10px var(--aether-accent-glow),\n    0 4px 14px -2px rgba(0, 0, 0, .50),\n    inset 0 1px 0 rgba(255, 255, 255, .13);\n  --aether-rail-flyout-shadow:\n    0 18px 44px -8px rgba(0, 0, 0, .68),\n    0 4px 16px -2px rgba(0, 0, 0, .42),\n    0 0 0 1px rgba(255, 255, 255, .10),\n    inset 0 1px 0 rgba(255, 255, 255, .12);\n  --aether-btn-shadow:\n    0 6px 14px -4px rgba(0, 0, 0, .52),\n    0 1px 3px rgba(0, 0, 0, .36),\n    inset 0 1px 0 rgba(255, 255, 255, .12),\n    inset 0 -1px 2px rgba(0, 0, 0, .38);\n  --aether-input-shadow:\n    inset 0 2px 6px rgba(0, 0, 0, .42),\n    0 1px 0 rgba(255, 255, 255, .06);\n}\n\n\n/* ==========================================================================\n   Aether UI · Core Shell & Adaptive Layout (Theme-Agnostic)\n   Shadow DOM isolation, 3-tier responsive window, hover-only icon rail,\n   borderless topbar, and elevated content stage.\n   ========================================================================== */\n\n:host {\n  all: initial;\n  position: fixed;\n  inset: 0;\n  z-index: 2147483647;\n  pointer-events: none;\n  --aether-font-ui: -apple-system, BlinkMacSystemFont, \"SF Pro Text\", \"PingFang SC\", \"Helvetica Neue\", \"Microsoft YaHei\", sans-serif;\n  --aether-font-mono: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, \"PingFang SC\", monospace;\n  font-family: var(--aether-font-ui);\n  -webkit-font-smoothing: auto;\n  -moz-osx-font-smoothing: auto;\n  font-synthesis: none;\n}\n\n*, *::before, *::after { box-sizing: border-box; }\n[hidden] { display: none !important; }\nbutton, input, select, textarea { font-family: inherit; }\nbutton { -webkit-tap-highlight-color: transparent; }\n\n.aether-ico {\n  width: 18px;\n  height: 18px;\n  flex: 0 0 auto;\n  display: inline-block;\n  vertical-align: middle;\n}\n\n/* ---------- Console Window Shell ---------- */\n.aether-console {\n  position: fixed;\n  z-index: 2147483646;\n  display: grid;\n  grid-template-columns: 72px minmax(0, 1fr);\n  grid-template-rows: var(--aether-header-height,64px) minmax(0, 1fr);\n  border-radius: 28px;\n  overflow: hidden;\n  pointer-events: auto;\n  color: var(--aether-text);\n  background: var(--aether-shell-bg);\n  font-size: 13px;\n  font-weight: 450;\n  line-height: 1.55;\n  box-shadow:\n    0 42px 104px -26px rgba(15, 23, 42, .42),\n    0 14px 32px -12px rgba(15, 23, 42, .20),\n    0 0 0 1px var(--aether-hairline),\n    inset 0 1px 0 rgba(255, 255, 255, .42);\n  transition: box-shadow .28s ease, border-radius .28s ease;\n}\n\n.aether-console[data-theme=\"dark\"] {\n  box-shadow:\n    0 48px 116px -26px rgba(0, 0, 0, .78),\n    0 14px 34px -12px rgba(0, 0, 0, .54),\n    0 0 0 1px rgba(255, 255, 255, .10),\n    inset 0 1px 0 rgba(255, 255, 255, .10);\n}\n\n.aether-console.is-dragging,\n.aether-console.is-resizing {\n  cursor: var(--aether-resize-cursor, grabbing);\n  --aether-rail-blur: 8px;\n  user-select: none;\n}\n\n.aether-console.layout-transition {\n  overflow: hidden !important;\n  contain: layout paint;\n  transition:\n    left 340ms cubic-bezier(.22, 1, .36, 1),\n    top 340ms cubic-bezier(.22, 1, .36, 1),\n    width 340ms cubic-bezier(.22, 1, .36, 1),\n    height 340ms cubic-bezier(.22, 1, .36, 1),\n    box-shadow .28s ease,\n    border-radius .28s ease;\n}\n\n.aether-console.layout-transition .aether-content {\n  overflow: hidden !important;\n}\n\n.aether-console.is-hidden {\n  display: none;\n}\n\n/* ---------- Hover-Only Zero-Reflow Icon Rail ---------- */\n.aether-rail {\n  position: absolute;\n  isolation: isolate;\n  top: 8px;\n  bottom: 8px;\n  left: 8px;\n  width: 60px;\n  z-index: 26;\n  display: flex;\n  flex-direction: column;\n  padding: 16px 8px;\n  border-radius: 24px;\n  background: transparent;\n  overflow: hidden;\n  transition: width 420ms cubic-bezier(.25,.65,.25,1);\n}\n.aether-console:not(.minimized):not(.portrait) .aether-rail::before {\n  content: \"\";\n  position: absolute;\n  inset: 0;\n  z-index: -1;\n  border-radius: inherit;\n  pointer-events: none;\n  background: var(--aether-rail-flyout-bg);\n  box-shadow: var(--aether-menu-shadow);\n  opacity: 0;\n  backdrop-filter: none;\n  -webkit-backdrop-filter: none;\n  transition: opacity 420ms cubic-bezier(.25,.65,.25,1),\n    backdrop-filter 0s linear 420ms, -webkit-backdrop-filter 0s linear 420ms;\n}\n.aether-console:not(.minimized):not(.portrait):not(.is-resizing,.layout-transition) .aether-rail:hover {\n  width: 232px;\n  transition: width 460ms cubic-bezier(.25,.65,.25,1);\n}\n.aether-console:not(.minimized):not(.portrait):not(.is-resizing,.layout-transition) .aether-rail:hover::before {\n  opacity: 1;\n  backdrop-filter: blur(20px) saturate(150%);\n  -webkit-backdrop-filter: blur(20px) saturate(150%);\n  transition: opacity 360ms ease, backdrop-filter 0s, -webkit-backdrop-filter 0s;\n}\n.aether-console:is(.is-resizing,.layout-transition) .aether-rail::before {\n  opacity: 0;\n  backdrop-filter: none;\n  -webkit-backdrop-filter: none;\n  transition: none;\n}\n\n.aether-brand {\n  display: flex;\n  align-items: center;\n  gap: 11px;\n  width: 100%;\n  padding: 4px;\n  margin-bottom: 20px;\n  flex: 0 0 54px;\n  border: 0;\n  border-radius: 15px;\n  background: transparent;\n  color: var(--aether-text);\n  cursor: pointer;\n  text-align: left;\n  white-space: nowrap;\n}\n\n.aether-brand-mark {\n  flex: 0 0 36px;\n  width: 36px;\n  height: 36px;\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  border-radius: 13px;\n  background: var(--aether-primary-grad);\n  color: var(--aether-primary-ink, #ffffff);\n  box-shadow:\n    0 3px 8px -2px rgba(79, 134, 247, .38),\n    0 1px 2px rgba(15, 23, 42, .14),\n    inset 0 1px 1px rgba(255, 255, 255, .52),\n    inset 0 -2px 3px rgba(30, 58, 138, .22);\n}\n\n.aether-brand-text {\n  display: flex;\n  flex-direction: column;\n  min-width: 0;\n  opacity: 0;\n  transform: translateX(-4px);\n  transition: opacity 300ms cubic-bezier(.25,.65,.25,1), transform 340ms cubic-bezier(.25,.65,.25,1);\n}\n\n.aether-console:not(.minimized):not(.portrait):not(.is-resizing, .layout-transition) .aether-rail:hover .aether-brand-text,\n.aether-console.menu-open .aether-brand-text {\n  opacity: 1;\n  transform: translateX(0);\n  transition: opacity 320ms ease 85ms, transform 360ms cubic-bezier(.25,.65,.25,1) 85ms;\n}\n\n.aether-brand-eyebrow {\n  font-size: 10px;\n  font-weight: 650;\n  letter-spacing: .05em;\n  text-transform: uppercase;\n  color: var(--aether-muted);\n  line-height: 1.2;\n}\n\n.aether-brand-name {\n  font-size: 15px;\n  font-weight: 700;\n  letter-spacing: -.02em;\n  color: var(--aether-text);\n  line-height: 1.25;\n}\n\n.aether-nav {\n  position: relative;\n  display: flex;\n  flex-direction: column;\n  gap: 5px;\n  flex: 1 1 auto;\n  overflow-y: auto;\n  scrollbar-width: none;\n}\n.aether-nav::-webkit-scrollbar { display: none; }\n\n.aether-nav-slider {\n  position: absolute;\n  left: 0;\n  right: 0;\n  top: 0;\n  height: 40px;\n  border-radius: 14px;\n  background: var(--aether-btn-bg);\n  box-shadow: 0 4px 20px 2px var(--aether-accent-soft),\n    0 2px 8px 0 rgba(15, 23, 42, .05),\n    inset 0 1px 1px rgba(255, 255, 255, .95);\n  pointer-events: none;\n  opacity: 0;\n  transition:\n    transform 360ms cubic-bezier(.22, 1, .36, 1),\n    height 260ms cubic-bezier(.22, 1, .36, 1),\n    opacity 180ms ease;\n}\n\n.aether-nav-item {\n  position: relative;\n  z-index: 1;\n  display: flex;\n  align-items: center;\n  gap: 12px;\n  width: 100%;\n  min-height: 40px;\n  padding: 10px 12px;\n  overflow: hidden;\n  border: 0;\n  border-radius: 14px;\n  background: transparent;\n  color: var(--aether-muted);\n  font-size: 13px;\n  font-weight: 550;\n  cursor: pointer;\n  white-space: nowrap;\n  text-align: left;\n  transition: background 160ms ease, color 160ms ease, box-shadow 160ms ease;\n}\n\n.aether-nav-item:hover {\n  background: var(--aether-btn-bg);\n  color: var(--aether-text);\n  box-shadow: var(--aether-btn-shadow);\n}\n\n.aether-nav-item.active {\n  color: var(--aether-accent);\n}\n\n.aether-nav-item.active .aether-ico {\n  color: var(--aether-accent);\n}\n\n.aether-nav-label {\n  opacity: 0;\n  transform: translateX(-4px);\n  transition: opacity 300ms cubic-bezier(.25,.65,.25,1), transform 340ms cubic-bezier(.25,.65,.25,1);\n  overflow: hidden;\n  text-overflow: ellipsis;\n}\n\n.aether-console:not(.minimized):not(.portrait):not(.is-resizing, .layout-transition) .aether-rail:hover .aether-nav-label,\n.aether-console.menu-open .aether-nav-label {\n  opacity: 1;\n  transform: translateX(0);\n  transition: opacity 320ms ease 85ms, transform 360ms cubic-bezier(.25,.65,.25,1) 85ms;\n}\n\n.aether-rail-foot {\n  margin-top: auto;\n  padding: 10px 6px 2px;\n  border-top: 1px solid var(--aether-hairline);\n  font-size: 10.5px;\n  color: var(--aether-muted-2);\n  white-space: nowrap;\n  opacity: 0;\n  transition: opacity 300ms cubic-bezier(.25,.65,.25,1);\n}\n\n.aether-console:not(.minimized):not(.portrait):not(.is-resizing, .layout-transition) .aether-rail:hover .aether-rail-foot,\n.aether-console.menu-open .aether-rail-foot {\n  opacity: 1;\n  transition: opacity 320ms ease 85ms;\n}\n\n.aether-rail-status {\n  display: flex;\n  align-items: center;\n  gap: 6px;\n  color: var(--aether-muted);\n  margin-bottom: 4px;\n}\n\n.aether-dot-live {\n  width: 7px;\n  height: 7px;\n  border-radius: 50%;\n  background: #22c55e;\n  box-shadow: 0 0 8px rgba(34, 197, 94, .65);\n}\n\n/* ---------- Portrait Drawer Mode ---------- */\n.aether-console.portrait {\n  grid-template-columns: minmax(0, 1fr);\n}\n\n.aether-console.portrait .aether-rail {\n  width: 232px;\n  padding: 16px 8px;\n  background: var(--aether-rail-flyout-bg);\n  backdrop-filter: none;\n  -webkit-backdrop-filter: none;\n  box-shadow: var(--aether-menu-shadow);\n  transform: translateX(calc(-100% - 24px));\n  opacity: 0;\n  visibility: hidden;\n  pointer-events: none;\n  transition:\n    transform 420ms cubic-bezier(.25,.65,.25,1),\n    opacity 300ms ease,\n    visibility 0s linear 420ms, backdrop-filter 0s linear 420ms, -webkit-backdrop-filter 0s linear 420ms;\n}\n\n.aether-console.portrait.menu-open:not(.is-resizing,.layout-transition) .aether-rail {\n  backdrop-filter: blur(20px) saturate(150%);\n  -webkit-backdrop-filter: blur(20px) saturate(150%);\n  transform: translateX(0);\n  opacity: 1;\n  visibility: visible;\n  pointer-events: auto;\n  transition:\n    transform 460ms cubic-bezier(.25,.65,.25,1),\n    opacity 320ms ease,\n    visibility 0s, backdrop-filter 0s, -webkit-backdrop-filter 0s;\n}\n\n.aether-console.portrait .aether-brand-text,\n.aether-console.portrait .aether-nav-label,\n.aether-console.portrait .aether-rail-foot {\n  opacity: 1;\n  transform: none;\n}\n\n/* Suppress rail transition & text during layout/resize transitions to prevent left-edge flash */\n.aether-console:is(.is-resizing, .layout-transition) .aether-rail {\n  transition: none !important;\n  pointer-events: none !important;\n  overflow: hidden !important;\n}\n\n.aether-console:is(.is-resizing, .layout-transition).portrait .aether-rail {\n  visibility: hidden !important;\n  opacity: 0 !important;\n}\n\n.aether-console:is(.is-resizing, .layout-transition):not(.portrait):not(.minimized) .aether-rail {\n  width: 60px !important;\n}\n\n.aether-console:is(.is-resizing, .layout-transition):not(.portrait) .aether-rail :is(.aether-brand-text, .aether-nav-label, .aether-rail-foot) {\n  display: none !important;\n}\n\n.aether-console:is(.is-resizing, .layout-transition):not(.portrait) .aether-rail .aether-nav-item {\n  width: 48px !important;\n  transition: none !important;\n}\n\n.aether-menu-backdrop {\n  position: absolute;\n  inset: 0;\n  z-index: 25;\n  border: 0;\n  background: transparent;\n  display: none;\n}\n\n.aether-console.portrait.menu-open .aether-menu-backdrop {\n  display: block;\n}\n\n/* ---------- Borderless Glass Topbar ---------- */\n.aether-topbar {\n  grid-column: 2;\n  grid-row: 1;\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 12px;\n  padding: 16px 18px 0 14px;\n  cursor: grab;\n  user-select: none;\n  position: relative;\n  z-index: 12;\n}\n\n.aether-console.portrait .aether-topbar {\n  grid-column: 1;\n  padding-left: 14px;\n}\n\n.aether-top-left {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  flex: 1 1 auto;\n  min-width: 0;\n}\n\n.aether-top-right,\n.aether-top-controls {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  flex: 0 0 auto;\n}\n\n.aether-menu-toggle {\n  display: none;\n  flex: 0 0 auto;\n  width: 32px;\n  height: 32px;\n  min-width: 32px;\n  aspect-ratio: 1;\n  border: 0;\n  border-radius: 50%;\n  background: var(--aether-glass-btn);\n  box-shadow: var(--aether-btn-shadow);\n  color: var(--aether-text);\n  align-items: center;\n  justify-content: center;\n  cursor: pointer;\n}\n\n.aether-console.portrait .aether-menu-toggle {\n  display: inline-flex;\n}\n\n.aether-crumb {\n  font-size: 14px;\n  font-weight: 650;\n  letter-spacing: -.015em;\n  color: var(--aether-text);\n  white-space: nowrap;\n  overflow: hidden;\n  text-overflow: ellipsis;\n}\n\n.aether-subtitle {\n  font-size: 11.5px;\n  color: var(--aether-muted-2);\n  white-space: nowrap;\n  overflow: hidden;\n  text-overflow: ellipsis;\n}\n\n.aether-console.portrait .aether-subtitle {\n  display: none !important;\n}\n\n.aether-win-btn {\n  flex: 0 0 auto;\n  width: 31px;\n  height: 31px;\n  min-width: 31px;\n  min-height: 31px;\n  aspect-ratio: 1;\n  padding: 0;\n  border: 0;\n  border-radius: 50%;\n  background: var(--aether-glass-btn);\n  color: var(--aether-muted);\n  box-shadow: var(--aether-glass-shadow);\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  cursor: pointer;\n  transition: background 160ms ease, color 160ms ease, box-shadow 160ms ease;\n}\n\n.aether-win-btn:hover {\n  background: var(--aether-glass-btn-hover);\n  color: var(--aether-text);\n}\n\n.aether-win-btn.close:hover {\n  background: rgba(239, 68, 68, .15);\n  color: #ef4444;\n}\n\n/* ---------- Elevated Content Stage ---------- */\n.aether-stage-wrap {\n  grid-column: 2;\n  grid-row: 2;\n  position: relative;\n  min-height: 0;\n  margin: var(--aether-stage-top,22px) var(--aether-stage-inset,24px) var(--aether-stage-inset,24px) 8px;\n  border-radius: 22px;\n  background: var(--aether-stage-bg);\n  box-shadow: var(--aether-stage-shadow);\n  overflow: visible;\n}\n\n.aether-console.portrait .aether-stage-wrap {\n  grid-column: 1;\n  margin: 22px 16px 16px;\n}\n\n.aether-content {\n  position: relative;\n  border-radius: inherit;\n  width: 100%;\n  height: 100%;\n  padding: var(--aether-page-top,22px) var(--aether-page-padding,26px) 28px;\n  overscroll-behavior: contain;\n  overflow-y: auto;\n  overflow-x: hidden;\n  scrollbar-width: none;\n}\n.aether-content::-webkit-scrollbar { display: none; }\n\n.aether-console .aether-scrollbar {\n  position: absolute;\n  right: -11px;\n  top: 12px;\n  bottom: 12px;\n  width: 11px;\n  z-index: 20;\n  border-radius: 99px;\n  cursor: pointer;\n  user-select: none;\n  touch-action: none;\n  overscroll-behavior: contain;\n  transition: background-color .18s ease;\n}\n.aether-console.portrait .aether-scrollbar { right: -8px; width: 8px; }\n.aether-console .aether-scrollbar[hidden],\n.aether-console:is(.is-hidden, .minimized, .menu-open) .aether-scrollbar {\n  display: none !important;\n}\n.aether-console .aether-scrollbar:hover,\n.aether-console .aether-scrollbar.dragging {\n  background: rgba(112, 134, 170, .10);\n}\n.aether-console[data-theme=\"dark\"] .aether-scrollbar:hover,\n.aether-console[data-theme=\"dark\"] .aether-scrollbar.dragging {\n  background: rgba(186, 206, 242, .09);\n}\n.aether-console .aether-scrollbar-thumb {\n  position: absolute;\n  top: 0;\n  left: 0;\n  right: 0;\n  min-height: 36px;\n  will-change: transform;\n  cursor: grab;\n}\n.aether-console .aether-scrollbar.dragging,\n.aether-console .aether-scrollbar.dragging .aether-scrollbar-thumb {\n  cursor: grabbing;\n}\n.aether-console .aether-scrollbar-thumb::before {\n  content: '';\n  position: absolute;\n  top: 1px;\n  bottom: 1px;\n  left: 3px;\n  right: 3px;\n  border-radius: 99px;\n  background: rgba(78, 100, 138, .34);\n  box-shadow: inset 0 0 0 .5px rgba(255, 255, 255, .42);\n  transition: left .16s ease, right .16s ease, background-color .16s ease, box-shadow .16s ease;\n}\n.aether-console.content-scrolling .aether-scrollbar-thumb::before,\n.aether-console .aether-scrollbar:hover .aether-scrollbar-thumb::before {\n  left: 2px;\n  right: 2px;\n  background: rgba(58, 80, 120, .56);\n  box-shadow: inset 0 0 0 .5px rgba(255, 255, 255, .55), 0 2px 6px rgba(26, 40, 71, .16);\n}\n.aether-console .aether-scrollbar.dragging .aether-scrollbar-thumb::before {\n  left: 1.5px;\n  right: 1.5px;\n  background: rgba(42, 62, 100, .76);\n  box-shadow: inset 0 0 0 .5px rgba(255, 255, 255, .62), 0 2px 8px rgba(26, 40, 71, .24);\n}\n.aether-console[data-theme=\"dark\"] .aether-scrollbar-thumb::before {\n  background: rgba(190, 210, 245, .28);\n  box-shadow: inset 0 0 0 .5px rgba(255, 255, 255, .14);\n}\n.aether-console[data-theme=\"dark\"].content-scrolling .aether-scrollbar-thumb::before,\n.aether-console[data-theme=\"dark\"] .aether-scrollbar:hover .aether-scrollbar-thumb::before {\n  background: rgba(210, 226, 255, .50);\n  box-shadow: inset 0 0 0 .5px rgba(255, 255, 255, .24), 0 2px 6px rgba(0, 0, 0, .32);\n}\n.aether-console[data-theme=\"dark\"] .aether-scrollbar.dragging .aether-scrollbar-thumb::before {\n  background: rgba(228, 239, 255, .72);\n  box-shadow: inset 0 0 0 .5px rgba(255, 255, 255, .34), 0 2px 8px rgba(0, 0, 0, .42);\n}\n.aether-to-top {\n  position: absolute;\n  right: 18px;\n  bottom: 16px;\n  z-index: 22;\n  display: inline-flex;\n  align-items: center;\n  gap: 5px;\n  height: 34px;\n  padding: 0 13px;\n  border: 0;\n  border-radius: 999px;\n  background: var(--aether-rail-flyout-bg);\n  backdrop-filter: blur(16px) saturate(140%);\n  -webkit-backdrop-filter: blur(16px) saturate(140%);\n  color: var(--aether-text);\n  font-size: 11.5px;\n  font-weight: 600;\n  box-shadow: var(--aether-rail-flyout-shadow);\n  cursor: pointer;\n  opacity: 0;\n  transform: translateY(8px);\n  pointer-events: none;\n  transition: opacity 200ms ease, transform 220ms cubic-bezier(.22, 1, .36, 1);\n}\n\n.aether-to-top.visible {\n  opacity: 1;\n  transform: translateY(0);\n  pointer-events: auto;\n}\n\n.aether-page-stage {\n  will-change: transform, opacity;\n}\n\n.aether-handoff-clip {\n  position: absolute;\n  overflow: hidden;\n  pointer-events: none;\n  z-index: 1;\n  will-change: transform, opacity;\n}\n\n.aether-handoff-body {\n  position: absolute;\n}\n\n/* ---------- 5-Edge Resize Handles (Left / Right / Top / Bottom / SE) ---------- */\n.aether-resize-left,\n.aether-resize-right {\n  position: absolute;\n  top: 18px;\n  bottom: 18px;\n  width: 8px;\n  cursor: ew-resize;\n  z-index: 30;\n}\n.aether-resize-left { left: 0; }\n.aether-resize-right { right: 0; }\n\n.aether-resize-top,\n.aether-resize-bottom {\n  position: absolute;\n  left: 18px;\n  right: 18px;\n  height: 8px;\n  cursor: ns-resize;\n  z-index: 30;\n}\n.aether-resize-top { top: 0; }\n.aether-resize-bottom { bottom: 0; }\n\n.aether-resize-se, .aether-resize-nw, .aether-resize-ne, .aether-resize-sw {\n  position: absolute;\n  touch-action: none;\n  width: 18px;\n  height: 18px;\n  cursor: nwse-resize;\n  z-index: 32;\n}\n\n.aether-resize-se { right: 0; bottom: 0; }\n.aether-resize-nw { left: 0; top: 0; }\n.aether-resize-ne { right: 0; top: 0; cursor: nesw-resize; }\n.aether-resize-sw { left: 0; bottom: 0; cursor: nesw-resize; }\n.aether-resize-left, .aether-resize-right, .aether-resize-top, .aether-resize-bottom { touch-action: none; }\n\n@media (prefers-reduced-motion: reduce) {\n  .aether-rail,\n  .aether-brand-text,\n  .aether-nav-label,\n  .aether-console {\n    transition: none !important;\n  }\n}\n\n/* Stable rail geometry; blur is gated by visibility rather than motion. */\n.aether-console:not(.portrait):not(.minimized) .aether-brand { height: 54px; min-height: 54px; flex-shrink: 0; border-radius: 16px; }\n.aether-console:not(.portrait):not(.minimized) .aether-nav-item { height: 43px; flex-shrink: 0; }\n.aether-brand:hover { background: var(--aether-btn-bg); box-shadow: var(--aether-btn-shadow); }\n.aether-nav-slider { transition-duration: 500ms,260ms,180ms; }\n.aether-nav-branch { width:100%; flex-shrink:0; }\n.aether-nav-branch summary { list-style:none; }\n.aether-nav-branch summary::-webkit-details-marker { display:none; }\n.aether-nav-branch[open] > summary { color:var(--aether-text); }\n\n.aether-console.portrait { --aether-page-top:18px; --aether-page-padding:18px; }\n\n/* Match LaiKe active-pill material and keep its shadow outside the icon lane. */\n.aether-nav-slider { left: 12px; right: 12px; border-radius: 16px; }\n.aether-console[data-theme=\"dark\"] .aether-nav-slider {\n  box-shadow: 0 4px 22px 2px var(--aether-accent-glow),\n    0 2px 10px 0 rgba(0,0,0,.42), inset 0 1px 0 rgba(255,255,255,.14);\n}\n.aether-nav {\n  padding: 16px 10px 18px;\n  margin: -10px -10px 0;\n  overflow-anchor: none;\n  overflow-x: hidden;\n}\n.aether-console:not(.portrait):not(.minimized) .aether-rail { overflow: visible; }\n.aether-console:not(.portrait):not(.minimized) .aether-rail:not(:hover) .aether-nav {\n  overflow: visible;\n}\n.aether-nav-branch-body { overflow: hidden; padding-left: 12px; }\n.aether-nav-branch-body > .aether-nav-item, .aether-nav-branch-body > .aether-nav-branch { margin-top: 5px; }\n.aether-console:not(.portrait):not(.minimized) .aether-rail :is(.aether-brand-text,.aether-nav-label,.aether-rail-foot) {\n  white-space: nowrap;\n}\n.aether-console:not(.portrait):not(.minimized) .aether-rail .aether-nav-item .aether-ico {\n  flex: 0 0 20px;\n}\n.aether-rail-foot { flex-shrink: 0; }\n@media (prefers-reduced-motion: reduce) {\n  .aether-rail::before, .aether-rail-foot { transition: none !important; }\n}\n.aether-console:not(.portrait):not(.minimized) .aether-rail:not(:hover) .aether-brand { overflow: visible; }\n.aether-nav-item.active:hover { background: transparent; box-shadow: none; color: var(--aether-accent); }\n.aether-nav-item[data-aether-pressed], .aether-win-btn[data-aether-pressed], .aether-brand[data-aether-pressed] {\n  scale: .94;\n  box-shadow: none;\n}\n.aether-nav-item:not(.active)[data-aether-pressed] {\n  background: var(--aether-btn-bg);\n  box-shadow: var(--aether-btn-shadow);\n  color: var(--aether-text);\n}\n.aether-nav-item.active[data-aether-pressed] { background: transparent; }\n\n/* Retain LaiKe's four-layer brand relief with warm shadows for Amber. */\n.aether-console[data-aether-theme=\"amber\"] .aether-brand-mark {\n  box-shadow:\n    0 3px 8px -2px rgba(230, 165, 109, .38),\n    0 1px 2px rgba(89, 67, 50, .14),\n    inset 0 1px 1px rgba(255, 255, 255, .52),\n    inset 0 -2px 3px rgba(89, 67, 50, .22);\n}\n\n.aether-console {\n  --aether-menu-shadow: 0 8px 20px -8px rgba(15,28,56,.14),\n    0 2px 6px -2px rgba(15,23,42,.06), 0 0 0 1px rgba(255,255,255,.75),\n    inset 0 1px 1px rgba(255,255,255,.92);\n}\n.aether-console[data-theme=\"dark\"] {\n  --aether-menu-shadow: 0 8px 22px -8px rgba(0,0,0,.45),\n    0 2px 7px -2px rgba(0,0,0,.22), 0 0 0 1px rgba(255,255,255,.10),\n    inset 0 1px 0 rgba(255,255,255,.12);\n}\n\n\n/* ==========================================================================\n   Aether UI · Neumorphic Components (Aether Surface)\n   Sculpted cards, tactile buttons, inset inputs, 3D checkboxes, elastic\n   switches, status pills, progress bars, live logs, and floating toasts.\n   ========================================================================== */\n\n.aether-page-head {\n  margin-bottom: 20px;\n}\n\n.aether-eyebrow {\n  display: inline-flex;\n  align-items: center;\n  gap: 6px;\n  font-size: 11px;\n  font-weight: 650;\n  letter-spacing: .05em;\n  text-transform: uppercase;\n  color: var(--aether-accent);\n  margin-bottom: 4px;\n}\n\n.aether-page-head h1 {\n  margin: 0;\n  font-size: 22px;\n  font-weight: 700;\n  letter-spacing: -.03em;\n  line-height: 1.3;\n  color: var(--aether-text);\n}\n\n.aether-page-head p {\n  margin: 6px 0 0;\n  font-size: 12.5px;\n  color: var(--aether-muted);\n  line-height: 1.65;\n}\n\n.aether-grid {\n  display: grid;\n  grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));\n  gap: 14px;\n}\n\n.aether-row {\n  display: flex;\n  flex-wrap: wrap;\n  align-items: center;\n  gap: 10px;\n}\n\n/* ---------- Sculpted Neumorphic Card ---------- */\n.aether-card {\n  position: relative;\n  padding: 18px 20px;\n  border-radius: 20px;\n  background: var(--aether-card-bg);\n  box-shadow: var(--aether-card-shadow);\n  transition: box-shadow 200ms ease, transform 200ms ease;\n}\n\n.aether-card.elevated {\n  background: var(--aether-card-elevated);\n}\n\n.aether-card.interactive:hover {\n  box-shadow: var(--aether-card-shadow-hover);\n  transform: translateY(-1px);\n}\n\n.aether-card-title {\n  margin: 0 0 4px;\n  font-size: 14px;\n  font-weight: 650;\n  color: var(--aether-text);\n}\n\n.aether-card-sub {\n  margin: 0 0 14px;\n  font-size: 12px;\n  color: var(--aether-muted-2);\n  line-height: 1.6;\n}\n\n/* ---------- Tactile Neumorphic Buttons ---------- */\n.aether-btn {\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  gap: 7px;\n  min-height: 36px;\n  padding: 0 15px;\n  border: 0;\n  border-radius: 13px;\n  background: var(--aether-btn-bg);\n  color: var(--aether-text);\n  font-size: 12.5px;\n  font-weight: 600;\n  box-shadow: var(--aether-btn-shadow);\n  cursor: pointer;\n  user-select: none;\n  transition: background 160ms ease, box-shadow 160ms ease, opacity 160ms ease;\n}\n\n.aether-btn:hover:not(:disabled) {\n  box-shadow: var(--aether-card-shadow-hover);\n}\n\n.aether-btn[data-aether-pressed] {\n  scale: 0.94;\n}\n\n.aether-btn.primary {\n  background: var(--aether-primary-grad);\n  color: var(--aether-primary-ink, #ffffff);\n  box-shadow: var(--aether-primary-shadow);\n}\n\n.aether-btn.primary:hover:not(:disabled) {\n  background: var(--aether-primary-grad-hover);\n}\n\n.aether-btn.ghost {\n  background: var(--aether-accent-soft);\n  color: var(--aether-accent);\n  box-shadow: none;\n}\n\n.aether-btn.danger {\n  background: linear-gradient(135deg, #f43f5e 0%, #e11d48 100%);\n  color: #ffffff;\n  box-shadow: 0 8px 18px -6px rgba(225, 29, 72, .45), inset 0 1px 1px rgba(255, 255, 255, .36);\n}\n\n.aether-btn.sm {\n  min-height: 30px;\n  padding: 0 11px;\n  border-radius: 10px;\n  font-size: 11.5px;\n}\n\n.aether-btn:disabled {\n  opacity: .45;\n  cursor: not-allowed;\n}\n\n/* ---------- Recessed Tactile Inputs ---------- */\n.aether-field {\n  display: flex;\n  flex-direction: column;\n  gap: 6px;\n  margin-bottom: 12px;\n}\n\n.aether-label {\n  font-size: 12px;\n  font-weight: 600;\n  color: var(--aether-muted);\n}\n\n.aether-input,\n.aether-select,\n.aether-textarea {\n  width: 100%;\n  padding: 9px 13px;\n  border: 1px solid var(--aether-hairline);\n  border-radius: 12px;\n  background: var(--aether-input-bg);\n  color: var(--aether-text);\n  font-size: 12.5px;\n  box-shadow: var(--aether-input-shadow);\n  outline: none;\n  transition: border-color 160ms ease, box-shadow 160ms ease;\n}\n\n.aether-input:focus,\n.aether-select:focus,\n.aether-textarea:focus {\n  border-color: var(--aether-accent);\n  box-shadow: 0 0 0 3px var(--aether-accent-soft), var(--aether-input-shadow);\n}\n\n.aether-input::placeholder,\n.aether-textarea::placeholder {\n  color: var(--aether-muted-2);\n}\n\n/* ---------- 3D Neumorphic Switch ---------- */\n.aether-switch {\n  position: relative;\n  display: inline-flex;\n  align-items: center;\n  gap: 10px;\n  cursor: pointer;\n  user-select: none;\n  font-size: 12.5px;\n  color: var(--aether-text);\n}\n\n.aether-switch input {\n  position: absolute;\n  opacity: 0;\n  width: 1px;\n  height: 1px;\n}\n\n.aether-switch-track {\n  position: relative;\n  width: 44px;\n  height: 24px;\n  border-radius: 999px;\n  background: var(--aether-surface-hover);\n  box-shadow: var(--aether-input-shadow);\n  transition: background 200ms ease, box-shadow 200ms ease;\n}\n\n.aether-switch-knob {\n  position: absolute;\n  top: 3px;\n  left: 3px;\n  width: 18px;\n  height: 18px;\n  border-radius: 50%;\n  background: #ffffff;\n  box-shadow: 0 2px 6px rgba(15, 23, 42, .22), inset 0 1px 1px #ffffff;\n  transition: transform 180ms cubic-bezier(.22, 1, .36, 1);\n}\n\n.aether-switch input:checked + .aether-switch-track {\n  background: var(--aether-primary-grad);\n  box-shadow: var(--aether-primary-shadow);\n}\n\n.aether-switch input:checked + .aether-switch-track .aether-switch-knob {\n  transform: translateX(20px);\n}\n\n/* ---------- 3D Neumorphic Checkbox ---------- */\n.aether-check {\n  display: inline-flex;\n  align-items: center;\n  gap: 8px;\n  cursor: pointer;\n  user-select: none;\n  font-size: 12.5px;\n  color: var(--aether-text);\n}\n\n/* Same sculpted material as LaiKe: inset face, contact shadow, soft rim. */\n.aether-console input[type=\"checkbox\"]:not(.aether-switch input),\n.aether-check input[type=\"checkbox\"] {\n  appearance: none;\n  -webkit-appearance: none;\n  box-sizing: border-box;\n  width: 18px;\n  height: 18px;\n  flex: 0 0 18px;\n  margin: 0;\n  padding: 0;\n  border-radius: 7px;\n  border: 0;\n  background: var(--aether-btn-bg);\n  box-shadow:\n    inset 0 2px 4px rgba(15, 23, 42, .14),\n    0 2px 6px -2px var(--aether-shadow-tint),\n    0 0 0 1px var(--aether-line);\n  display: inline-grid;\n  place-items: center;\n  cursor: pointer;\n  vertical-align: middle;\n  transition: background 160ms ease, box-shadow 160ms ease, transform 140ms ease;\n}\n\n.aether-console[data-theme=\"dark\"] input[type=\"checkbox\"]:not(.aether-switch input) {\n  box-shadow:\n    inset 0 2px 5px rgba(0, 0, 0, .58),\n    0 2px 6px -2px rgba(0, 0, 0, .48),\n    0 0 0 1px rgba(255, 255, 255, .10);\n}\n\n.aether-console input[type=\"checkbox\"]:not(.aether-switch input)::after,\n.aether-check input[type=\"checkbox\"]::after {\n  content: \"\";\n  width: 12px;\n  height: 12px;\n  background: var(--aether-primary-ink, #ffffff);\n  clip-path: polygon(8% 48%, 22% 34%, 43% 55%, 78% 20%, 92% 34%, 43% 83%);\n  transform: scale(0);\n  transition: transform 150ms cubic-bezier(.34, 1.56, .64, 1);\n}\n\n@keyframes aether-checkbox-pop {\n  0% { transform: scale(.8); }\n  62% { transform: scale(1.13); }\n  82% { transform: scale(.98); }\n  100% { transform: scale(1); }\n}\n\n.aether-console input[type=\"checkbox\"]:not(.aether-switch input):checked,\n.aether-console[data-theme=\"dark\"] input[type=\"checkbox\"]:not(.aether-switch input):checked,\n.aether-check input[type=\"checkbox\"]:checked {\n  background: var(--aether-primary-grad);\n  box-shadow:\n    0 4px 10px -3px var(--aether-accent-glow),\n    inset 0 1px 1px rgba(255, 255, 255, .40);\n  animation: aether-checkbox-pop 300ms both;\n}\n\n.aether-console input[type=\"checkbox\"]:not(.aether-switch input):checked::after,\n.aether-check input[type=\"checkbox\"]:checked::after {\n  transform: scale(1);\n}\n\n.aether-console input[type=\"checkbox\"]:not(.aether-switch input):focus-visible,\n.aether-check input[type=\"checkbox\"]:focus-visible {\n  outline: 2px solid var(--aether-accent);\n  outline-offset: 3px;\n}\n\n@media (prefers-reduced-motion: reduce) {\n  .aether-console input[type=\"checkbox\"]:not(.aether-switch input),\n  .aether-console input[type=\"checkbox\"]:not(.aether-switch input)::after,\n  .aether-check input[type=\"checkbox\"],\n  .aether-check input[type=\"checkbox\"]::after {\n    animation: none !important;\n    transition: none !important;\n  }\n}\n\n/* ---------- Segmented Theme / Mode Switcher ---------- */\n.aether-segment {\n  display: inline-flex;\n  padding: 3px;\n  border-radius: 13px;\n  background: var(--aether-surface-hover);\n  box-shadow: var(--aether-input-shadow);\n  gap: 3px;\n}\n\n.aether-segment-btn {\n  padding: 6px 12px;\n  border: 0;\n  border-radius: 10px;\n  background: transparent;\n  color: var(--aether-muted);\n  font-size: 12px;\n  font-weight: 600;\n  cursor: pointer;\n  transition: background 160ms ease, color 160ms ease, box-shadow 160ms ease;\n}\n\n.aether-segment-btn.active {\n  background: var(--aether-card-elevated);\n  color: var(--aether-text);\n  box-shadow: var(--aether-btn-shadow);\n}\n\n/* ---------- Status Pill & Progress ---------- */\n.aether-pill {\n  flex: 0 0 auto;\n  display: inline-flex;\n  align-items: center;\n  gap: 6px;\n  padding: 4px 10px;\n  border-radius: 999px;\n  font-size: 11px;\n  font-weight: 650;\n  color: var(--aether-muted);\n  background: var(--aether-glass-btn);\n  box-shadow: var(--aether-glass-shadow);\n  white-space: nowrap;\n}\n\n.aether-pill-dot {\n  width: 7px;\n  height: 7px;\n  border-radius: 50%;\n  background: var(--aether-accent);\n}\n\n.aether-progress {\n  width: 100%;\n  height: 7px;\n  border-radius: 999px;\n  background: var(--aether-surface-hover);\n  box-shadow: var(--aether-input-shadow);\n  overflow: hidden;\n}\n\n.aether-progress-bar {\n  height: 100%;\n  border-radius: 999px;\n  background: var(--aether-primary-grad);\n  transition: width 260ms cubic-bezier(.22, 1, .36, 1);\n}\n\n/* ---------- Stat Chip ---------- */\n.aether-stat {\n  display: flex;\n  flex-direction: column;\n  gap: 4px;\n  padding: 14px 16px;\n  border-radius: 16px;\n  background: var(--aether-card-elevated);\n  box-shadow: var(--aether-card-shadow);\n}\n\n.aether-stat-label {\n  font-size: 11px;\n  font-weight: 600;\n  color: var(--aether-muted-2);\n}\n\n.aether-stat-value {\n  font-size: 22px;\n  font-weight: 700;\n  letter-spacing: -.03em;\n  font-variant-numeric: tabular-nums;\n  color: var(--aether-text);\n}\n\n/* ---------- Log Viewer ---------- */\n.aether-log {\n  margin: 0;\n  padding: 14px 16px;\n  border-radius: 16px;\n  background: var(--aether-log-bg);\n  color: var(--aether-log-text);\n  font-family: var(--aether-font-mono);\n  font-size: 11.5px;\n  line-height: 1.75;\n  max-height: 200px;\n  overflow-y: auto;\n  white-space: pre-wrap;\n  word-break: break-word;\n}\n\n/* ---------- Floating Toasts ---------- */\n.aether-toasts {\n  position: fixed;\n  top: 18px;\n  right: 18px;\n  z-index: 2147483647;\n  display: flex;\n  flex-direction: column;\n  gap: 8px;\n  pointer-events: none;\n}\n\n.aether-toast {\n  display: inline-flex;\n  align-items: center;\n  gap: 9px;\n  padding: 10px 14px;\n  border-radius: 14px;\n  background: var(--aether-card-elevated);\n  color: var(--aether-text);\n  font-size: 12.5px;\n  font-weight: 550;\n  box-shadow: var(--aether-rail-flyout-shadow);\n  opacity: 0;\n  transform: translateY(-8px) scale(.96);\n  transition: opacity 200ms ease, transform 220ms cubic-bezier(.22, 1, .36, 1);\n  pointer-events: auto;\n}\n\n.aether-toast.in {\n  opacity: 1;\n  transform: translateY(0) scale(1);\n}\n\n.aether-toast-glyph {\n  width: 20px;\n  height: 20px;\n  border-radius: 50%;\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  font-size: 11px;\n  font-weight: 700;\n  color: var(--aether-primary-ink, #ffffff);\n  background: var(--aether-primary-grad);\n}\n\n.aether-toast.success .aether-toast-glyph {\n  color: #ffffff;\n  background: linear-gradient(135deg, #22c55e, #10b981);\n}\n\n.aether-toast.error .aether-toast-glyph {\n  color: #ffffff;\n  background: linear-gradient(135deg, #f43f5e, #e11d48);\n}\n\n/* ---------- Smooth Accordion Details ---------- */\n.aether-details {\n  border-radius: 16px;\n  background: var(--aether-card-bg);\n  box-shadow: var(--aether-card-shadow);\n  overflow: hidden;\n}\n\n.aether-details > summary {\n  list-style: none;\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  padding: 13px 16px;\n  font-size: 13px;\n  font-weight: 650;\n  color: var(--aether-text);\n  cursor: pointer;\n  user-select: none;\n}\n\n.aether-details > summary::-webkit-details-marker { display: none; }\n\n.aether-details-chevron {\n  transition: transform 220ms cubic-bezier(.22, 1, .36, 1);\n  color: var(--aether-muted);\n}\n\n.aether-details[open] > summary .aether-details-chevron {\n  transform: rotate(90deg);\n}\n\n.aether-details-body {\n  padding: 0 16px 14px;\n  font-size: 12.5px;\n  color: var(--aether-muted);\n  line-height: 1.65;\n}\n\n.aether-virtual-queue,.aether-incremental-log { max-height: 240px; overflow:auto; border-radius:12px; background:var(--aether-input-bg); }\n.aether-queue-row { box-sizing:border-box; display:flex; align-items:center; padding:0 12px; overflow:hidden; border-bottom:1px solid var(--aether-line); }\n.aether-log-row { padding:4px 10px; font-family:monospace; overflow-wrap:anywhere; }\n.aether-log-row[data-level=\"error\"] {color:#dc2626}\n.aether-log-row[data-level=\"success\"] {color:#15945a}\n.aether-log-row[data-level=\"warning\"] {color:#b7791f}\n.aether-calendar { display:grid; gap:8px; width:100%; max-width:340px; }\n.aether-calendar-grid { display:grid; grid-template-columns:repeat(7,minmax(0,1fr)); text-align:center; gap:2px 0; }\n.aether-calendar-day { border:0; background:transparent; color:var(--aether-text); min-height:32px; cursor:pointer; }\n.aether-calendar-day:hover,.aether-calendar-day.in-range { background:var(--aether-btn-bg); }\n.aether-calendar-day.endpoint { border-radius:10px; background:var(--aether-primary-grad); color:var(--aether-primary-ink, #fff); }\n\n/* Aether Spring · continuous segmented thumb. */\n.aether-segment.has-slider { position:relative; isolation:isolate; max-width:100%; flex-wrap:wrap; }\n.aether-segment.has-slider > .aether-segment-btn { position:relative; z-index:1; min-height:30px; flex:1 1 auto; background:transparent; box-shadow:none; transition:color 160ms ease; }\n.aether-segment.has-slider:not(.slider-ready) > .aether-segment-btn.active { background:var(--aether-card-elevated); box-shadow:var(--aether-btn-shadow); }\n.aether-segment-slider { position:absolute; z-index:0; left:0; top:0; border-radius:10px; background:var(--aether-card-elevated); box-shadow:var(--aether-btn-shadow); pointer-events:none; opacity:0; }\n.slider-ready > .aether-segment-slider { opacity:1; transition:transform 380ms cubic-bezier(.22,1,.36,1),width 380ms cubic-bezier(.22,1,.36,1),height 380ms cubic-bezier(.22,1,.36,1); }\n@media(prefers-reduced-motion:reduce){.slider-ready > .aether-segment-slider{transition:none;}}\n\n/* Aether Surface · matched calendar material and connected range. */\n.aether-calendar { display:block; max-width:530px; min-width:0; }\n.aether-calendar-panel { padding:14px; background:var(--aether-card-elevated); border:0; border-radius:22px; box-shadow:var(--aether-card-shadow); color:var(--aether-text); }\n.aether-calendar-panel[popover] { position:fixed; margin:0; inset:auto; max-height:calc(100dvh - 16px); overflow:auto; pointer-events:auto; }\n.aether-calendar-trigger { width:100%; text-align:left; cursor:pointer; }\n.aether-calendar-head { display:flex; align-items:center; gap:4px; padding-bottom:8px; border-bottom:1px solid var(--aether-line); }\n.aether-calendar-head strong { flex:1; min-width:0; text-align:center; font-size:13px; color:var(--aether-accent); line-height:1.4; }\n.aether-calendar-nav { border:0; border-radius:9px; background:transparent; color:var(--aether-accent); width:28px; height:30px; cursor:pointer; flex-shrink:0; }\n.aether-calendar-nav:disabled,.aether-calendar-day:disabled { opacity:.42; cursor:default; }\n.aether-calendar-nav:not(:disabled):hover { background:var(--aether-accent-soft); }\n.aether-calendar-body { display:flex; gap:12px; margin-top:8px; }\n.aether-calendar-grid { flex:1; min-width:0; gap:3px 0; }\n.aether-calendar-grid > span { font-size:11px; color:var(--aether-muted); padding:5px 0; }\n.aether-calendar-day { border-radius:9px; min-height:32px; font-size:12px; padding:0; }\n.aether-calendar-day.in-range { border-radius:0; background:var(--aether-accent-soft); }\n.aether-calendar-day.endpoint { background:var(--aether-primary-grad); color:var(--aether-primary-ink, #fff); border-radius:9px; box-shadow:var(--aether-primary-shadow); }\n.aether-calendar-day.range-start:not(.range-end) { border-start-end-radius:0; border-end-end-radius:0; }\n.aether-calendar-day.range-end:not(.range-start) { border-start-start-radius:0; border-end-start-radius:0; }\n.aether-calendar-panel.range-preview .in-range:not(.endpoint) { background:var(--aether-surface-hover); }\n.aether-calendar-day:not(:disabled):hover { box-shadow:inset 0 0 0 1px var(--aether-accent); }\n.aether-calendar-day.outside { background:transparent; }\n.aether-calendar-day.today:not(.endpoint) { color:var(--aether-accent); font-weight:700; }\n.aether-calendar-result { margin-top:10px; color:var(--aether-muted); font-size:12px; text-align:center; }\n.aether-calendar-day:focus-visible,.aether-calendar-nav:focus-visible { outline:2px solid var(--aether-accent); outline-offset:-2px; }\n@media(max-width:460px){.aether-calendar-body{flex-direction:column;}}\n.aether-console.portrait .aether-calendar-panel:not([popover]) .aether-calendar-body { flex-direction:column; }\n.aether-calendar-panel.is-popup:not([popover]) { position:fixed; z-index:100; max-height:calc(100dvh - 16px); overflow:auto; }\n\n/* Shared page rhythm: all modules inherit the same layout contract. */\n.aether-page-stage { display:flex; flex-direction:column; gap:var(--aether-section-gap,14px); }\n.aether-page-stage > :is(h1,p,.aether-page-head,.aether-card,.aether-grid) { margin:0; }\n.aether-page-stage > h1,.aether-page-head h1 { font-size:var(--aether-page-title-size,22px); line-height:1.3; letter-spacing:-.03em; }\n.aether-page-stage > p { color:var(--aether-muted); line-height:1.65; }\n.aether-page-stage .aether-card { display:flex; flex-direction:column; align-items:stretch; gap:var(--aether-field-gap,12px); min-width:0; padding:var(--aether-card-padding,18px 20px); }\n.aether-page-stage .aether-card > :is(h3,p,.aether-row,.aether-segment,.aether-grid,.aether-field) { margin:0; }\n.aether-page-stage .aether-card > :is(.aether-card-title,h3) { font-size:14px; line-height:1.45; }\n.aether-page-stage .aether-card > :is(.aether-segment,.aether-btn) { align-self:flex-start; }\n.aether-grid { grid-template-columns:repeat(auto-fit,minmax(min(240px,100%),1fr)); }\n.aether-console.portrait { --aether-card-padding:14px 16px; }\n.aether-clock,.aether-datetime { min-width:0; width:100%; max-width:530px; }\n.aether-clock-trigger,.aether-calendar-trigger { display:flex; align-items:center; justify-content:space-between; font-variant-numeric:tabular-nums; }\n.aether-clock-trigger::after { content:'◷'; color:var(--aether-muted); font-size:16px; }\n.aether-calendar-trigger::after { content:'▦'; color:var(--aether-muted); margin-inline-start:8px; }\n.aether-clock-panel { position:fixed; z-index:100; margin:0; inset:auto; max-height:calc(100dvh - 16px); overflow:auto; }\n.aether-clock-columns { display:grid; grid-auto-flow:column; grid-auto-columns:minmax(0,1fr); gap:6px; margin-bottom:12px; }\n.aether-clock-columns > div { min-width:0; text-align:center; }\n.aether-clock-columns span { display:block; color:var(--aether-muted); font-size:12px; padding-bottom:6px; }\n.aether-clock-list { position:relative; height:210px; max-height:40dvh; overflow:auto; overscroll-behavior:contain; scrollbar-width:thin; }\n.aether-clock-list button { display:block; width:100%; height:29px; border:0; border-radius:7px; background:transparent; color:var(--aether-text); cursor:pointer; font-variant-numeric:tabular-nums; }\n.aether-clock-list button:hover { background:var(--aether-btn-bg); }\n.aether-clock-list button[aria-pressed=\"true\"] { background:var(--aether-accent-soft); color:var(--aether-accent); font-weight:700; }\n.aether-clock-panel > button { width:100%; }\n.aether-clock-trigger:focus-visible,.aether-calendar-trigger:focus-visible { outline:2px solid var(--aether-accent); outline-offset:-2px; }\n.aether-datetime { display:flex; align-items:center; gap:0; border:1px solid var(--aether-hairline); border-radius:12px; background:var(--aether-input-bg); box-shadow:var(--aether-input-shadow); }\n.aether-datetime > div { flex:1; min-width:0; }\n.aether-datetime > .aether-clock { flex:0 1 42%; border-inline-start:1px solid var(--aether-line); }\n.aether-datetime .aether-input { border:0; box-shadow:none; background:transparent; }\n.aether-datetime .aether-input:focus-visible { outline:2px solid var(--aether-accent); outline-offset:-2px; }\n\n.aether-stack { display:flex; flex-direction:column; gap:var(--aether-field-gap,12px); }\n\n.aether-clock-panel.is-inline { position:relative; padding:0; box-shadow:none; background:transparent; }\n.aether-fused-panel { display:grid; gap:12px; }\n.aether-fused-panel .aether-calendar-panel { padding:0; background:transparent; box-shadow:none; }\n.aether-fused-panel .aether-calendar-result { display:none; }\n.aether-fused-preview { display:grid; grid-template-columns:repeat(2,minmax(0,1fr)); border-block:1px solid var(--aether-line); }\n.aether-fused-side { display:flex; flex-wrap:wrap; justify-content:center; gap:4px 10px; padding:8px; }\n.aether-fused-side + .aether-fused-side { border-inline-start:1px solid var(--aether-line); }\n.aether-fused-part { border:0; background:transparent; color:var(--aether-text); font-variant-numeric:tabular-nums; cursor:pointer; padding:5px; border-radius:8px; }\n.aether-fused-part[aria-pressed=\"true\"] { color:var(--aether-accent); background:var(--aether-accent-soft); }\n.aether-fused-error { color:#dc2626; font-size:12px; }\n.aether-fused-error:empty { display:none; }\n.aether-fused-panel > .aether-btn { justify-self:end; }\n.aether-datetime-range .aether-calendar-trigger { white-space:normal; overflow-wrap:anywhere; }\n\n/* Fused range keeps each calendar/clock in its own half. */\n.aether-fused-panel .aether-calendar-body { display:grid; grid-template-columns:repeat(2,minmax(0,1fr)); align-items:start; }\n.aether-fused-panel .aether-calendar-grid,.aether-fused-clock-side { min-width:0; width:100%; }\n.aether-fused-clock-side .aether-clock-list { height:210px; }\n.aether-fused-clock-side .aether-clock-columns { margin:0; }\n\n\n/* ==========================================================================\n   Aether UI · Aether Aura (AI Thinking Effect + Dynamic Island + Ball)\n   GPU-composited rotating conic-gradient halo, thinking pulse, Dynamic Island\n   minimized pill, and glossy 3D neumorphic floating ball.\n   ========================================================================== */\n\n@keyframes aether-aura-rotate {\n  from { transform: translate(-50%, -50%) rotate(0deg); }\n  to { transform: translate(-50%, -50%) rotate(360deg); }\n}\n\n@keyframes aether-breathe {\n  0%, 100% { transform: scale(1); }\n  45% { transform: scale(1.028); }\n}\n\n@keyframes aether-indeterminate {\n  to { transform: rotate(360deg); }\n}\n\n/* ---------- AI Thinking Aura (Reusable on Cards, Badges, or Inputs) ---------- */\n.aether-thinking {\n  position: relative;\n  isolation: isolate;\n}\n\n.aether-thinking::before {\n  content: \"\";\n  position: absolute;\n  inset: -2px;\n  border-radius: inherit;\n  padding: 2px;\n  background: var(--aether-aura-spectrum);\n  -webkit-mask: linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0);\n  -webkit-mask-composite: xor;\n  mask-composite: exclude;\n  opacity: 0;\n  pointer-events: none;\n  transition: opacity 280ms ease;\n}\n\n.aether-thinking::after {\n  content: \"\";\n  position: absolute;\n  inset: -10px;\n  border-radius: inherit;\n  background: var(--aether-aura-glow);\n  filter: blur(18px);\n  opacity: 0;\n  z-index: -1;\n  pointer-events: none;\n  transition: opacity 320ms ease;\n}\n\n.aether-thinking.is-thinking::before {\n  opacity: .92;\n}\n\n.aether-thinking.is-thinking::after {\n  opacity: .68;\n  animation: aether-breathe 2.6s ease-in-out infinite;\n}\n\n/* ---------- Dynamic Island Minimized Shell ---------- */\n.aether-console.minimized {\n  grid-template-columns: 1fr;\n  grid-template-rows: 54px;\n  width: min(468px, calc(100vw - 16px)) !important;\n  height: 54px !important;\n  border-radius: 27px !important;\n  background: var(--aether-island-bg);\n  cursor: pointer;\n}\n\n.aether-console.minimized .aether-rail,\n.aether-console.minimized .aether-stage-wrap,\n.aether-console.minimized .aether-resize-left,\n.aether-console.minimized .aether-resize-right,\n.aether-console.minimized .aether-resize-top,\n.aether-console.minimized .aether-resize-bottom,\n.aether-console.minimized .aether-resize-se,\n.aether-console.minimized .aether-resize-nw,\n.aether-console.minimized .aether-resize-ne,\n.aether-console.minimized .aether-resize-sw,\n.aether-console.minimized .aether-menu-toggle,\n.aether-console.minimized .aether-subtitle,\n.aether-console.minimized #minBtn,\n.aether-console.minimized #layoutBtn {\n  display: none !important;\n}\n\n.aether-console.minimized .aether-topbar {\n  grid-column: 1;\n  padding: 0 10px 0 12px;\n  gap: 8px;\n  cursor: pointer !important;\n}\n\n.aether-console.minimized .aether-top-left {\n  flex: 1 1 auto;\n  min-width: 0;\n  gap: 8px;\n  overflow: hidden;\n  cursor: pointer !important;\n}\n\n.aether-console.minimized .aether-pill,\n.aether-console.minimized .aether-island-progress {\n  flex: 0 0 auto;\n  cursor: pointer !important;\n}\n\n.aether-console.minimized .aether-crumb {\n  font-size: 13px;\n  font-weight: 650;\n  letter-spacing: -.01em;\n  min-width: 0;\n  overflow: hidden;\n  text-overflow: ellipsis;\n  white-space: nowrap;\n  cursor: pointer !important;\n}\n\n.aether-console.minimized .aether-top-right,\n.aether-console.minimized .aether-top-controls {\n  flex: 0 0 auto;\n  gap: 6px;\n}\n\n.aether-console.minimized .aether-win-btn {\n  width: 28px;\n  height: 28px;\n  min-width: 28px;\n  min-height: 28px;\n  flex: 0 0 28px;\n  aspect-ratio: 1;\n  border-radius: 50%;\n}\n\n.aether-console.island-morphing {\n  transition: none !important;\n  pointer-events: none !important;\n}\n\n.aether-island-morph-shell {\n  position: fixed;\n  z-index: 2147483645;\n  pointer-events: none;\n  overflow: hidden;\n  transform-origin: center center;\n  backface-visibility: hidden;\n  -webkit-backface-visibility: hidden;\n  background: var(--aether-island-bg);\n  box-shadow:\n    0 24px 64px -18px rgba(15, 23, 42, .34),\n    0 8px 22px -8px rgba(15, 23, 42, .16),\n    inset 0 1px 1px rgba(255, 255, 255, .65);\n  will-change: left, top, width, height, border-radius, opacity;\n}\n\n.aether-island-morph-shell.is-expanding {\n  background: var(--aether-shell-bg);\n}\n\n.aether-island-morph-shell[data-theme=\"dark\"] {\n  box-shadow:\n    0 28px 72px -18px rgba(0, 0, 0, .72),\n    0 8px 22px -8px rgba(0, 0, 0, .48),\n    inset 0 1px 0 rgba(255, 255, 255, .14);\n}\n\n/* ---------- Dynamic Island Flowing AI Aura ---------- */\n.aether-island-aura {\n  position: fixed;\n  pointer-events: none;\n  z-index: 2147483644;\n  border-radius: 999px;\n  opacity: 0;\n  transition: opacity 300ms ease;\n}\n\n.aether-island-aura.is-active {\n  opacity: 1;\n}\n\n.aether-island-aura-halo {\n  position: absolute;\n  inset: -8px;\n  border-radius: inherit;\n  overflow: hidden;\n  filter: blur(22px);\n  opacity: .52;\n}\n\n.aether-island-aura-spinner {\n  position: absolute;\n  top: 50%;\n  left: 50%;\n  width: max(1280px, 150%);\n  height: max(1280px, 150%);\n  background: var(--aether-aura-spectrum);\n  animation: aether-aura-rotate 6.4s linear infinite;\n  will-change: transform;\n}\n\n.aether-island-aura-glow {\n  position: absolute;\n  left: 8%;\n  right: 8%;\n  bottom: -12px;\n  height: 24px;\n  border-radius: 999px;\n  background: var(--aether-aura-glow);\n  filter: blur(18px);\n  opacity: .48;\n}\n\n/* ---------- Dynamic Island Progress Ring ---------- */\n.aether-island-progress {\n  position: relative;\n  width: 28px;\n  height: 28px;\n  flex: 0 0 28px;\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  border-radius: 50%;\n  background: var(--aether-glass-btn);\n  box-shadow: var(--aether-glass-shadow);\n}\n\n.aether-island-ring {\n  width: 28px;\n  height: 28px;\n  transform: rotate(-90deg);\n}\n\n.aether-island-progress.indeterminate .aether-island-ring {\n  animation: aether-indeterminate 1.25s linear infinite;\n}\n\n.aether-island-track {\n  fill: none;\n  stroke: var(--aether-line);\n  stroke-width: 2.8;\n}\n\n.aether-island-fill {\n  fill: none;\n  stroke-width: 2.8;\n  stroke-linecap: round;\n  stroke-dasharray: 69.115;\n  stroke-dashoffset: 69.115;\n  transition: stroke-dashoffset .28s cubic-bezier(.22, .8, .2, 1);\n}\n\n.aether-island-pct {\n  position: absolute;\n  inset: 0;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  font-size: 8px;\n  font-weight: 700;\n  font-variant-numeric: tabular-nums;\n  color: var(--aether-text);\n}\n\n/* ---------- 3D Neumorphic Floating Ball ---------- */\n.aether-ball {\n  position: fixed;\n  right: 26px;\n  bottom: 26px;\n  width: 60px;\n  height: 60px;\n  padding: 0;\n  border: 0;\n  border-radius: 50%;\n  background: var(--aether-primary-grad);\n  color: var(--aether-primary-ink, #ffffff);\n  pointer-events: auto;\n  cursor: pointer;\n  display: inline-flex;\n  flex-direction: column;\n  align-items: center;\n  justify-content: center;\n  gap: 1px;\n  box-shadow:\n    var(--aether-primary-shadow),\n    0 14px 32px -8px rgba(15, 23, 42, .38),\n    inset 0 2px 3px rgba(255, 255, 255, .48),\n    inset 0 -4px 8px rgba(15, 23, 42, .22);\n  transition: transform 200ms cubic-bezier(.22, 1, .36, 1), box-shadow 200ms ease;\n  isolation: isolate;\n}\n\n.aether-ball:hover {\n  transform: scale(1.06);\n}\n\n.aether-ball.dragging {\n  cursor: grabbing;\n  transform: scale(1.04);\n  transition: none;\n}\n\n.aether-ball-aura {\n  position: absolute;\n  inset: -6px;\n  border-radius: 50%;\n  overflow: hidden;\n  z-index: -1;\n  filter: blur(8px);\n  opacity: 0;\n  transition: opacity 280ms ease;\n}\n\n.aether-ball.is-thinking .aether-ball-aura {\n  opacity: .9;\n}\n\n.aether-ball-aura-spinner {\n  position: absolute;\n  top: 50%;\n  left: 50%;\n  width: 120px;\n  height: 120px;\n  background: var(--aether-aura-spectrum);\n  animation: aether-aura-rotate 5.6s linear infinite;\n  will-change: transform;\n}\n\n.aether-ball-label {\n  font-size: 10px;\n  font-weight: 700;\n  letter-spacing: .02em;\n  line-height: 1;\n}\n\n/* Pause decorative animations when tab is hidden or reduced motion is preferred */\n.aether-paused .aether-island-aura-spinner,\n.aether-paused .aether-ball-aura-spinner,\n.aether-paused .aether-thinking.is-thinking::after {\n  animation-play-state: paused !important;\n}\n\n@media (prefers-reduced-motion: reduce) {\n  .aether-island-aura-spinner,\n  .aether-ball-aura-spinner,\n  .aether-thinking.is-thinking::after,\n  .aether-island-progress.indeterminate .aether-island-ring {\n    animation: none !important;\n  }\n}\n\n/* Aura is sequenced by the window controller, not competing CSS transitions. */\n.aether-island-aura { transition: none; }\n.aether-island-aura-spinner { width: var(--aether-aura-size,1280px); height: var(--aether-aura-size,1280px); }\n.aether-ball:not(.is-thinking) .aether-ball-aura-spinner { animation: none; will-change: auto; }\n.aether-paused .aether-island-progress.indeterminate .aether-island-ring { animation-play-state: paused; }\n\n.aether-island-aura[data-theme=\"dark\"] .aether-island-aura-halo { opacity:.66; filter:blur(24px); }\n.aether-island-aura.minimized .aether-island-aura-halo { inset:-6px; border-radius:33px; filter:blur(16px); opacity:.62; }\n.aether-island-aura.minimized[data-theme=\"dark\"] .aether-island-aura-halo { opacity:.76; filter:blur(18px); }\n.aether-island-aura[data-theme=\"dark\"] .aether-island-aura-glow { opacity:.64; filter:blur(20px); }\n\n/* LaiKe-style inner progress ring, with an instance-local theme gradient. */\n.aether-ball-ring {\n  position: absolute;\n  inset: 4px;\n  width: calc(100% - 8px);\n  height: calc(100% - 8px);\n  transform: rotate(-90deg);\n  pointer-events: none;\n  z-index: 1;\n}\n.aether-ball-ring circle { fill: none; stroke-width: 3; }\n.aether-ball-track { stroke: rgba(255,255,255,.28); }\n.aether-ball[data-theme=\"dark\"] .aether-ball-track { stroke: rgba(255,255,255,.24); }\n.aether-ball-fill {\n  stroke-linecap: round;\n  stroke-dasharray: 175.92919;\n  stroke-dashoffset: 175.92919;\n  transition: stroke-dashoffset .45s cubic-bezier(.22,.8,.2,1);\n}\n.aether-ball.indeterminate:not([hidden]) .aether-ball-ring {\n  animation: aether-indeterminate 1.25s linear infinite;\n}\n.aether-ball.aether-paused .aether-ball-ring { animation-play-state: paused; }\n@media (prefers-reduced-motion: reduce) {\n  .aether-ball.indeterminate .aether-ball-ring { animation: none; }\n  .aether-ball-fill { transition: none; }\n}\n";

const AETHER_TOKENS_CSS = "/* ==========================================================================\n   Aether UI · Theme Color Tokens (Pure Color Layer)\n   Themes ONLY alter color tokens. Geometry, elevation, shadows, and motion\n   remain 100% identical across all themes.\n   ========================================================================== */\n\n/* ---------- Default / Aether Iris (鸢尾蓝粉) — Light ---------- */\n:host,\n:host([data-aether-theme=\"iris\"][data-theme=\"light\"]),\n.aether-console[data-aether-theme=\"iris\"][data-theme=\"light\"],\n.aether-console[data-theme=\"light\"],\n.aether-island-morph-shell[data-aether-theme=\"iris\"][data-theme=\"light\"],\n.console[data-aether-theme=\"iris\"][data-theme=\"light\"],\n.console[data-theme=\"light\"],\n.aether-ball[data-aether-theme=\"iris\"][data-theme=\"light\"] {\n  --aether-shell-bg:\n    radial-gradient(ellipse 62% 54% at 12% 6%, rgba(147, 197, 253, .24), rgba(147, 197, 253, 0) 68%),\n    radial-gradient(ellipse 58% 50% at 88% 10%, rgba(249, 168, 212, .20), rgba(249, 168, 212, 0) 66%),\n    radial-gradient(ellipse 54% 46% at 84% 92%, rgba(196, 181, 253, .16), rgba(196, 181, 253, 0) 70%),\n    #f3f6fc;\n  --aether-island-bg:\n    radial-gradient(ellipse 70% 120% at 15% 0%, rgba(147, 197, 253, .22), rgba(147, 197, 253, 0) 70%),\n    radial-gradient(ellipse 70% 120% at 85% 100%, rgba(249, 168, 212, .18), rgba(249, 168, 212, 0) 70%),\n    rgba(244, 247, 253, .95);\n  --aether-stage-bg: #ffffff;\n  --aether-card-bg: #f7f9fe;\n  --aether-card-elevated: #ffffff;\n  --aether-surface-hover: #eef3fc;\n  --aether-input-bg: #ffffff;\n  --aether-glass-btn: rgba(255, 255, 255, .58);\n  --aether-glass-btn-hover: rgba(255, 255, 255, .86);\n  --aether-rail-flyout-bg: rgba(255, 255, 255, .80);\n  --aether-primary-grad: linear-gradient(135deg, #4f86f7 0%, #7c6cf6 56%, #c084fc 100%);\n  --aether-primary-ink: #ffffff;\n  --aether-primary-grad-hover: linear-gradient(135deg, #3b76f6 0%, #6d5bf4 56%, #b470fa 100%);\n  --aether-btn-bg: linear-gradient(180deg, #ffffff 0%, #f1f5fc 100%);\n  --aether-text: #0f172a;\n  --aether-muted: #52627a;\n  --aether-muted-2: #7b8ba3;\n  --aether-hairline: rgba(148, 163, 184, .14);\n  --aether-line: rgba(148, 163, 184, .22);\n  --aether-accent: #4f86f7;\n  --aether-accent-2: #9370f8;\n  --aether-accent-3: #ec4899;\n  --aether-accent-soft: rgba(79, 134, 247, .12);\n  --aether-accent-glow: rgba(79, 134, 247, .24);\n  --aether-shadow-tint: rgba(30, 58, 138, .12);\n  --aether-primary-shadow:\n    0 8px 20px -6px rgba(79, 134, 247, .48),\n    0 3px 8px -2px rgba(124, 108, 246, .28),\n    inset 0 1px 1px rgba(255, 255, 255, .42);\n  --aether-aura-spectrum: conic-gradient(\n    from 0deg,\n    #f472b6 0deg,\n    #c084fc 72deg,\n    #4f86f7 156deg,\n    #38bdf8 228deg,\n    #818cf8 300deg,\n    #f472b6 360deg\n  );\n  --aether-aura-glow:\n    radial-gradient(ellipse at 30% 50%, rgba(79, 134, 247, .42), transparent 65%),\n    radial-gradient(ellipse at 72% 50%, rgba(244, 114, 182, .34), transparent 65%);\n  --aether-ring-stop-1: #f472b6;\n  --aether-ring-stop-2: #38bdf8;\n  --aether-ring-stop-3: #a855f7;\n  --aether-log-bg: #151d30;\n  --aether-log-text: #e2eafc;\n  color-scheme: light;\n}\n\n/* ---------- Aether Iris (鸢尾蓝粉) — Dark ---------- */\n:host([data-aether-theme=\"iris\"][data-theme=\"dark\"]),\n.aether-console[data-aether-theme=\"iris\"][data-theme=\"dark\"],\n.aether-console[data-theme=\"dark\"],\n.aether-island-morph-shell[data-aether-theme=\"iris\"][data-theme=\"dark\"],\n.console[data-aether-theme=\"iris\"][data-theme=\"dark\"],\n.console[data-theme=\"dark\"],\n.aether-ball[data-aether-theme=\"iris\"][data-theme=\"dark\"] {\n  --aether-shell-bg:\n    radial-gradient(ellipse 62% 54% at 12% 6%, rgba(59, 130, 246, .18), rgba(59, 130, 246, 0) 66%),\n    radial-gradient(ellipse 58% 50% at 88% 12%, rgba(236, 72, 153, .14), rgba(236, 72, 153, 0) 64%),\n    radial-gradient(ellipse 52% 46% at 82% 92%, rgba(139, 92, 246, .15), rgba(139, 92, 246, 0) 68%),\n    #0c1120;\n  --aether-island-bg:\n    radial-gradient(ellipse 70% 120% at 15% 0%, rgba(59, 130, 246, .20), rgba(59, 130, 246, 0) 70%),\n    radial-gradient(ellipse 70% 120% at 85% 100%, rgba(236, 72, 153, .14), rgba(236, 72, 153, 0) 70%),\n    rgba(18, 25, 43, .95);\n  --aether-stage-bg: #131a2c;\n  --aether-card-bg: #182238;\n  --aether-card-elevated: #1e2a45;\n  --aether-surface-hover: #233150;\n  --aether-input-bg: #101728;\n  --aether-glass-btn: rgba(255, 255, 255, .07);\n  --aether-glass-btn-hover: rgba(255, 255, 255, .14);\n  --aether-rail-flyout-bg: rgba(19, 26, 44, .82);\n  --aether-primary-grad: linear-gradient(135deg, #4f86f7 0%, #816bf6 56%, #d977e8 100%);\n  --aether-primary-ink: #ffffff;\n  --aether-primary-grad-hover: linear-gradient(135deg, #6094fa 0%, #927ef8 56%, #e48af0 100%);\n  --aether-btn-bg: linear-gradient(180deg, #212e4a 0%, #19243b 100%);\n  --aether-text: #eef4ff;\n  --aether-muted: #9aa9c4;\n  --aether-muted-2: #6f809e;\n  --aether-hairline: rgba(148, 163, 184, .10);\n  --aether-line: rgba(148, 163, 184, .16);\n  --aether-accent: #60a5fa;\n  --aether-accent-2: #b48bf8;\n  --aether-accent-3: #f472b6;\n  --aether-accent-soft: rgba(96, 165, 250, .14);\n  --aether-accent-glow: rgba(96, 165, 250, .26);\n  --aether-shadow-tint: rgba(0, 0, 0, .56);\n  --aether-primary-shadow:\n    0 10px 24px -6px rgba(79, 134, 247, .46),\n    0 3px 10px -2px rgba(129, 107, 246, .34),\n    inset 0 1px 1px rgba(255, 255, 255, .28);\n  --aether-aura-spectrum: conic-gradient(\n    from 0deg,\n    #f472b6 0deg,\n    #c084fc 72deg,\n    #60a5fa 156deg,\n    #38bdf8 228deg,\n    #818cf8 300deg,\n    #f472b6 360deg\n  );\n  --aether-aura-glow:\n    radial-gradient(ellipse at 30% 50%, rgba(96, 165, 250, .44), transparent 65%),\n    radial-gradient(ellipse at 72% 50%, rgba(236, 72, 153, .36), transparent 65%);\n  --aether-ring-stop-1: #f472b6;\n  --aether-ring-stop-2: #38bdf8;\n  --aether-ring-stop-3: #b48bf8;\n  --aether-log-bg: rgba(8, 13, 26, .90);\n  --aether-log-text: #dce7fc;\n  color-scheme: dark;\n}\n\n/* ---------- Aether Amber (琥珀暖金) — Light ---------- */\n:host([data-aether-theme=\"amber\"][data-theme=\"light\"]),\n.aether-console[data-aether-theme=\"amber\"][data-theme=\"light\"],\n.aether-island-morph-shell[data-aether-theme=\"amber\"][data-theme=\"light\"],\n.console[data-aether-theme=\"amber\"][data-theme=\"light\"],\n.aether-ball[data-aether-theme=\"amber\"][data-theme=\"light\"] {\n  --aether-shell-bg: radial-gradient(ellipse 62% 54% at 12% 6%, rgba(255, 244, 207, .26), rgba(255, 244, 207, 0) 68%), radial-gradient(ellipse 58% 50% at 88% 10%, rgba(255, 220, 157, .22), rgba(255, 220, 157, 0) 66%), radial-gradient(ellipse 54% 46% at 84% 92%, rgba(244, 172, 120, .16), rgba(244, 172, 120, 0) 70%), #faf6ef;\n  --aether-island-bg: radial-gradient(ellipse 70% 120% at 15% 0%, rgba(255, 244, 207, .24), rgba(255, 244, 207, 0) 70%), radial-gradient(ellipse 70% 120% at 85% 100%, rgba(244, 172, 120, .18), rgba(244, 172, 120, 0) 70%), rgba(250, 246, 239, .95);\n  --aether-stage-bg: #fffdf8;\n  --aether-card-bg: #fffdf8;\n  --aether-card-elevated: #fffdf8;\n  --aether-surface-hover: #f5ecdf;\n  --aether-input-bg: #fffdf8;\n  --aether-glass-btn: rgba(255, 253, 248, .62);\n  --aether-glass-btn-hover: rgba(255, 253, 248, .90);\n  --aether-rail-flyout-bg: rgba(255, 253, 248, .82);\n  --aether-primary-grad: linear-gradient(135deg, #fff4cf 0%, #ffdc9d 56%, #f4ac78 100%);\n  --aether-primary-ink: #594332;\n  --aether-primary-grad-hover: linear-gradient(135deg, #ffedbd 0%, #ffd28e 56%, #efa16b 100%);\n  --aether-btn-bg: linear-gradient(180deg, #fffdf8 0%, #faf6ef 100%);\n  --aether-text: #594332;\n  --aether-muted: #635342;\n  --aether-muted-2: #8c7a66;\n  --aether-hairline: #ecdcc6;\n  --aether-line: #ecdcc6;\n  --aether-accent: #a66b35;\n  --aether-accent-2: #dfad70;\n  --aether-accent-3: #d48a55;\n  --aether-accent-soft: rgba(166, 107, 53, .12);\n  --aether-accent-glow: rgba(255, 220, 157, .24);\n  --aether-shadow-tint: rgba(217, 197, 169, .12);\n  --aether-primary-shadow: 0 8px 20px -6px rgba(255, 220, 157, .46), 0 3px 8px -2px rgba(244, 172, 120, .30), inset 0 1px 1px rgba(255, 255, 255, .44);\n  --aether-aura-spectrum: conic-gradient(from 0deg, #f4ac78 0deg, #ffdc9d 78deg, #fff4cf 156deg, #fff4cf 228deg, #ffdc9d 300deg, #f4ac78 360deg);\n  --aether-aura-glow: radial-gradient(ellipse at 30% 50%, rgba(255, 220, 157, .42), transparent 65%), radial-gradient(ellipse at 72% 50%, rgba(244, 172, 120, .32), transparent 65%);\n  --aether-ring-stop-1: #f4ac78;\n  --aether-ring-stop-2: #fff4cf;\n  --aether-ring-stop-3: #ffdc9d;\n  --aether-log-bg: #302a24;\n  --aether-log-text: #f2e6d5;\n  color-scheme: light;\n}\n\n/* ---------- Aether Amber (琥珀暖金) — Dark ---------- */\n:host([data-aether-theme=\"amber\"][data-theme=\"dark\"]),\n.aether-console[data-aether-theme=\"amber\"][data-theme=\"dark\"],\n.aether-island-morph-shell[data-aether-theme=\"amber\"][data-theme=\"dark\"],\n.console[data-aether-theme=\"amber\"][data-theme=\"dark\"],\n.aether-ball[data-aether-theme=\"amber\"][data-theme=\"dark\"] {\n  --aether-shell-bg: radial-gradient(ellipse 62% 54% at 12% 6%, rgba(243, 205, 152, .17), rgba(243, 205, 152, 0) 66%), radial-gradient(ellipse 58% 50% at 88% 12%, rgba(230, 165, 109, .13), rgba(230, 165, 109, 0) 64%), radial-gradient(ellipse 52% 46% at 82% 92%, rgba(230, 165, 109, .14), rgba(230, 165, 109, 0) 68%), #24211d;\n  --aether-island-bg: radial-gradient(ellipse 70% 120% at 15% 0%, rgba(243, 205, 152, .20), rgba(243, 205, 152, 0) 70%), radial-gradient(ellipse 70% 120% at 85% 100%, rgba(230, 165, 109, .14), rgba(230, 165, 109, 0) 70%), rgba(36, 33, 29, .95);\n  --aether-stage-bg: #302a24;\n  --aether-card-bg: #302a24;\n  --aether-card-elevated: #393129;\n  --aether-surface-hover: #443a30;\n  --aether-input-bg: #393129;\n  --aether-glass-btn: rgba(242, 230, 213, .07);\n  --aether-glass-btn-hover: rgba(242, 230, 213, .14);\n  --aether-rail-flyout-bg: rgba(36, 33, 29, .84);\n  --aether-primary-grad: linear-gradient(135deg, #65503b 0%, #a4784d 56%, #c58a56 100%);\n  --aether-primary-ink: #ffffff;\n  --aether-primary-grad-hover: linear-gradient(135deg, #735b43 0%, #af8052 56%, #d49a66 100%);\n  --aether-btn-bg: linear-gradient(180deg, #393129 0%, #302a24 100%);\n  --aether-text: #f2e6d5;\n  --aether-muted: #bfb09c;\n  --aether-muted-2: #8f7f6b;\n  --aether-hairline: rgba(217, 197, 169, .11);\n  --aether-line: rgba(217, 197, 169, .18);\n  --aether-accent: #f3cd98;\n  --aether-accent-2: #e6a56d;\n  --aether-accent-3: #c58a56;\n  --aether-accent-soft: rgba(243, 205, 152, .14);\n  --aether-accent-glow: rgba(243, 205, 152, .26);\n  --aether-shadow-tint: rgba(0, 0, 0, .60);\n  --aether-primary-shadow: 0 10px 24px -6px rgba(243, 205, 152, .44), 0 3px 10px -2px rgba(230, 165, 109, .34), inset 0 1px 1px rgba(255, 255, 255, .26);\n  --aether-aura-spectrum: conic-gradient(from 0deg, #c58a56 0deg, #e6a56d 78deg, #f3cd98 156deg, #f3cd98 228deg, #e6a56d 300deg, #c58a56 360deg);\n  --aether-aura-glow: radial-gradient(ellipse at 30% 50%, rgba(243, 205, 152, .42), transparent 65%), radial-gradient(ellipse at 72% 50%, rgba(230, 165, 109, .34), transparent 65%);\n  --aether-ring-stop-1: #c58a56;\n  --aether-ring-stop-2: #f3cd98;\n  --aether-ring-stop-3: #e6a56d;\n  --aether-log-bg: rgba(36, 33, 29, .92);\n  --aether-log-text: #f2e6d5;\n  color-scheme: dark;\n}\n\n/* ---------- Shared Structural Elevation Tokens (Mode-Aware, Theme-Neutral) ---------- */\n.aether-console[data-theme=\"light\"] {\n  --aether-glass-shadow:\n    0 4px 12px -4px var(--aether-shadow-tint),\n    inset 0 1px 1px rgba(255, 255, 255, .92);\n  --aether-stage-shadow:\n    0 18px 42px -16px var(--aether-shadow-tint),\n    0 6px 16px -6px rgba(15, 23, 42, .06),\n    inset 0 1px 0 rgba(255, 255, 255, .96);\n  --aether-card-shadow:\n    0 10px 26px -10px var(--aether-shadow-tint),\n    0 3px 8px -2px rgba(15, 23, 42, .05),\n    inset 0 1px 1px rgba(255, 255, 255, .95);\n  --aether-card-shadow-hover:\n    0 16px 34px -10px var(--aether-accent-glow),\n    0 4px 12px -2px rgba(15, 23, 42, .07),\n    inset 0 1px 1px rgba(255, 255, 255, .98);\n  --aether-rail-flyout-shadow:\n    0 16px 40px -8px rgba(15, 28, 56, .20),\n    0 4px 14px -2px rgba(15, 23, 42, .08),\n    0 0 0 1px rgba(255, 255, 255, .75),\n    inset 0 1px 1px rgba(255, 255, 255, .92);\n  --aether-btn-shadow:\n    0 4px 10px -3px var(--aether-shadow-tint),\n    0 1px 3px rgba(15, 23, 42, .06),\n    inset 0 1px 1px rgba(255, 255, 255, .96),\n    inset 0 -1px 2px rgba(148, 163, 184, .18);\n  --aether-input-shadow:\n    inset 0 2px 5px rgba(15, 23, 42, .05),\n    0 1px 0 rgba(255, 255, 255, .92);\n}\n\n.aether-console[data-theme=\"dark\"] {\n  --aether-glass-shadow:\n    0 4px 12px -4px rgba(0, 0, 0, .45),\n    inset 0 1px 0 rgba(255, 255, 255, .12);\n  --aether-stage-shadow:\n    0 20px 48px -14px rgba(0, 0, 0, .64),\n    0 6px 16px -4px rgba(0, 0, 0, .42),\n    inset 0 1px 0 rgba(255, 255, 255, .06);\n  --aether-card-shadow:\n    0 12px 28px -10px rgba(0, 0, 0, .56),\n    0 3px 10px -2px rgba(0, 0, 0, .38),\n    inset 0 1px 0 rgba(255, 255, 255, .08);\n  --aether-card-shadow-hover:\n    0 18px 36px -10px var(--aether-accent-glow),\n    0 4px 14px -2px rgba(0, 0, 0, .50),\n    inset 0 1px 0 rgba(255, 255, 255, .13);\n  --aether-rail-flyout-shadow:\n    0 18px 44px -8px rgba(0, 0, 0, .68),\n    0 4px 16px -2px rgba(0, 0, 0, .42),\n    0 0 0 1px rgba(255, 255, 255, .10),\n    inset 0 1px 0 rgba(255, 255, 255, .12);\n  --aether-btn-shadow:\n    0 6px 14px -4px rgba(0, 0, 0, .52),\n    0 1px 3px rgba(0, 0, 0, .36),\n    inset 0 1px 0 rgba(255, 255, 255, .12),\n    inset 0 -1px 2px rgba(0, 0, 0, .38);\n  --aether-input-shadow:\n    inset 0 2px 6px rgba(0, 0, 0, .42),\n    0 1px 0 rgba(255, 255, 255, .06);\n}\n";

// --- src/tokens/themes.js ---
/**
 * Aether UI · Theme Registry
 *
 * Different themes ONLY alter color tokens — geometry, elevation, motion physics,
 * and component anatomy stay 100% consistent across all scripts.
 *
 * Built-in themes:
 * - `iris`  (Aether Iris · 鸢尾蓝粉) — Default pastel iris blue, soft violet, and petal pink theme.
 * - `amber` (Aether Amber · 琥珀暖金) — Warm solar-amber counterpart for general scripts.
 */

const BUILTIN_THEMES = {
  iris: {
    id: 'iris',
    name: 'Aether Iris',
    label: '鸢尾蓝粉',
    description: 'Pastel iris blue, soft violet, and petal pink over porcelain & midnight-indigo surfaces.',
    light: {
      '--aether-shell-bg':
        'radial-gradient(ellipse 62% 54% at 12% 6%, rgba(147, 197, 253, .24), rgba(147, 197, 253, 0) 68%), ' +
        'radial-gradient(ellipse 58% 50% at 88% 10%, rgba(249, 168, 212, .20), rgba(249, 168, 212, 0) 66%), ' +
        'radial-gradient(ellipse 54% 46% at 84% 92%, rgba(196, 181, 253, .16), rgba(196, 181, 253, 0) 70%), ' +
        '#f3f6fc',
      '--aether-island-bg':
        'radial-gradient(ellipse 70% 120% at 15% 0%, rgba(147, 197, 253, .22), rgba(147, 197, 253, 0) 70%), ' +
        'radial-gradient(ellipse 70% 120% at 85% 100%, rgba(249, 168, 212, .18), rgba(249, 168, 212, 0) 70%), ' +
        'rgba(244, 247, 253, .95)',
      '--aether-stage-bg': '#ffffff',
      '--aether-card-bg': '#f7f9fe',
      '--aether-card-elevated': '#ffffff',
      '--aether-surface-hover': '#eef3fc',
      '--aether-input-bg': '#ffffff',
      '--aether-glass-btn': 'rgba(255, 255, 255, .58)',
      '--aether-glass-btn-hover': 'rgba(255, 255, 255, .86)',
      '--aether-rail-flyout-bg': 'rgba(255, 255, 255, .80)',
      '--aether-primary-grad': 'linear-gradient(135deg, #4f86f7 0%, #7c6cf6 56%, #c084fc 100%)',
      '--aether-primary-ink': '#ffffff',
      '--aether-primary-grad-hover': 'linear-gradient(135deg, #3b76f6 0%, #6d5bf4 56%, #b470fa 100%)',
      '--aether-btn-bg': 'linear-gradient(180deg, #ffffff 0%, #f1f5fc 100%)',
      '--aether-text': '#0f172a',
      '--aether-muted': '#52627a',
      '--aether-muted-2': '#7b8ba3',
      '--aether-hairline': 'rgba(148, 163, 184, .14)',
      '--aether-line': 'rgba(148, 163, 184, .22)',
      '--aether-accent': '#4f86f7',
      '--aether-accent-2': '#9370f8',
      '--aether-accent-3': '#ec4899',
      '--aether-accent-soft': 'rgba(79, 134, 247, .12)',
      '--aether-accent-glow': 'rgba(79, 134, 247, .24)',
      '--aether-shadow-tint': 'rgba(30, 58, 138, .12)',
      '--aether-primary-shadow':
        '0 8px 20px -6px rgba(79, 134, 247, .48), 0 3px 8px -2px rgba(124, 108, 246, .28), inset 0 1px 1px rgba(255, 255, 255, .42)',
      '--aether-aura-spectrum':
        'conic-gradient(from 0deg, #f472b6 0deg, #c084fc 72deg, #4f86f7 156deg, #38bdf8 228deg, #818cf8 300deg, #f472b6 360deg)',
      '--aether-aura-glow':
        'radial-gradient(ellipse at 30% 50%, rgba(79, 134, 247, .42), transparent 65%), radial-gradient(ellipse at 72% 50%, rgba(244, 114, 182, .34), transparent 65%)',
      '--aether-ring-stop-1': '#f472b6',
      '--aether-ring-stop-2': '#38bdf8',
      '--aether-ring-stop-3': '#a855f7',
      '--aether-log-bg': '#151d30',
      '--aether-log-text': '#e2eafc'
    },
    dark: {
      '--aether-shell-bg':
        'radial-gradient(ellipse 62% 54% at 12% 6%, rgba(59, 130, 246, .18), rgba(59, 130, 246, 0) 66%), ' +
        'radial-gradient(ellipse 58% 50% at 88% 12%, rgba(236, 72, 153, .14), rgba(236, 72, 153, 0) 64%), ' +
        'radial-gradient(ellipse 52% 46% at 82% 92%, rgba(139, 92, 246, .15), rgba(139, 92, 246, 0) 68%), ' +
        '#0c1120',
      '--aether-island-bg':
        'radial-gradient(ellipse 70% 120% at 15% 0%, rgba(59, 130, 246, .20), rgba(59, 130, 246, 0) 70%), ' +
        'radial-gradient(ellipse 70% 120% at 85% 100%, rgba(236, 72, 153, .14), rgba(236, 72, 153, 0) 70%), ' +
        'rgba(18, 25, 43, .95)',
      '--aether-stage-bg': '#131a2c',
      '--aether-card-bg': '#182238',
      '--aether-card-elevated': '#1e2a45',
      '--aether-surface-hover': '#233150',
      '--aether-input-bg': '#101728',
      '--aether-glass-btn': 'rgba(255, 255, 255, .07)',
      '--aether-glass-btn-hover': 'rgba(255, 255, 255, .14)',
      '--aether-rail-flyout-bg': 'rgba(19, 26, 44, .82)',
      '--aether-primary-grad': 'linear-gradient(135deg, #4f86f7 0%, #816bf6 56%, #d977e8 100%)',
      '--aether-primary-ink': '#ffffff',
      '--aether-primary-grad-hover': 'linear-gradient(135deg, #6094fa 0%, #927ef8 56%, #e48af0 100%)',
      '--aether-btn-bg': 'linear-gradient(180deg, #212e4a 0%, #19243b 100%)',
      '--aether-text': '#eef4ff',
      '--aether-muted': '#9aa9c4',
      '--aether-muted-2': '#6f809e',
      '--aether-hairline': 'rgba(148, 163, 184, .10)',
      '--aether-line': 'rgba(148, 163, 184, .16)',
      '--aether-accent': '#60a5fa',
      '--aether-accent-2': '#b48bf8',
      '--aether-accent-3': '#f472b6',
      '--aether-accent-soft': 'rgba(96, 165, 250, .14)',
      '--aether-accent-glow': 'rgba(96, 165, 250, .26)',
      '--aether-shadow-tint': 'rgba(0, 0, 0, .56)',
      '--aether-primary-shadow':
        '0 10px 24px -6px rgba(79, 134, 247, .46), 0 3px 10px -2px rgba(129, 107, 246, .34), inset 0 1px 1px rgba(255, 255, 255, .28)',
      '--aether-aura-spectrum':
        'conic-gradient(from 0deg, #f472b6 0deg, #c084fc 72deg, #60a5fa 156deg, #38bdf8 228deg, #818cf8 300deg, #f472b6 360deg)',
      '--aether-aura-glow':
        'radial-gradient(ellipse at 30% 50%, rgba(96, 165, 250, .44), transparent 65%), radial-gradient(ellipse at 72% 50%, rgba(236, 72, 153, .36), transparent 65%)',
      '--aether-ring-stop-1': '#f472b6',
      '--aether-ring-stop-2': '#38bdf8',
      '--aether-ring-stop-3': '#b48bf8',
      '--aether-log-bg': 'rgba(8, 13, 26, .90)',
      '--aether-log-text': '#dce7fc'
    }
  },

  amber: {
    id: 'amber',
    name: 'Aether Amber',
    label: '琥珀暖金',
    description: 'Soft cream yellow, apricot and warm orange over ivory and warm brown surfaces.',
    light: {
      '--aether-shell-bg':
        'radial-gradient(ellipse 62% 54% at 12% 6%, rgba(255, 244, 207, .26), rgba(255, 244, 207, 0) 68%), ' +
        'radial-gradient(ellipse 58% 50% at 88% 10%, rgba(255, 220, 157, .22), rgba(255, 220, 157, 0) 66%), ' +
        'radial-gradient(ellipse 54% 46% at 84% 92%, rgba(244, 172, 120, .16), rgba(244, 172, 120, 0) 70%), ' +
        '#faf6ef',
      '--aether-island-bg':
        'radial-gradient(ellipse 70% 120% at 15% 0%, rgba(255, 244, 207, .24), rgba(255, 244, 207, 0) 70%), ' +
        'radial-gradient(ellipse 70% 120% at 85% 100%, rgba(244, 172, 120, .18), rgba(244, 172, 120, 0) 70%), ' +
        'rgba(250, 246, 239, .95)',
      '--aether-stage-bg': '#fffdf8',
      '--aether-card-bg': '#fffdf8',
      '--aether-card-elevated': '#fffdf8',
      '--aether-surface-hover': '#f5ecdf',
      '--aether-input-bg': '#fffdf8',
      '--aether-glass-btn': 'rgba(255, 253, 248, .62)',
      '--aether-glass-btn-hover': 'rgba(255, 253, 248, .90)',
      '--aether-rail-flyout-bg': 'rgba(255, 253, 248, .82)',
      '--aether-primary-grad': 'linear-gradient(135deg, #fff4cf 0%, #ffdc9d 56%, #f4ac78 100%)',
      '--aether-primary-ink': '#594332',
      '--aether-primary-grad-hover': 'linear-gradient(135deg, #ffedbd 0%, #ffd28e 56%, #efa16b 100%)',
      '--aether-btn-bg': 'linear-gradient(180deg, #fffdf8 0%, #faf6ef 100%)',
      '--aether-text': '#594332',
      '--aether-muted': '#635342',
      '--aether-muted-2': '#8c7a66',
      '--aether-hairline': '#ecdcc6',
      '--aether-line': '#ecdcc6',
      '--aether-accent': '#a66b35',
      '--aether-accent-2': '#dfad70',
      '--aether-accent-3': '#d48a55',
      '--aether-accent-soft': 'rgba(166, 107, 53, .12)',
      '--aether-accent-glow': 'rgba(255, 220, 157, .24)',
      '--aether-shadow-tint': 'rgba(217, 197, 169, .12)',
      '--aether-primary-shadow':
        '0 8px 20px -6px rgba(255, 220, 157, .46), 0 3px 8px -2px rgba(244, 172, 120, .30), inset 0 1px 1px rgba(255, 255, 255, .44)',
      '--aether-aura-spectrum':
        'conic-gradient(from 0deg, #f4ac78 0deg, #ffdc9d 78deg, #fff4cf 156deg, #fff4cf 228deg, #ffdc9d 300deg, #f4ac78 360deg)',
      '--aether-aura-glow':
        'radial-gradient(ellipse at 30% 50%, rgba(255, 220, 157, .42), transparent 65%), radial-gradient(ellipse at 72% 50%, rgba(244, 172, 120, .32), transparent 65%)',
      '--aether-ring-stop-1': '#f4ac78',
      '--aether-ring-stop-2': '#fff4cf',
      '--aether-ring-stop-3': '#ffdc9d',
      '--aether-log-bg': '#302a24',
      '--aether-log-text': '#f2e6d5'
    },
    dark: {
      '--aether-shell-bg':
        'radial-gradient(ellipse 62% 54% at 12% 6%, rgba(243, 205, 152, .17), rgba(243, 205, 152, 0) 66%), ' +
        'radial-gradient(ellipse 58% 50% at 88% 12%, rgba(230, 165, 109, .13), rgba(230, 165, 109, 0) 64%), ' +
        'radial-gradient(ellipse 52% 46% at 82% 92%, rgba(230, 165, 109, .14), rgba(230, 165, 109, 0) 68%), ' +
        '#24211d',
      '--aether-island-bg':
        'radial-gradient(ellipse 70% 120% at 15% 0%, rgba(243, 205, 152, .20), rgba(243, 205, 152, 0) 70%), ' +
        'radial-gradient(ellipse 70% 120% at 85% 100%, rgba(230, 165, 109, .14), rgba(230, 165, 109, 0) 70%), ' +
        'rgba(36, 33, 29, .95)',
      '--aether-stage-bg': '#302a24',
      '--aether-card-bg': '#302a24',
      '--aether-card-elevated': '#393129',
      '--aether-surface-hover': '#443a30',
      '--aether-input-bg': '#393129',
      '--aether-glass-btn': 'rgba(242, 230, 213, .07)',
      '--aether-glass-btn-hover': 'rgba(242, 230, 213, .14)',
      '--aether-rail-flyout-bg': 'rgba(36, 33, 29, .84)',
      '--aether-primary-grad': 'linear-gradient(135deg, #65503b 0%, #a4784d 56%, #c58a56 100%)',
      '--aether-primary-ink': '#ffffff',
      '--aether-primary-grad-hover': 'linear-gradient(135deg, #735b43 0%, #af8052 56%, #d49a66 100%)',
      '--aether-btn-bg': 'linear-gradient(180deg, #393129 0%, #302a24 100%)',
      '--aether-text': '#f2e6d5',
      '--aether-muted': '#bfb09c',
      '--aether-muted-2': '#8f7f6b',
      '--aether-hairline': 'rgba(217, 197, 169, .11)',
      '--aether-line': 'rgba(217, 197, 169, .18)',
      '--aether-accent': '#f3cd98',
      '--aether-accent-2': '#e6a56d',
      '--aether-accent-3': '#c58a56',
      '--aether-accent-soft': 'rgba(243, 205, 152, .14)',
      '--aether-accent-glow': 'rgba(243, 205, 152, .26)',
      '--aether-shadow-tint': 'rgba(0, 0, 0, .60)',
      '--aether-primary-shadow':
        '0 10px 24px -6px rgba(243, 205, 152, .44), 0 3px 10px -2px rgba(230, 165, 109, .34), inset 0 1px 1px rgba(255, 255, 255, .26)',
      '--aether-aura-spectrum':
        'conic-gradient(from 0deg, #c58a56 0deg, #e6a56d 78deg, #f3cd98 156deg, #f3cd98 228deg, #e6a56d 300deg, #c58a56 360deg)',
      '--aether-aura-glow':
        'radial-gradient(ellipse at 30% 50%, rgba(243, 205, 152, .42), transparent 65%), radial-gradient(ellipse at 72% 50%, rgba(230, 165, 109, .34), transparent 65%)',
      '--aether-ring-stop-1': '#c58a56',
      '--aether-ring-stop-2': '#f3cd98',
      '--aether-ring-stop-3': '#e6a56d',
      '--aether-log-bg': 'rgba(36, 33, 29, .92)',
      '--aether-log-text': '#f2e6d5'
    }
  }
};

const customThemes = new Map();

function registerTheme(id, definition) {
  if (!id || typeof id !== 'string') throw new TypeError('Aether UI: theme id must be a non-empty string');
  if (!definition?.light || !definition?.dark) {
    throw new TypeError(`Aether UI: theme "${id}" must provide both light and dark token maps`);
  }
  const normalized = {
    id,
    name: definition.name || `Aether ${id.charAt(0).toUpperCase()}${id.slice(1)}`,
    label: definition.label || id,
    description: definition.description || '',
    light: { ...BUILTIN_THEMES.iris.light, ...definition.light },
    dark: { ...BUILTIN_THEMES.iris.dark, ...definition.dark }
  };
  customThemes.set(id, normalized);
  return normalized;
}

function getTheme(id = 'iris') {
  return customThemes.get(id) || BUILTIN_THEMES[id] || BUILTIN_THEMES.iris;
}

function listThemes() {
  return [...Object.values(BUILTIN_THEMES), ...customThemes.values()];
}

function renderThemeCSS(themeDef) {
  const toDecls = (map) => Object.entries(map).map(([k, v]) => `  ${k}: ${v};`).join('\n');
  return [
    `:host([data-aether-theme="${themeDef.id}"][data-theme="light"]),`,
    `.aether-console[data-aether-theme="${themeDef.id}"][data-theme="light"],`,
    `.console[data-aether-theme="${themeDef.id}"][data-theme="light"] {`,
    toDecls(themeDef.light),
    '}',
    `:host([data-aether-theme="${themeDef.id}"][data-theme="dark"]),`,
    `.aether-console[data-aether-theme="${themeDef.id}"][data-theme="dark"],`,
    `.console[data-aether-theme="${themeDef.id}"][data-theme="dark"] {`,
    toDecls(themeDef.dark),
    '}'
  ].join('\n');
}

// --- src/tokens/mode.js ---
/**
 * Aether UI · Color Mode Controller
 *
 * Supports `mode: 'light' | 'dark' | 'system'`.
 * When set to `'system'`, automatically tracks OS `prefers-color-scheme` changes.
 */

const VALID_MODES = Object.freeze(['light', 'dark', 'system']);

function normalizeMode(mode = 'light') {
  return VALID_MODES.includes(mode) ? mode : 'light';
}

function resolveMode(mode = 'light', matchMediaFn = globalThis.matchMedia?.bind(globalThis)) {
  const normalized = normalizeMode(mode);
  if (normalized === 'light' || normalized === 'dark') return normalized;
  try {
    if (typeof matchMediaFn === 'function' && matchMediaFn('(prefers-color-scheme: dark)').matches) {
      return 'dark';
    }
  } catch {}
  return 'light';
}

function createModeController(initialMode = 'light', onChange = () => {}) {
  let mode = normalizeMode(initialMode);
  let resolved = resolveMode(mode);
  let mediaQuery = null;

  const handleSystemChange = () => {
    if (mode !== 'system') return;
    const next = resolveMode('system');
    if (next !== resolved) {
      resolved = next;
      onChange({ mode, resolved });
    }
  };

  function bindSystemListener() {
    unbindSystemListener();
    if (mode !== 'system' || typeof globalThis.matchMedia !== 'function') return;
    mediaQuery = globalThis.matchMedia('(prefers-color-scheme: dark)');
    if (mediaQuery.addEventListener) mediaQuery.addEventListener('change', handleSystemChange);
    else if (mediaQuery.addListener) mediaQuery.addListener(handleSystemChange);
  }

  function unbindSystemListener() {
    if (!mediaQuery) return;
    if (mediaQuery.removeEventListener) mediaQuery.removeEventListener('change', handleSystemChange);
    else if (mediaQuery.removeListener) mediaQuery.removeListener(handleSystemChange);
    mediaQuery = null;
  }

  bindSystemListener();

  return {
    getMode: () => mode,
    getResolved: () => resolved,
    setMode(nextMode) {
      mode = normalizeMode(nextMode);
      resolved = resolveMode(mode);
      bindSystemListener();
      onChange({ mode, resolved });
      return { mode, resolved };
    },
    cycle() {
      const order = ['light', 'dark', 'system'];
      const next = order[(order.indexOf(mode) + 1) % order.length];
      return this.setMode(next);
    },
    destroy() {
      unbindSystemListener();
    }
  };
}

// --- src/motion/spring.js ---
/**
 * Aether Spring · Damped Harmonic Motion Engine
 *
 * Pre-samples damped harmonic oscillator curves into WAAPI keyframes once,
 * guaranteeing 60-120fps tactile feedback with zero per-frame layout reads.
 */

const islandSpringCache = new Map();

function sampleIslandSpring(stiffness = 340, damping = 24, steps = 22) {
  const key = `${stiffness}/${damping}/${steps}`;
  if (islandSpringCache.has(key)) return islandSpringCache.get(key);
  const wn = Math.sqrt(stiffness);
  const zeta = damping / (2 * wn);
  const wd = wn * Math.sqrt(Math.max(0.01, 1 - zeta * zeta));
  const durationSec = Math.min(0.52, Math.max(0.32, Math.log(80) / (zeta * wn)));
  const values = [];
  for (let i = 0; i <= steps; i++) {
    const t = (durationSec * i) / steps;
    const progress = 1 - Math.exp(-zeta * wn * t) *
      (Math.cos(wd * t) + ((zeta * wn) / wd) * Math.sin(wd * t));
    values.push(i === steps ? 1 : progress);
  }
  const sample = Object.freeze({ values: Object.freeze(values), duration: Math.round(durationSec * 1000) });
  islandSpringCache.set(key, sample);
  return sample;
}

function sampleSpringFrames(stiffness, damping, from, to) {
  const decay = damping / 2;
  const frequency = Math.sqrt(Math.max(0.01, stiffness - decay ** 2));
  const duration = Math.ceil((Math.log(100) / decay) * 1000);
  const steps = Math.max(8, Math.ceil(duration / 16));
  const frames = Array.from({ length: steps + 1 }, (_, index) => {
    const t = (duration * index) / steps / 1000;
    const displacement = Math.exp(-decay * t) *
      (Math.cos(frequency * t) + (decay / frequency) * Math.sin(frequency * t));
    return to + (from - to) * displacement;
  });
  frames[steps] = to;
  return { frames, duration };
}

function installSpringControls(root) {
  if (!root || typeof window === 'undefined') return () => {};
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const pressed = new Map();
  const animations = new WeakMap();

  const btnSpring = sampleSpringFrames(260, 12, 0.94, 1);
  const btnKeyframes = btnSpring.frames.map((scale) => ({ scale: String(scale) }));
  const switchSpring = sampleSpringFrames(200, 14, 1.32, 1);

  const findButton = (event) => {
    const btn = event.target?.closest?.('.aether-btn:not(:disabled), .aether-win-btn:not(:disabled), .aether-nav-item:not(:disabled), .aether-brand:not(:disabled)');
    return btn && !btn.disabled ? btn : null;
  };

  const beginPress = (event, id) => {
    const btn = findButton(event);
    if (!btn || reducedMotion.matches || pressed.has(id)) return;
    animations.get(btn)?.cancel();
    pressed.set(id, btn);
    btn.setAttribute('data-aether-pressed', '');
  };

  const endPress = (id) => {
    const btn = pressed.get(id);
    if (!btn) return;
    pressed.delete(id);
    if ([...pressed.values()].includes(btn)) return;
    btn.removeAttribute('data-aether-pressed');
    if (!btn.isConnected || btn.disabled || reducedMotion.matches || typeof btn.animate !== 'function') return;
    animations.set(btn, btn.animate(btnKeyframes, btnSpring.duration));
  };

  const onPointerDown = (e) => { if (e.button === 0) beginPress(e, e.pointerId); };
  const onPointerUp = (e) => endPress(e.pointerId);
  const onKeyDown = (e) => { if (e.key === ' ' || e.key === 'Enter') beginPress(e, e.key); };
  const onKeyUp = (e) => endPress(e.key);
  const onBlur = () => { for (const id of [...pressed.keys()]) endPress(id); };

  const onChange = (e) => {
    const input = e.target;
    if (!input?.matches?.('.aether-switch input[type="checkbox"]') || reducedMotion.matches) return;
    const knob = input.nextElementSibling?.querySelector?.('.aether-switch-knob');
    if (!knob || typeof knob.animate !== 'function') return;
    animations.get(knob)?.cancel();
    const moveDuration = 160;
    const total = moveDuration + switchSpring.duration;
    const arrival = moveDuration / total;
    animations.set(knob, knob.animate([
      { scale: '1 1', offset: 0, easing: 'ease-out' },
      { scale: '1.32 1', offset: arrival * 0.55 },
      ...switchSpring.frames.map((scale, i, arr) => ({
        scale: `${scale} 1`,
        offset: arrival + ((1 - arrival) * i) / (arr.length - 1)
      }))
    ], total));
  };

  root.addEventListener('pointerdown', onPointerDown, true);
  window.addEventListener('pointerup', onPointerUp, true);
  window.addEventListener('pointercancel', onPointerUp, true);
  root.addEventListener('keydown', onKeyDown, true);
  window.addEventListener('keyup', onKeyUp, true);
  window.addEventListener('blur', onBlur);
  root.addEventListener('change', onChange, true);

  return () => {
    root.removeEventListener('pointerdown', onPointerDown, true);
    window.removeEventListener('pointerup', onPointerUp, true);
    window.removeEventListener('pointercancel', onPointerUp, true);
    root.removeEventListener('keydown', onKeyDown, true);
    window.removeEventListener('keyup', onKeyUp, true);
    window.removeEventListener('blur', onBlur);
    root.removeEventListener('change', onChange, true);
  };
}

// --- src/motion/depth.js ---
/**
 * Aether Depth · Horizontal Spatial Depth Page Transitions
 *
 * Subsequent navigation enters from the right, previous enters from the left.
 * Travel distance is 28% of stage width clamped to [72px, 260px].
 * Entrance scales from 0.68 -> 1.0, exit recedes to 0.59 with 47% exit duration.
 */

function computeDepthTravel(viewportWidth = 720) {
  return Math.round(Math.min(260, Math.max(72, viewportWidth * 0.28)));
}

const activeExitAnims = new WeakMap();
const activeHandoffs = new WeakMap();

function clearDepthHandoff(stageEl) {
  const handoff = activeHandoffs.get(stageEl);
  if (!handoff) return;
  activeHandoffs.delete(stageEl);
  handoff.enter.onfinish = handoff.enter.oncancel = null;
  handoff.enter.cancel();
  if (handoff.leave) {
    handoff.leave.onfinish = null;
    handoff.leave.cancel();
  }
  handoff.clip?.remove();
  stageEl.closest?.(".aether-console")?.classList.remove("module-exchanging");
}

function animateDepthTransition(stageEl, nextNode, { direction = 1, duration = 480 } = {}) {
  if (!stageEl) return;
  const ongoing = activeHandoffs.has(stageEl);
  const pose = ongoing ? getComputedStyle(stageEl) : null;
  const startTransform = pose?.transform || "none", startOpacity = pose?.opacity || 1;
  clearDepthHandoff(stageEl);

  const reduced = typeof window !== 'undefined' &&
    (document.hidden || window.matchMedia?.('(prefers-reduced-motion: reduce)').matches);

  for (const stale of [...stageEl.querySelectorAll('[data-aether-exiting]')]) {
    activeExitAnims.get(stale)?.cancel();
    activeExitAnims.delete(stale);
    stale.remove();
  }

  const previous = stageEl.lastElementChild;
  for (const child of [...stageEl.children]) {
    if (child !== previous) child.remove();
  }

  if (reduced || !previous || typeof nextNode.animate !== 'function') {
    stageEl.replaceChildren(nextNode);
    return;
  }

  const travel = computeDepthTravel(stageEl.clientWidth || 640);
  const easing = 'cubic-bezier(.24, .10, .30, 1)';
  const enterX = direction >= 0 ? travel : -travel;
  const exitX = -enterX * 0.6;

  // When stageEl is mounted in a container (e.g. .aether-stage-wrap), move the outgoing page
  // into a sibling clip layer so stageEl itself only ever holds a single active page node.
  if (stageEl.parentElement && typeof stageEl.before === 'function' && typeof stageEl.animate === 'function') {
    const css = getComputedStyle(stageEl);
    const px = (k) => parseFloat(css[k]) || 0;
    const clip = document.createElement('div');
    const body = document.createElement('div');
    clip.className = 'aether-handoff-clip';
    body.className = 'aether-handoff-body';
    clip.inert = true;
    clip.setAttribute('aria-hidden', 'true');
    Object.assign(clip.style, {
      left: `${stageEl.offsetLeft}px`,
      top: `${stageEl.offsetTop}px`,
      width: `${stageEl.clientWidth}px`,
      height: `${stageEl.clientHeight}px`
    });
    Object.assign(body.style, {
      left: `${px('paddingLeft') - stageEl.scrollLeft}px`,
      top: `${px('paddingTop') - stageEl.scrollTop}px`,
      width: `${Math.max(0, stageEl.clientWidth - px('paddingLeft') - px('paddingRight'))}px`
    });
    body.append(previous);
    clip.append(body);
    stageEl.before(clip);
    stageEl.replaceChildren(nextNode);

    stageEl.closest?.('.aether-console')?.classList.add('module-exchanging');
    const leave = clip.animate([
      { transform: startTransform, opacity: startOpacity, transformOrigin: '50% 50%' },
      { transform: `translate3d(${exitX}px, 0, 0) scale(0.59)`, opacity: 0, transformOrigin: '50% 50%' }
    ], { duration: Math.round(duration * 0.47), easing, fill: 'both' });

    const enter = stageEl.animate([
      { transform: `translate3d(${enterX}px, 0, 0) scale(0.68)`, opacity: 0.9, transformOrigin: '50% 50%' },
      { transform: 'translate3d(0, 0, 0) scale(1)', opacity: 1, transformOrigin: '50% 50%' }
    ], { duration, easing, fill: 'both' });

    const handoff = { clip, enter, leave };
    activeHandoffs.set(stageEl, handoff);
    leave.onfinish = () => {
      if (activeHandoffs.get(stageEl) !== handoff) return;
      clip.remove();
      leave.cancel();
      handoff.clip = handoff.leave = null;
    };
    enter.onfinish = enter.oncancel = () => {
      if (activeHandoffs.get(stageEl) === handoff) clearDepthHandoff(stageEl);
    };
    return;
  }

  previous.setAttribute('data-aether-exiting', 'true');
  previous.setAttribute('aria-hidden', 'true');
  previous.inert = true;
  previous.style.position = 'absolute';
  previous.style.inset = '0';
  previous.style.padding = 'inherit';
  previous.style.pointerEvents = 'none';

  stageEl.append(nextNode);

  const exitAnim = previous.animate([
    { transform: 'translate3d(0, 0, 0) scale(1)', opacity: 1 },
    { transform: `translate3d(${exitX}px, 0, 0) scale(0.59)`, opacity: 0 }
  ], { duration: Math.round(duration * 0.47), easing, fill: 'forwards' });

  activeExitAnims.set(previous, exitAnim);
  const cleanup = () => {
    activeExitAnims.delete(previous);
    previous.remove();
  };
  exitAnim.finished.then(cleanup, cleanup);

  nextNode.animate([
    { transform: `translate3d(${enterX}px, 0, 0) scale(0.68)`, opacity: 0 },
    { transform: 'translate3d(0, 0, 0) scale(1)', opacity: 1 }
  ], { duration, easing });
}

// --- src/motion/island.js ---
/**
 * Aether Island & Ball Morph Engine
 *
 * Two-stage liquid morph shell & dual-track floating ball flight:
 * 1. Window <-> Dynamic Island two-stage liquid morph shell:
 *    - Minimize: 190ms cubic tuck into compact capsule -> sampleIslandSpring(340, 24, 22) bloom
 *    - Expand: optional 90ms tactile press (0.955) -> sampleIslandSpring(320, 28, 28) spring expand
 * 2. Window <-> 3D Floating Ball dual-track flight morph:
 *    - 420ms curved scale/translate flight into ball center + 460ms ball pop-reveal (0.82 -> 1.1 -> 1)
 */

function createWindowMorphController({
  shadow,
  consoleEl,
  ballEl,
  islandAuraEl,
  getState,
  applyMinimizedState,
  applyOpenState,
  applyGeometry,
  syncAuraPosition,
  lockAura = () => {}
}) {
  let islandMorphState = null;
  let windowToBallAnim = null;
  let ballRevealAnim = null;
  let windowAuraAnim = null;
  let closingToBall = false;
  let pendingOpen = null;

  function cancelIslandMorph() {
    if (!islandMorphState) return;
    const { shell, shellAnim, fadeAnim, pressAnim } = islandMorphState;
    islandMorphState = null;
    lockAura(false);
    pressAnim?.cancel();
    if(shellAnim){shellAnim.onfinish=null;shellAnim.oncancel=null;shellAnim.cancel();}
    fadeAnim?.cancel();
    shell?.remove();
    consoleEl.classList.remove('island-morphing');
    consoleEl.style.removeProperty('opacity');
    consoleEl.style.removeProperty('scale');
    syncAuraPosition();
  }

  function animateMinimized(targetMinimized, opts = {}) {
    const target = Boolean(targetMinimized);
    if (pendingOpen !== null) return;
    cancelIslandMorph();
    const state = getState();
    if (target === state.minimized) return;

    const reduced = typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (reduced || !state.open || typeof consoleEl.animate !== 'function') {
      applyMinimizedState(target);
      applyGeometry();
      syncAuraPosition();
      return;
    }

    const readRadius = (el, r, fallback) => {
      const raw = parseFloat(getComputedStyle(el).borderRadius);
      const val = Number.isFinite(raw) ? raw : fallback;
      return Math.max(0, Math.min(val, r.width / 2, r.height / 2));
    };

    const startMorph = (overrideFromRect) => {
      const fromRect = overrideFromRect || consoleEl.getBoundingClientRect();
      const fromR = readRadius(consoleEl, fromRect, state.minimized ? 27 : 28);

      // Match LaiKe: the detached window aura is hidden for the shell handoff.
      consoleEl.classList.add('island-morphing');
      syncAuraPosition();
      applyMinimizedState(target);
      applyGeometry();

      const toRect = consoleEl.getBoundingClientRect();
      const toR = readRadius(consoleEl, toRect, target ? 27 : 28);
      if (!fromRect.width || !fromRect.height || !toRect.width || !toRect.height) {
        consoleEl.classList.remove('island-morphing');
        lockAura(false); syncAuraPosition();
        return;
      }

      const shell = document.createElement('div');
      shell.className = target ? 'aether-island-morph-shell' : 'aether-island-morph-shell is-expanding';
      shell.dataset.aetherTheme = consoleEl.dataset.aetherTheme || 'iris';
      shell.dataset.theme = consoleEl.dataset.theme || 'light';
      shadow.append(shell);

      syncAuraPosition();
      consoleEl.style.opacity = '0';

      let frames;
      let totalDuration;
      let handoffAt;

      if (target) {
        const compactW = Math.round(Math.min(188, Math.max(120, toRect.width * 0.42)));
        const compactH = Math.min(44, toRect.height);
        const compactRect = {
          left: toRect.left + (toRect.width - compactW) / 2,
          top: toRect.top + (toRect.height - compactH) / 2,
          width: compactW,
          height: compactH,
          r: compactH / 2
        };
        const tuckSteps = 12;
        const bloom = sampleIslandSpring(340, 24, 22);
        const tuckMs = 190;
        totalDuration = tuckMs + bloom.duration;
        const split = tuckMs / totalDuration;
        handoffAt = split + (1 - split) * 0.78;
        frames = [];

        for (let i = 0; i <= tuckSteps; i++) {
          const u = i / tuckSteps;
          const e = u < 0.5 ? 4 * u * u * u : 1 - Math.pow(-2 * u + 2, 3) / 2;
          frames.push({
            offset: Number((u * split).toFixed(4)),
            left: `${(fromRect.left + (compactRect.left - fromRect.left) * e).toFixed(2)}px`,
            top: `${(fromRect.top + (compactRect.top - fromRect.top) * e).toFixed(2)}px`,
            width: `${Math.max(48, fromRect.width + (compactRect.width - fromRect.width) * e).toFixed(2)}px`,
            height: `${Math.max(40, fromRect.height + (compactRect.height - fromRect.height) * e).toFixed(2)}px`,
            borderRadius: `${Math.max(0, fromR + (compactRect.r - fromR) * e).toFixed(2)}px`,
            opacity: 1
          });
        }
        for (let i = 1; i < bloom.values.length; i++) {
          const u = i / (bloom.values.length - 1);
          const t = split + u * (1 - split);
          const p = t >= handoffAt ? 1 : bloom.values[i];
          const w = Math.max(48, compactRect.width + (toRect.width - compactRect.width) * p);
          const h = Math.max(40, compactRect.height + (toRect.height - compactRect.height) * p);
          const l = toRect.left + (toRect.width - w) / 2;
          const top = toRect.top + (toRect.height - h) / 2;
          const r = Math.max(0, compactRect.r + (toR - compactRect.r) * p);
          const opacity = t >= handoffAt ? Math.max(0, 1 - (t - handoffAt) / (1 - handoffAt)) : 1;
          frames.push({
            offset: Number(t.toFixed(4)),
            left: `${l.toFixed(2)}px`,
            top: `${top.toFixed(2)}px`,
            width: `${w.toFixed(2)}px`,
            height: `${h.toFixed(2)}px`,
            borderRadius: `${r.toFixed(2)}px`,
            opacity
          });
        }
      } else {
        const spring = sampleIslandSpring(320, 28, 28);
        totalDuration = spring.duration;
        handoffAt = 0.78;
        frames = spring.values.map((p, idx) => {
          const t = idx / (spring.values.length - 1);
          const settled = t >= handoffAt ? 1 : p;
          const w = Math.max(48, fromRect.width + (toRect.width - fromRect.width) * settled);
          const h = Math.max(44, fromRect.height + (toRect.height - fromRect.height) * settled);
          const l = fromRect.left + (toRect.left - fromRect.left) * settled;
          const top = fromRect.top + (toRect.top - fromRect.top) * settled;
          const r = Math.max(0, fromR + (toR - fromR) * settled);
          const opacity = t >= handoffAt ? Math.max(0, 1 - (t - handoffAt) / (1 - handoffAt)) : 1;
          return {
            left: `${l.toFixed(2)}px`,
            top: `${top.toFixed(2)}px`,
            width: `${w.toFixed(2)}px`,
            height: `${h.toFixed(2)}px`,
            borderRadius: `${r.toFixed(2)}px`,
            opacity
          };
        });
      }

      const shellAnim = shell.animate(frames, { duration: totalDuration, easing: 'linear', fill: 'forwards' });
      const fadeDelay = Math.round(totalDuration * handoffAt);
      const fadeDuration = Math.max(75, totalDuration - fadeDelay);
      const fadeAnim = consoleEl.animate(
        [{ opacity: 0 }, { opacity: 1 }],
        { duration: fadeDuration, delay: fadeDelay, easing: 'ease-out', fill: 'forwards' }
      );

      const morph = { shell, shellAnim, fadeAnim };
      islandMorphState = morph;
      const finish = () => {
        if (islandMorphState !== morph) return;
        cancelIslandMorph();
      };
      shellAnim.onfinish = finish;
      shellAnim.oncancel = finish;
    };

    if (!target && opts.pressFeedback) {
      const morph = {};
      islandMorphState = morph;
      consoleEl.classList.add('island-morphing');
      syncAuraPosition();
      const pressAnim = consoleEl.animate(
        [{ scale: '1' }, { scale: '0.955' }],
        { duration: 90, easing: 'cubic-bezier(0.25, 0.8, 0.25, 1)', fill: 'forwards' }
      );
      morph.pressAnim = pressAnim;
      pressAnim.onfinish = () => {
        if (islandMorphState !== morph) return;
        const pressedRect = consoleEl.getBoundingClientRect();
        pressAnim.cancel();
        islandMorphState = null;
        startMorph(pressedRect);
      };
      return;
    }

    startMorph();
  }

  function ballTransitionFrames(frame, ball) {
    const x = ball.left + ball.width / 2 - (frame.left + frame.width / 2);
    const y = ball.top + ball.height / 2 - (frame.top + frame.height / 2);
    const scale = ball.width / Math.max(frame.width, frame.height);
    return [
      {
        transformOrigin: 'center',
        transform: 'translate(0, 0) scale(1)',
        borderRadius: getComputedStyle(consoleEl).borderRadius,
        opacity: 1
      },
      {
        transformOrigin: 'center',
        transform: `translate(${x}px, ${y}px) scale(${scale})`,
        borderRadius: '50%',
        opacity: 0
      }
    ];
  }

  function animateWindowToBall(targetOpen) {
    const open = Boolean(targetOpen);
    const state = getState();
    const wasClosing = closingToBall;
    if (open === state.open && !wasClosing) return;

    cancelIslandMorph();
    windowAuraAnim?.cancel();
    windowAuraAnim = null;
    windowToBallAnim?.cancel();
    ballRevealAnim?.cancel();
    windowToBallAnim = null;
    closingToBall = false;

    const moveFocus = (open ? ballEl : consoleEl).contains(shadow.activeElement);
    const finish = () => {
      pendingOpen = null; lockAura(false);
      consoleEl.inert = false;
      applyOpenState(open);
      if (moveFocus) (open ? shadow.getElementById("closeBtn") : ballEl)?.focus({preventScroll:true});
    };

    const reduced = typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (typeof consoleEl.animate !== 'function' || reduced || (open && wasClosing)) {
      finish();
      return;
    }

    ballEl.hidden = false;
    const ball = ballEl.getBoundingClientRect();
    if (open) applyOpenState(true);
    const frame = consoleEl.getBoundingClientRect();
    if (!frame.width || !frame.height || !ball.width || !ball.height) {
      finish();
      return;
    }

    const frames = ballTransitionFrames(frame, ball);
    if (open) {
      frames.reverse();
      frames[0].opacity = 1;
    } else {
      ballRevealAnim = ballEl.animate([
        { opacity: 0, scale: '0.82' },
        { opacity: 0, scale: '0.82', offset: 0.5 },
        { opacity: 1, scale: '1.1', offset: 0.84 },
        { opacity: 1, scale: '1' }
      ], { duration: 460 });
    }

    pendingOpen = open;
    islandAuraEl.classList.remove("layout-transition");
    lockAura(true);
    consoleEl.inert = true;
    closingToBall = !open;
    const timing = {
      duration: 420,
      easing: open ? 'cubic-bezier(.22, .72, .28, 1)' : 'cubic-bezier(.45, .02, .32, 1)',
      fill: 'forwards'
    };

    if (islandAuraEl && !islandAuraEl.hidden && typeof islandAuraEl.animate === 'function') {
      const auraOpacity = Number(getComputedStyle(islandAuraEl).opacity ?? 1);
      const auraFrames = ballTransitionFrames(frame, ball).map((key, i) => ({
        ...key,
        opacity: i === 0 ? (open ? 1 : auraOpacity) : 0
      }));
      if (open) auraFrames.reverse();
      windowAuraAnim = islandAuraEl.animate(auraFrames, timing);
    }

    const anim = consoleEl.animate(frames, timing);
    windowToBallAnim = anim;
    anim.onfinish = () => {
      if (windowToBallAnim !== anim) return;
      windowToBallAnim = null;
      closingToBall = false;
      anim.cancel();
      windowAuraAnim?.cancel();
      windowAuraAnim = null;
      finish();
    };
  }

  return {
    animateMinimized,
    animateWindowToBall,
    settle() {
      cancelIslandMorph();
      if (pendingOpen !== null) { const target=pendingOpen; pendingOpen=null; windowToBallAnim?.cancel(); windowToBallAnim=null; windowAuraAnim?.cancel(); ballRevealAnim?.cancel(); closingToBall=false; lockAura(false); consoleEl.inert=false; applyOpenState(target); }
    },
    cancel() {
      cancelIslandMorph();
      windowToBallAnim?.cancel();
      ballRevealAnim?.cancel();
      windowAuraAnim?.cancel();
    }
  };
}

// --- src/motion/responsive.js ---
/**
 * Aether Adaptive & Conditional Motion
 *
 * Breakpoint FLIP transitions, list reorder, and accordion choreography:
 * - Responsive FLIP transition across large / medium / small layout breakpoints (280ms)
 * - FLIP list / grid reorder animation
 * - Smooth <details class="aether-details"> expand/collapse motion
 */

const responsiveAnimations = new WeakMap();

const DEFAULT_PARTICIPANTS = [
  '.aether-topbar .aether-menu-toggle',
  '.aether-topbar .aether-crumb',
  '.aether-topbar .aether-top-controls',
  '.aether-page-head > *',
  '.aether-grid > *',
  '.aether-row > *',
  '.aether-card'
].join(',');

function captureResponsiveMotion(consoleEl, currentLayout, nextLayout, { open = true, minimized = false } = {}) {
  if (!consoleEl || !currentLayout || currentLayout === nextLayout || minimized || !open) return null;
  if (typeof consoleEl.animate !== 'function') return null;
  if (typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return null;

  const frame = consoleEl.getBoundingClientRect();
  const items = new Map();
  for (const node of consoleEl.querySelectorAll(DEFAULT_PARTICIPANTS)) {
    if (items.size >= 96) break;
    const rect = node.getBoundingClientRect();
    if (rect.height && (rect.bottom < frame.top || rect.top > frame.bottom)) continue;
    items.set(node, {
      x: rect.left - frame.left,
      y: rect.top - frame.top,
      visible: Boolean(rect.width && rect.height),
      width: rect.width,
      height: rect.height
    });
  }
  return items;
}

function finishResponsiveMotion(consoleEl, items) {
  if (!consoleEl || !items || !items.size) return;
  const frame = consoleEl.getBoundingClientRect();
  const pending = [];

  for (const node of items.keys()) responsiveAnimations.get(node)?.cancel();

  for (const [node, before] of items) {
    if (!node.isConnected) continue;
    const rect = node.getBoundingClientRect();
    if (!rect.width || !rect.height) continue;
    if (rect.bottom < frame.top || rect.top > frame.bottom) continue;
    const dx = before.x - (rect.left - frame.left);
    const dy = before.y - (rect.top - frame.top);
    if (before.visible && Math.abs(dx) < 3 && Math.abs(dy) < 3) continue;
    if (pending.some((item) => item.node.contains(node))) continue;
    pending.push({ node, before, dx, dy });
  }

  for (const { node, before, dx, dy } of pending) {
    const anim = node.animate([
      {
        translate: before.visible
          ? `${Math.max(-100, Math.min(100, dx))}px ${Math.max(-90, Math.min(90, dy))}px`
          : '0 6px',
        opacity: before.visible ? 1 : 0
      },
      { translate: '0 0', opacity: 1 }
    ], { duration: 280, easing: 'cubic-bezier(.22, .8, .25, 1)' });
    responsiveAnimations.set(node, anim);
  }
}

function animateReorder(container, mutateFn, { duration = 260 } = {}) {
  if (!container || typeof mutateFn !== 'function') return;
  const reduced = typeof window !== 'undefined' &&
    window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
  const children = [...container.children];
  const before = new Map(children.map((el) => [el, el.getBoundingClientRect()]));
  mutateFn();
  if (reduced) return;
  for (const el of container.children) {
    const prev = before.get(el);
    if (!prev || typeof el.animate !== 'function') continue;
    const next = el.getBoundingClientRect();
    const dx = prev.left - next.left;
    const dy = prev.top - next.top;
    if (Math.abs(dx) < 1 && Math.abs(dy) < 1) continue;
    el.animate([
      { transform: `translate3d(${dx}px, ${dy}px, 0)` },
      { transform: 'translate3d(0, 0, 0)' }
    ], { duration, easing: 'cubic-bezier(.22, 1, .36, 1)' });
  }
}

function installDetailsMotion(root) {
  if (!root) return () => {};
  const active = new Map();

  const onClick = (e) => {
    const summary = e.target?.closest?.('details.aether-details > summary');
    if (!summary) return;
    const details = summary.parentElement;
    const body = summary.nextElementSibling;
    if (!details || !body || typeof body.animate !== 'function') return;
    if (typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return;

    e.preventDefault();
    const previous=active.get(details);
    const isOpen=previous ? !previous.target : !details.open;
    const from=details.getBoundingClientRect().height;
    const opacity=details.open?Number(getComputedStyle(body).opacity):0;
    if(previous){previous.anim.onfinish=null;previous.anim.cancel();previous.fade.cancel();}
    details.open=isOpen;
    const to=details.getBoundingClientRect().height;
    details.open=true;
    const timing={duration:240,easing:'cubic-bezier(.22,1,.36,1)',fill:'both'};
    const anim=details.animate([{height:from+'px',overflow:'hidden'},{height:to+'px',overflow:'hidden'}],timing);
    const fade=body.animate([{opacity},{opacity:isOpen?1:0}],timing);
    const entry={anim,fade,target:isOpen};active.set(details,entry);
    anim.onfinish=()=>{if(active.get(details)!==entry)return;details.open=isOpen;active.delete(details);anim.cancel();fade.cancel();};


  };

  root.addEventListener('click', onClick);
  return () => {root.removeEventListener('click',onClick);for(const [details,{anim,fade,target}] of active){anim.onfinish=null;anim.cancel();fade.cancel();details.open=target;}active.clear();};
}

// --- src/shell/icons.js ---
/**
 * Aether UI · Crisp 24×24 Stroke SVG Icon Set
 */

const AETHER_ICONS = {
  spark: '<path d="M12 2.8c.5 4.2 2 6.4 6.2 7.2-4.2.8-5.7 3-6.2 7.2-.5-4.2-2-6.4-6.2-7.2 4.2-.8 5.7-3 6.2-7.2Z"/><path d="M19 15.4c.2 1.7.9 2.6 2.6 3-1.7.4-2.4 1.3-2.6 3-.2-1.7-.9-2.6-2.6-3 1.7-.4 2.4-1.3 2.6-3Z"/>',
  home: '<path d="M3 10.7 12 3.5l9 7.2"/><path d="M5.5 9.4V20.5h13V9.4"/><path d="M9.7 20.5v-6.2h4.6v6.2"/>',
  console: '<rect x="2.75" y="3.75" width="18.5" height="16.5" rx="4.2"/><path d="M3.2 8.8h17.6"/><circle cx="6.4" cy="6.3" r=".8" fill="currentColor" stroke="none"/><circle cx="9.2" cy="6.3" r=".8" fill="currentColor" stroke="none"/><path d="M7.5 12v5M12 11.4v5.6M16.5 12.8v4.2"/><circle cx="7.5" cy="14" r="1.35" fill="currentColor" stroke="none"/><circle cx="12" cy="15.2" r="1.35" fill="currentColor" stroke="none"/><circle cx="16.5" cy="13.3" r="1.35" fill="currentColor" stroke="none"/>',
  layers: '<path d="m12 3 9 5-9 5-9-5Z"/><path d="m3 12 9 5 9-5"/><path d="m3 16 9 5 9-5"/>',
  palette: '<circle cx="12" cy="12" r="9"/><circle cx="9" cy="10" r="1.1" fill="currentColor" stroke="none"/><circle cx="13" cy="8.5" r="1.1" fill="currentColor" stroke="none"/><circle cx="15.5" cy="11.5" r="1.1" fill="currentColor" stroke="none"/><path d="M12.5 16.5a2 2 0 1 0 2-2"/>',
  sliders: '<path d="M4 7h16M4 12h16M4 17h16"/><circle cx="9" cy="7" r="2" fill="currentColor"/><circle cx="15" cy="12" r="2" fill="currentColor"/><circle cx="10" cy="17" r="2" fill="currentColor"/>',
  terminal: '<rect x="3" y="4" width="18" height="16" rx="3"/><path d="m7.5 9.5 3 2.5-3 2.5M12.5 14.5h4"/>',
  sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2.4v2.2M12 19.4v2.2M2.4 12h2.2M19.4 12h2.2M5.2 5.2l1.6 1.6M17.2 17.2l1.6 1.6M18.8 5.2l-1.6 1.6M6.8 17.2l-1.6 1.6"/>',
  moon: '<path d="M20 14.4A8.4 8.4 0 0 1 9.6 4a8.4 8.4 0 1 0 10.4 10.4Z"/>',
  monitor: '<rect x="3" y="4" width="18" height="12" rx="2.5"/><path d="M8.5 20h7M12 16v4"/>',
  minus: '<path d="M5 12h14"/>',
  close: '<path d="m6 6 12 12M18 6 6 18"/>',
  menu: '<path d="M4 7h16M4 12h16M4 17h16"/>',
  play: '<path d="m8.4 5.6 9.4 6.4-9.4 6.4Z"/>',
  pause: '<path d="M8 5v14M16 5v14"/>',
  check: '<path d="m5 12.4 4.4 4.4L19 6.8"/>',
  chevron: '<path d="m9 6 6 6-6 6"/>',
  arrowUp: '<path d="M12 19V5"/><path d="m6.5 10.5 5.5-5.5 5.5 5.5"/>',
  bolt: '<path d="M13 2.5 4.8 13h6.4L10.5 21.5 19.2 11h-6.4Z"/>'
};

function icon(name, cls = '') {
  const body = AETHER_ICONS[name] || AETHER_ICONS.spark;
  return `<svg class="aether-ico ${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${body}</svg>`;
}

// --- src/shell/toast.js ---
/**
 * Aether UI · Floating Toast Manager
 */

function escapeHTML(text) {
  return String(text ?? '')
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;');
}

function createToastManager(container) {
  const timers = new Set(), frames = new Set();
  const later = (fn,ms) => { const id=setTimeout(()=>{timers.delete(id);fn();},ms);timers.add(id); };
  function toast(message, type = 'info', duration = 2600) {
    if (!container) return;
    const item = document.createElement('div');
    item.className = `aether-toast ${type}`;
    const glyph = type === 'error' ? '!' : type === 'success' ? '✓' : 'i';
    item.innerHTML = `<span class="aether-toast-glyph">${glyph}</span><span>${escapeHTML(message)}</span>`;
    container.append(item);
    const frame=requestAnimationFrame(()=>{frames.delete(frame);item.classList.add('in');});frames.add(frame);
    later(() => {
      item.classList.remove('in');
      later(() => item.remove(), 260);
    }, duration);
  }
  toast.destroy=()=>{timers.forEach(clearTimeout);frames.forEach(cancelAnimationFrame);timers.clear();frames.clear();container?.replaceChildren();};
  return toast;
}

// --- src/shell/scrollbar.js ---
/**
 * Aether Overlay Scrollbar
 *
 * Floating draggable scrollbar thumb with track-click jump and wheel passthrough.
 */

function installOverlayScrollbar({ consoleEl, contentEl, trackEl, thumbEl, isVisible = () => true }) {
  if (!consoleEl || !contentEl || !trackEl || !thumbEl) {
    return { sync() {}, destroy() {} };
  }

  let metrics = null;
  let thumbTop = -1;
  let thumbHeight = -1;
  let drag = null;

  const setThumbOffset = (nextTop) => {
    const rounded = Math.round(nextTop * 10) / 10;
    if (thumbTop !== rounded) {
      thumbTop = rounded;
      thumbEl.style.transform = `translate3d(0, ${rounded}px, 0)`;
    }
  };

  const renderThumb = (scrollTop) => {
    if (!metrics || drag) return;
    const { maxScroll, maxThumbTop } = metrics;
    const clamped = Math.max(0, Math.min(maxScroll, scrollTop));
    setThumbOffset(maxScroll > 0 ? (clamped / maxScroll) * maxThumbTop : 0);
  };

  const hide = () => {
    metrics = null;
    if (!drag) {
      trackEl.hidden = true;
      consoleEl.classList.remove('has-content-scrollbar');
    }
  };

  const sync = () => {
    if (!isVisible()) { hide(); return; }
    const clientHeight = contentEl.clientHeight;
    const scrollHeight = contentEl.scrollHeight;
    const maxScroll = scrollHeight - clientHeight;
    if (clientHeight <= 0 || maxScroll <= 2) { hide(); return; }

    trackEl.hidden = false;
    consoleEl.classList.add('has-content-scrollbar');
    const trackHeight = trackEl.clientHeight || Math.max(0, clientHeight - 28);
    const nextThumbH = Math.min(trackHeight, Math.max(36, Math.round((clientHeight / scrollHeight) * trackHeight)));
    if (thumbHeight !== nextThumbH) {
      thumbHeight = nextThumbH;
      thumbEl.style.height = `${nextThumbH}px`;
    }
    metrics = {
      trackHeight,
      thumbHeight: nextThumbH,
      maxThumbTop: Math.max(0, trackHeight - nextThumbH),
      maxScroll
    };
    if (!drag) renderThumb(contentEl.scrollTop);
  };

  const onPointerDown = (e) => {
    if (!e.isPrimary || e.button !== 0 || drag) return;
    sync();
    if (!metrics || metrics.maxScroll <= 0) return;
    const { thumbHeight: th, maxThumbTop, maxScroll } = metrics;
    const onThumb = e.target === thumbEl || Boolean(e.target.closest?.('.aether-scrollbar-thumb'));
    let startThumbTop = thumbTop >= 0 ? thumbTop : 0;
    if (!onThumb && maxThumbTop > 0) {
      const rect = trackEl.getBoundingClientRect();
      startThumbTop = Math.max(0, Math.min(maxThumbTop, e.clientY - rect.top - th / 2));
      contentEl.scrollTop = (startThumbTop / maxThumbTop) * maxScroll;
      setThumbOffset(startThumbTop);
    }
    drag = { id: e.pointerId, startY: e.clientY, startThumbTop, maxThumbTop };
    trackEl.classList.add('dragging');
    consoleEl.classList.add('is-dragging');
    trackEl.setPointerCapture?.(e.pointerId);
    e.preventDefault();
    e.stopPropagation();
  };

  const onPointerMove = (e) => {
    if (!drag || drag.id !== e.pointerId) return;
    const maxScroll = Math.max(0, contentEl.scrollHeight - contentEl.clientHeight);
    if (drag.maxThumbTop <= 0 || maxScroll <= 0) return;
    const nextTop = Math.max(0, Math.min(drag.maxThumbTop, drag.startThumbTop + e.clientY - drag.startY));
    contentEl.scrollTop = (nextTop / drag.maxThumbTop) * maxScroll;
    if (metrics) metrics.maxScroll = maxScroll;
    setThumbOffset(nextTop);
  };

  const finishDrag = (e) => {
    if (!drag || (e && e.pointerId !== undefined && drag.id !== e.pointerId)) return;
    const pid = drag.id;
    drag = null;
    trackEl.classList.remove('dragging');
    consoleEl.classList.remove('is-dragging');
    if (trackEl.hasPointerCapture?.(pid)) trackEl.releasePointerCapture(pid);
  };

  const onWheel = (e) => {
    e.stopPropagation();
    if (!metrics) return;
    const scale = e.deltaMode === 1 ? 16 : e.deltaMode === 2 ? contentEl.clientHeight : 1;
    contentEl.scrollTop += e.deltaY * scale;
  };

  const onScroll = () => renderThumb(contentEl.scrollTop);

  contentEl.addEventListener('scroll', onScroll, { passive: true });
  trackEl.addEventListener('pointerdown', onPointerDown);
  trackEl.addEventListener('pointermove', onPointerMove);
  trackEl.addEventListener('pointerup', finishDrag);
  trackEl.addEventListener('pointercancel', finishDrag);
  trackEl.addEventListener('lostpointercapture', finishDrag);
  trackEl.addEventListener('wheel', onWheel, { passive: true });
  window.addEventListener('blur', finishDrag);

  const ro = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(sync) : null;
  ro?.observe(contentEl);

  return {
    sync,
    destroy() {
      ro?.disconnect();
      contentEl.removeEventListener('scroll', onScroll);
      trackEl.removeEventListener('pointerdown', onPointerDown);
      trackEl.removeEventListener('pointermove', onPointerMove);
      trackEl.removeEventListener('pointerup', finishDrag);
      trackEl.removeEventListener('pointercancel', finishDrag);
      trackEl.removeEventListener('lostpointercapture', finishDrag);
      trackEl.removeEventListener('wheel', onWheel);
      window.removeEventListener('blur', finishDrag);
    }
  };
}

// --- src/components/widgets.js ---
/** Generic Aether widgets; no merchant or storage dependencies. */
function createVirtualQueue(container, {rowHeight=36, threshold=100, overscan=6, key=item=>item.id, render=(row,item)=>{row.textContent=String(item.label??item.id);}}={}) {
  let items=[], rows=new Map(), frame=0, disposed=false;
  const top=document.createElement('div'), bottom=document.createElement('div');
  top.setAttribute('aria-hidden','true'); bottom.setAttribute('aria-hidden','true');
  container.classList.add('aether-virtual-queue'); container.replaceChildren(top,bottom);
  function sync(){
    frame=0; if(disposed)return;
    const virtual=items.length>threshold;
    const start=virtual?Math.max(0,Math.floor(container.scrollTop/rowHeight)-overscan):0;
    const end=virtual?Math.min(items.length,Math.ceil((container.scrollTop+(container.clientHeight||180))/rowHeight)+overscan):items.length;
    const keep=new Set();
    let cursor=top;
    for(let i=start;i<end;i++){
      const item=items[i], id=key(item); keep.add(id);
      let entry=rows.get(id);
      if(!entry){const row=document.createElement('div');row.className='aether-queue-row';entry={row};rows.set(id,entry);}
      entry.row.style.height=rowHeight+'px';
      if(entry.item!==item){render(entry.row,item);entry.item=item;}
      if(cursor.nextSibling!==entry.row)cursor.after(entry.row); cursor=entry.row;
    }
    for(const [id,entry] of rows)if(!keep.has(id)){entry.row.remove();rows.delete(id);}
    top.style.height=start*rowHeight+'px'; bottom.style.height=(items.length-end)*rowHeight+'px';
  }
  const schedule=()=>{if(!frame&&!disposed)frame=requestAnimationFrame(sync);};
  container.addEventListener('scroll',schedule,{passive:true});
  const observer=typeof ResizeObserver!=='undefined'?new ResizeObserver(schedule):null;observer?.observe(container);
  return {setItems(next){items=[...next];container.scrollTop=Math.min(container.scrollTop,Math.max(0,items.length*rowHeight-container.clientHeight));sync();},update(id,patch){items=items.map(item=>key(item)===id?{...item,...patch}:item);sync();},sync,get size(){return items.length;},get mounted(){return rows.size;},destroy(){disposed=true;cancelAnimationFrame(frame);observer?.disconnect();container.removeEventListener('scroll',schedule);rows.clear();container.replaceChildren();}};
}

function createIncrementalLog(container,{limit=500}={}){
  container.classList.add('aether-incremental-log');container.setAttribute('role','log');
  const follow=()=>container.scrollHeight-container.clientHeight-container.scrollTop<24;
  return {append(message,type='info'){const atBottom=follow();const row=document.createElement('div');row.className='aether-log-row';row.dataset.level=type;row.textContent=String(message);container.append(row);while(container.children.length>limit)container.firstElementChild.remove();if(atBottom)container.scrollTop=container.scrollHeight;},bottom(){container.scrollTop=container.scrollHeight;},clear(){container.replaceChildren();},destroy(){container.replaceChildren();}};
}

const conditionalStates=new WeakMap();
function setConditionalVisible(node,visible,{duration=240,immediate=false}={}){
  const old=conditionalStates.get(node);
  const wasHidden=node.hidden;
  const style=getComputedStyle(node),parent=node.parentElement,ps=parent&&getComputedStyle(parent);
  const gap=ps&&((ps.display.includes('flex')&&ps.flexDirection==='column')||ps.display.includes('grid'))&&Array.from(parent.children).some(n=>n!==node&&!n.hidden)?parseFloat(ps.rowGap)||0:0;
  const props=['paddingTop','paddingBottom','borderTopWidth','borderBottomWidth','marginTop','marginBottom'];
  const from={height:(wasHidden?0:node.getBoundingClientRect().height)+'px',opacity:wasHidden?0:Number(style.opacity),overflow:'hidden',minHeight:'0px'};
  for(const prop of props)from[prop]=wasHidden?(prop==='marginBottom'?-gap+'px':'0px'):style[prop];
  if(old){old.onfinish=null;old.cancel();}
  conditionalStates.delete(node);
  node.hidden=false;
  if(immediate||!node.animate||document.hidden||window.matchMedia('(prefers-reduced-motion: reduce)').matches){node.hidden=!visible;return;}
  const natural=getComputedStyle(node),to={height:(visible?node.getBoundingClientRect().height:0)+'px',opacity:visible?1:0,overflow:'hidden',minHeight:'0px'};
  for(const prop of props)to[prop]=visible?natural[prop]:(prop==='marginBottom'?-gap+'px':'0px');
  const anim=node.animate([from,to],{duration,easing:'cubic-bezier(.22,1,.36,1)',fill:'both'});
  conditionalStates.set(node,anim);
  anim.onfinish=()=>{if(conditionalStates.get(node)!==anim)return;node.hidden=!visible;conditionalStates.delete(node);anim.cancel();};
}
function setConditionalGroup(nodes,flags,options){nodes.forEach((node,i)=>setConditionalVisible(node,!!flags[i],options));}

/** Aether calendar: Alpha22-style Monday-first, two-month range and popup. */
function createDateRangePicker(container,{start='',end='',single=false,popup=false,min='',max='',onChange=()=>{}}={}){
  const abort=new AbortController(),signal=abort.signal;
  const panel=document.createElement('div'),header=document.createElement('div'),body=document.createElement('div'),result=document.createElement('div');
  const trigger=document.createElement('button');
  container.classList.add('aether-calendar');
  panel.className='aether-calendar-panel';header.className='aether-calendar-head';body.className='aether-calendar-body';result.className='aether-calendar-result';
  trigger.type='button';trigger.className='aether-input aether-calendar-trigger';trigger.setAttribute('aria-haspopup','dialog');trigger.setAttribute('aria-expanded','false');
  panel.append(header,body,result);
  const parse=day=>new Date(day+'T00:00:00Z'),iso=d=>d.toISOString().slice(0,10);
  const shift=(day,n)=>iso(new Date(parse(day).getTime()+n*86400000));
  const monthAt=(day,n=0)=>{const d=parse(day);return iso(new Date(Date.UTC(d.getUTCFullYear(),d.getUTCMonth()+n,1)));};
  const today=new Intl.DateTimeFormat('sv-SE',{year:'numeric',month:'2-digit',day:'2-digit'}).format(new Date());
  let cursor=monthAt(start||min||today),first='',closeTimer,sideContent=null;
  container.replaceChildren();
  const label=day=>day.slice(0,4)+'年 '+Number(day.slice(5,7))+'月';
  const topLayer=popup&&typeof panel.showPopover==='function';
  if(topLayer)panel.popover='manual';
  if(popup){panel.classList.add('is-popup');panel.hidden=true;panel.setAttribute('role','dialog');panel.setAttribute('aria-label',single?'选择日期':'选择日期范围');container.append(trigger,panel);}
  else container.append(panel);
  function display(){const full=start?(single?start:start+' ～ '+(end||'选择结束日期')):(single?'选择日期':'开始日期 —— 结束日期');trigger.textContent=full;trigger.title=full;result.textContent=full;}
  function paint(hover=first){
    const pair=first?[first,hover||first].sort():[start,end||start];
    panel.classList.toggle('range-preview',!!first);
    for(const cell of body.querySelectorAll('button[data-day]')){
      const day=cell.dataset.day,valid=!cell.disabled,band=valid&&!!pair[0]&&day>=pair[0]&&day<=pair[1];
      cell.classList.toggle('in-range',band);cell.classList.toggle('endpoint',band&&pair.includes(day));
      cell.classList.toggle('range-start',band&&day===pair[0]);cell.classList.toggle('range-end',band&&day===pair[1]);
      cell.setAttribute('aria-pressed',String(band&&pair.includes(day)));
    }
  }
  function close(){clearTimeout(closeTimer);first='';if(!popup){paint();return;}if(topLayer&&panel.matches(':popover-open'))panel.hidePopover();panel.hidden=true;trigger.setAttribute('aria-expanded','false');}
  function position(){if(!popup||panel.hidden)return;const a=trigger.getBoundingClientRect(),w=Math.min(single?300:530,window.innerWidth-16);panel.style.width=w+'px';panel.style.left=Math.max(8,Math.min(a.left,window.innerWidth-w-8))+'px';panel.style.top=Math.max(8,Math.min(a.bottom+6,window.innerHeight-panel.offsetHeight-8))+'px';}
  function choose(day){if(!single&&!first){first=day;paint(day);return;}[start,end]=single?[day,day]:[first,day].sort();first='';display();paint();if(popup){close();trigger.focus();}onChange({start,end});}
  function draw(){
    header.replaceChildren();body.replaceChildren();
    function nav(symbol,name,offset){const btn=document.createElement('button');btn.type='button';btn.textContent=symbol;btn.className='aether-calendar-nav';btn.setAttribute('aria-label',name);const next=monthAt(cursor,offset);btn.disabled=!!((min&&next<monthAt(min))||(max&&next>monthAt(max)));btn.onclick=()=>{cursor=next;draw();header.querySelector('[aria-label="'+name+'"]')?.focus();};header.append(btn);}
    nav('«','上一年',-12);nav('‹','上一月',-1);
    const title=document.createElement('strong');title.textContent=single?label(cursor):label(cursor)+' · '+label(monthAt(cursor,1));header.append(title);
    nav('›','下一月',1);nav('»','下一年',12);
    for(const month of single?[cursor]:[cursor,monthAt(cursor,1)]){
      const grid=document.createElement('div');grid.className='aether-calendar-grid';body.append(grid);
      for(const weekday of '一二三四五六日'){const el=document.createElement('span');el.textContent=weekday;grid.append(el);}
      const monday=shift(month,1-(parse(month).getUTCDay()||7));
      for(let i=0;i<42;i++){const day=shift(monday,i),b=document.createElement('button');b.type='button';b.className='aether-calendar-day';b.dataset.day=day;b.textContent=Number(day.slice(-2));b.setAttribute('aria-label',day);
        const outside=day.slice(0,7)!==month.slice(0,7);b.disabled=outside||!!(min&&day<min)||!!(max&&day>max);b.classList.toggle('outside',outside);b.classList.toggle('today',day===today);
        b.onclick=()=>choose(day);b.onpointerenter=b.onfocus=()=>{if(!b.disabled)paint(day);};grid.append(b);}
    }
    applySideContent();paint();position();
  }
  function applySideContent(){
    const grids=Array.from(body.querySelectorAll(".aether-calendar-grid"));
    for(const grid of grids)grid.hidden=false;
    if(!sideContent)return;
    const grid=grids[sideContent.index];if(grid){grid.hidden=true;grid.after(sideContent.node);}
  }
  function setSideContent(index,node){if(sideContent)sideContent.node.remove();sideContent=node?{index,node}:null;applySideContent();}
  function open(){if(!popup||!panel.hidden)return;cursor=monthAt(start||min||today);panel.hidden=false;if(topLayer)panel.showPopover();trigger.setAttribute('aria-expanded','true');draw();}
  function scheduleClose(){clearTimeout(closeTimer);closeTimer=setTimeout(()=>{if(!first&&!panel.matches(':hover')&&!trigger.matches(':hover')&&!panel.contains(container.getRootNode().activeElement))close();},320);}
  if(popup){
    trigger.onclick=()=>{open();panel.querySelector('button:not(:disabled)')?.focus();};
    trigger.onpointerenter=()=>{clearTimeout(closeTimer);open();};trigger.onpointerleave=scheduleClose;
    panel.onpointerenter=()=>clearTimeout(closeTimer);panel.onpointerleave=scheduleClose;
    document.addEventListener('pointerdown',e=>{if(!e.composedPath().includes(container))close();},{capture:true,signal});
    container.getRootNode().addEventListener('keydown',e=>{if(e.key==='Escape'&&!panel.hidden){close();trigger.focus();}},{signal});
    window.addEventListener('resize',position,{signal});
    document.addEventListener('visibilitychange',()=>{if(document.hidden)close();},{signal});
  }else body.onpointerleave=()=>paint();
  display();draw();
  return {get value(){return {start,end};},get pending(){return !!first;},setSideContent,open,close,restore(value){start=value.start||'';end=value.end||'';first='';cursor=monthAt(start||min||today);display();draw();},destroy(){close();abort.abort();container.replaceChildren();}};
}
/** Shared clock, one trigger and one three-column panel (no native selects). */
function createTimePicker(container,{value='00:00',seconds=value.split(':').length===3,inline=false,onChange=()=>{}}={}){
  const abort=new AbortController(), signal=abort.signal;
  const normalize=v=>[23,59,59].slice(0,seconds?3:2).map((max,i)=>String(Math.max(0,Math.min(max,Math.trunc(Number(String(v).split(':')[i]))||0))).padStart(2,'0')).join(':');
  value=normalize(value);
  container.classList.add('aether-clock');
  const trigger=document.createElement('button'),panel=document.createElement('div');
  trigger.type='button';trigger.className='aether-input aether-clock-trigger';trigger.setAttribute('aria-haspopup','dialog');
  panel.className='aether-calendar-panel aether-clock-panel';panel.hidden=true;panel.setAttribute('role','dialog');panel.setAttribute('aria-label','选择时间');
  const topLayer=!inline&&typeof panel.showPopover==='function';if(topLayer)panel.popover='manual';
  const columns=document.createElement('div');columns.className='aether-clock-columns';
  const lists=[];
  for(const [i,max] of [23,59,59].slice(0,seconds?3:2).entries()){
    const col=document.createElement('div'),label=document.createElement('span'),list=document.createElement('div');
    label.textContent=['时','分','秒'][i];list.className='aether-clock-list';list.setAttribute('aria-label',label.textContent);
    for(let n=0;n<=max;n++){const b=document.createElement('button');b.type='button';b.textContent=String(n).padStart(2,'0');b.onclick=()=>{const parts=value.split(':');parts[i]=b.textContent;value=parts.join(':');paint();onChange(value);};list.append(b);}
    col.append(label,list);columns.append(col);lists.push(list);
  }
  const done=document.createElement('button');done.type='button';done.className='aether-btn sm primary';done.textContent='确定';done.onclick=()=>{close();trigger.focus();};
  panel.append(columns,done);container.replaceChildren(trigger,panel);
  if(inline){panel.classList.add("is-inline");container.replaceChildren(panel);panel.hidden=false;done.hidden=true;}
  function paint(){trigger.textContent=value;lists.forEach((list,i)=>Array.from(list.children).forEach(b=>b.setAttribute('aria-pressed',String(b.textContent===value.split(':')[i]))));}
  function position(){if(panel.hidden)return;const r=trigger.getBoundingClientRect(),w=Math.min(seconds?288:230,window.innerWidth-16);panel.style.width=w+'px';panel.style.left=Math.max(8,Math.min(r.left,window.innerWidth-w-8))+'px';panel.style.top=Math.max(8,Math.min(r.bottom+6,window.innerHeight-panel.offsetHeight-8))+'px';}
  function open(){if(!panel.hidden)return;panel.hidden=false;if(topLayer)panel.showPopover();trigger.setAttribute('aria-expanded','true');position();lists.forEach(list=>{const active=list.querySelector('[aria-pressed="true"]');list.scrollTop=active.offsetTop-list.clientHeight/2+active.offsetHeight/2;});}
  function close(){if(inline)return;if(topLayer&&panel.matches(':popover-open'))panel.hidePopover();panel.hidden=true;trigger.setAttribute('aria-expanded','false');}
  trigger.onclick=()=>panel.hidden?open():close();
  document.addEventListener('pointerdown',e=>{if(!e.composedPath().includes(container))close();},{capture:true,signal});
  container.getRootNode().addEventListener('keydown',e=>{if(e.key==='Escape'&&!panel.hidden){close();trigger.focus();}},{signal});
  window.addEventListener('resize',position,{signal});
  document.addEventListener('visibilitychange',()=>{if(document.hidden)close();},{signal});
  if(!inline)close();paint();
  return {get value(){return value;},open,close,restore(v){value=normalize(v);paint();},destroy(){close();abort.abort();container.replaceChildren();}};
}
/** Date and clock share one outer frame, reusing the individual pickers. */
function createDateTimePicker(container,{date='',time='00:00:00',min='',max='',onChange=()=>{}}={}){
  container.classList.add('aether-datetime');
  const day=document.createElement('div'),clock=document.createElement('div');container.replaceChildren(day,clock);
  const emit=()=>onChange({date:calendar.value.start,time:picker.value});
  const calendar=createDateRangePicker(day,{start:date,end:date,single:true,popup:true,min,max,onChange:emit});
  const picker=createTimePicker(clock,{value:time,seconds:true,onChange:emit});
  return {get value(){return {date:calendar.value.start,time:picker.value};},restore(v){calendar.restore({start:v.date,end:v.date});picker.restore(v.time);},destroy(){calendar.destroy();picker.destroy();container.replaceChildren();}};
}
/** One fused range popup, with a shared calendar and start/end clock panes. */
function createDateTimeRangePicker(container,{startDate='',endDate='',startTime='00:00:00',endTime='23:59:59',min='',max='',onChange=()=>{}}={}){
  const abort=new AbortController(),signal=abort.signal;
  let committed={startDate,endDate,startTime,endTime},draft={...committed},side='';
  const trigger=document.createElement('button'),panel=document.createElement('div'),dateHost=document.createElement('div'),timeHost=document.createElement('div'),foot=document.createElement('div'),error=document.createElement('div');
  container.classList.add('aether-calendar','aether-datetime-range');
  trigger.type='button';trigger.className='aether-input aether-calendar-trigger';trigger.setAttribute('aria-haspopup','dialog');
  panel.className='aether-calendar-panel aether-fused-panel is-popup';panel.hidden=true;panel.setAttribute('role','dialog');panel.setAttribute('aria-label','选择日期时间范围');
  const topLayer=typeof panel.showPopover==='function';if(topLayer)panel.popover='manual';
  foot.className='aether-fused-preview';error.className='aether-fused-error';error.setAttribute('role','alert');
  const calendar=createDateRangePicker(dateHost,{start:startDate,end:endDate,min,max,onChange:({start,end})=>{draft.startDate=start;draft.endDate=end;paint();}});
  timeHost.classList.add('aether-fused-clock-side');
  const clock=createTimePicker(timeHost,{value:startTime,seconds:true,inline:true,onChange:v=>{draft[side+'Time']=v;paint();}});
  const buttons=[];
  for(const key of ['start','end']){
    const group=document.createElement('div');group.className='aether-fused-side';
    for(const type of ['Date','Time']){
      const b=document.createElement('button');b.type='button';b.className='aether-fused-part';b.onclick=()=>{side=type==='Time'?key:'';calendar.setSideContent(side==='end'?1:0,side?timeHost:null);if(side){timeHost.setAttribute('aria-label',side==='start'?'开始时间':'结束时间');clock.restore(draft[side+'Time']);for(const list of timeHost.querySelectorAll('.aether-clock-list')){const active=list.querySelector('[aria-pressed=true]');if(active)list.scrollTop=active.offsetTop-list.clientHeight/2+active.offsetHeight/2;}}paint();position();};buttons.push({key,type,b});group.append(b);
    }foot.append(group);
  }
  const done=document.createElement('button');done.type='button';done.className='aether-btn primary';done.textContent='确定';
  done.onclick=()=>{if(calendar.pending||!draft.startDate||!draft.endDate||draft.startDate+'T'+draft.startTime>draft.endDate+'T'+draft.endTime){error.textContent='请选择有效的开始和结束日期时间';return;}committed={...draft};close();onChange({...committed});trigger.focus();};
  panel.append(dateHost,foot,error,done);container.replaceChildren(trigger,panel);
  function paint(){trigger.textContent=committed.startDate?committed.startDate+' '+committed.startTime+' ～ '+committed.endDate+' '+committed.endTime:'开始日期时间 —— 结束日期时间';for(const {key,type,b} of buttons){b.textContent=draft[key+type]||(type==='Date'?'选择日期':'00:00:00');b.setAttribute('aria-pressed',String(type==='Time'?side===key:side!==key));}error.textContent='';}
  function position(){if(panel.hidden)return;const r=trigger.getBoundingClientRect(),w=Math.min(550,window.innerWidth-16);panel.style.width=w+'px';panel.style.left=Math.max(8,Math.min(r.left,window.innerWidth-w-8))+'px';panel.style.top=Math.max(8,Math.min(r.bottom+6,window.innerHeight-panel.offsetHeight-8))+'px';}
  function open(){if(!panel.hidden)return;draft={...committed};side='';calendar.setSideContent(0,null);calendar.restore({start:draft.startDate,end:draft.endDate});panel.hidden=false;if(topLayer)panel.showPopover();trigger.setAttribute('aria-expanded','true');paint();position();}
  function close(){if(topLayer&&panel.matches(':popover-open'))panel.hidePopover();panel.hidden=true;trigger.setAttribute('aria-expanded','false');paint();}
  trigger.onclick=()=>panel.hidden?open():close();
  document.addEventListener('pointerdown',e=>{if(!e.composedPath().includes(container))close();},{capture:true,signal});
  container.getRootNode().addEventListener('keydown',e=>{if(e.key==='Escape'&&!panel.hidden){close();trigger.focus();}},{signal});
  window.addEventListener('resize',position,{signal});
  document.addEventListener('visibilitychange',()=>{if(document.hidden)close();},{signal});
  close();
  return {get value(){return {...committed};},open,close,restore(v){committed={...committed,...v};draft={...committed};close();},destroy(){close();abort.abort();calendar.destroy();clock.destroy();container.replaceChildren();}};
}
/** One continuous physical thumb, including unequal option widths and rapid retargeting. */
function createSegmentedControl(container,options,{value=options[0]?.value,onChange=()=>{}}={}){
  container.classList.add('aether-segment','has-slider');const buttons=[];
  const slider=document.createElement('span');slider.className='aether-segment-slider';slider.setAttribute('aria-hidden','true');
  let initialized=false,disposed=false;
  function sync(){
    const b=buttons.find(([,o])=>o.value===value)?.[0];
    if(!b||!b.offsetWidth)return;
    slider.style.width=b.offsetWidth+'px';slider.style.height=b.offsetHeight+'px';
    slider.style.transform='translate3d('+b.offsetLeft+'px,'+b.offsetTop+'px,0)';
    if(!initialized){initialized=true;slider.getBoundingClientRect();container.classList.add('slider-ready');}
  }
  function select(next){if(disposed||!options.some(o=>o.value===next))return;value=next;buttons.forEach(([b,o])=>{b.classList.toggle('active',o.value===value);b.setAttribute('aria-pressed',String(o.value===value));});sync();}
  container.replaceChildren(slider);
  for(const option of options){const b=document.createElement('button');b.type='button';b.className='aether-segment-btn';b.textContent=option.label;b.addEventListener('click',()=>{select(option.value);onChange(value);});buttons.push([b,option]);container.append(b);}
  const observer=typeof ResizeObserver!=='undefined'?new ResizeObserver(sync):null;
  observer?.observe(container);buttons.forEach(([b])=>observer?.observe(b));
  select(value);
  return {select,get value(){return value;},destroy(){disposed=true;observer?.disconnect();container.classList.remove('has-slider','slider-ready');container.replaceChildren();}};
}
function createTaskToolbar(container,{onAction=()=>{}}={}){
  const actions=[['start','开始'],['pause','暂停'],['resume','继续'],['stop','停止']];
  let state='idle';const buttons=new Map();container.replaceChildren();
  const enabled={idle:['start'],running:['pause','stop'],paused:['resume','stop']};
  function setState(next){if(!enabled[next])return;state=next;for(const [k,b] of buttons)b.disabled=!enabled[state].includes(k);}
  for(const [k,label] of actions){const b=document.createElement('button');b.type='button';b.className='aether-btn'+(k==='start'?' primary':'');b.textContent=label;b.addEventListener('click',()=>onAction(k));buttons.set(k,b);container.append(b);}
  setState(state);return {setState,get state(){return state;},destroy(){container.replaceChildren();}};
}

// --- src/shell/console.js ---
/**
 * Aether UI · Standalone Userscript Console Shell (Full Aether Interaction)
 *
 * Complete floating window interaction & motion system:
 * - Theme (`iris` | `amber` | custom) × Mode (`light` | `dark` | `system`)
 * - 8-direction resize (four edges and four corners) + centered symmetric resize
 * - Double-click resize edges (width toggles large<->small, height toggles min<->max)
 * - 3-tier layout hysteresis snapping (large / medium / small) + 280ms FLIP choreography
 * - Topbar drag + double-click topbar to toggle Dynamic Island + layout toggle button
 * - Hover-only zero-reflow icon rail + sliding active highlight + hover-open portrait drawer + Escape close
 * - Two-stage Dynamic Island liquid spring morph + 420ms dual-track 3D Ball flight morph
 * - Draggable 3D Floating Ball (5px click-vs-drag threshold) + Alt+Shift+L global hotkey
 * - Custom draggable overlay scrollbar + floating Back-to-Top pill + smooth <details> accordions
 */









function clamp(val, min, max) {
  return Math.max(min, Math.min(max, val));
}

const aetherInstances = new WeakMap();
const LAYOUT_WIDTHS = { large: 1020, medium: 740, small: 420 };

function createAetherConsole(options = {}) {
  const {
    id = 'aether-ui-host',
    theme: initialTheme = 'iris',
    mode: initialMode = 'light',
    brand = { eyebrow: 'Aether UI', name: 'Aether Console', version: '1.4.0', author: 'Danny Liang', icon: 'console' },
    statusText = 'Ready',
    ballLabel = 'Aether',
    layout: initialLayout = 'large',
    height = 600,
    hotkey = true,
    pages: pageDefinitions = [],
    depthDuration = 480,
    persistence = null,
    initialPage = null,
    css = AETHER_CSS,
    container = document.body,
    onThemeChange = null,
    onModeChange = null
  } = options;

  const flattenPages = (items, parentId) => items.flatMap(p => Array.isArray(p.children) ? flattenPages(p.children, p.id) : [parentId ? {...p, parentId} : p]);
  const pages = flattenPages(pageDefinitions);
  let saved = {};
  try { saved = persistence?.load?.() || {}; } catch {}
  const previousHost = document.getElementById(id);
  if (previousHost) { aetherInstances.get(previousHost)?.destroy(); previousHost.remove(); }

  const host = document.createElement('div');
  host.id = id;
  container.append(host);
  const shadow = host.attachShadow({ mode: 'open' });

  let currentTheme = getTheme(saved.theme || initialTheme).id;
  let currentPageId = initialPage || pages[0]?.id || null;
  let minimized = false;
  let open = true;
  let thinking = false;
  let layout = ['large', 'medium', 'small'].includes(saved.layout || initialLayout) ? (saved.layout || initialLayout) : 'large';
  let layoutHeights = { [layout]: height };
  let resizePreviewWidth = null;
  let layoutTimer = null;

  const targetWidthFor = (tier) => Math.min(LAYOUT_WIDTHS[tier] || 960, Math.max(360, window.innerWidth - 32));
  const initW = targetWidthFor(layout);
  const initH = Math.min(height, Math.max(380, window.innerHeight - 48));

  let rect = {
    width: initW,
    height: initH,
    left: Math.max(16, Math.round((window.innerWidth - initW) / 2)),
    top: Math.max(16, Math.round((window.innerHeight - initH) / 2))
  };
  let ballPos = { right: 26, bottom: 26, ...saved.ballPos };
  if(Number.isFinite(saved.left))rect.left=saved.left;
  if(Number.isFinite(saved.top))rect.top=saved.top;
  if(Number.isFinite(saved.height))layoutHeights[layout]=saved.height;
  const saveState=()=>{try{persistence?.save?.({theme:currentTheme,mode:modeController.getMode(),layout,left:rect.left,top:rect.top,height:rect.height,ballPos:{...ballPos}});}catch{}};

  const ringGradId = `aetherRingGrad-${Math.random().toString(36).slice(2, 8)}`;

  shadow.innerHTML = `
    <style id="aetherBaseStyle">${css}</style>
    <style id="aetherCustomThemeStyle"></style>
    <div class="aether-island-aura" id="islandAura" hidden aria-hidden="true">
      <div class="aether-island-aura-halo"><div class="aether-island-aura-spinner"></div></div>
      <div class="aether-island-aura-glow"></div>
    </div>
    <div class="aether-console" id="console" data-aether-theme="${currentTheme}" data-theme="light" data-layout="${layout}">
      <button class="aether-menu-backdrop" id="menuBackdrop" type="button" aria-label="Close navigation"></button>
      <aside class="aether-rail" id="rail" aria-label="Navigation">
        <button class="aether-brand" id="brandBtn" type="button">
          <span class="aether-brand-mark">${icon(brand.icon || 'console')}</span>
          <span class="aether-brand-text">
            <span class="aether-brand-eyebrow">${brand.eyebrow || 'Aether UI'}</span>
            <span class="aether-brand-name">${brand.name || 'Aether Console'}</span>
          </span>
        </button>
        <nav class="aether-nav" id="nav">
          <div class="aether-nav-slider" id="navSlider" aria-hidden="true"></div>
        </nav>
        <div class="aether-rail-foot">
          <div class="aether-rail-status"><span class="aether-dot-live"></span><span id="railStatus">${statusText}</span></div>
          <div>${brand.author ? `Built by <b>${brand.author}</b> · ` : ''}v${brand.version || '1.4.0'}</div>
        </div>
      </aside>
      <header class="aether-topbar" id="topbar" title="拖动移动窗口 · 双击切换灵动岛">
        <div class="aether-top-left">
          <button class="aether-menu-toggle" id="menuToggle" type="button" aria-label="Menu">${icon('menu')}</button>
          <span class="aether-pill" id="statusPill"><span class="aether-pill-dot"></span><span id="statusPillText">Idle</span></span>
          <div class="aether-island-progress" id="islandProgress" hidden>
            <svg class="aether-island-ring" viewBox="0 0 28 28" aria-hidden="true">
              <defs>
                <linearGradient id="${ringGradId}" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" style="stop-color: var(--aether-ring-stop-1)"></stop>
                  <stop offset="50%" style="stop-color: var(--aether-ring-stop-2)"></stop>
                  <stop offset="100%" style="stop-color: var(--aether-ring-stop-3)"></stop>
                </linearGradient>
              </defs>
              <circle class="aether-island-track" cx="14" cy="14" r="11"></circle>
              <circle class="aether-island-fill" id="islandArc" cx="14" cy="14" r="11" stroke="url(#${ringGradId})"></circle>
            </svg>
            <span class="aether-island-pct" id="islandPct">0%</span>
          </div>
          <span class="aether-crumb" id="crumb">${brand.name || 'Overview'}</span>
        </div>
        <div class="aether-top-right">
          <div class="aether-top-controls">
            <button class="aether-win-btn" id="modeBtn" type="button" title="切换外观模式 (light / dark / system)">${icon('sun')}</button>
            <button class="aether-win-btn" id="minBtn" type="button" title="收起至灵动岛">${icon('minus')}</button>
            <button class="aether-win-btn" id="layoutBtn" type="button" title="切换大/小布局">${icon('layers')}</button>
            <button class="aether-win-btn close" id="closeBtn" type="button" title="收起至 3D 悬浮球 (Alt+Shift+L)">${icon('close')}</button>
          </div>
        </div>
      </header>
      <div class="aether-stage-wrap">
        <main class="aether-content" id="content"></main>
        <div class="aether-scrollbar" id="scrollbar" hidden aria-hidden="true">
          <div class="aether-scrollbar-thumb" id="scrollbarThumb"></div>
        </div>
        <button class="aether-to-top" id="toTop" type="button" title="回到顶部">${icon('arrowUp')}<span>顶部</span></button>
      </div>
      <div class="aether-resize-left" id="resizeLeft" title="左右拖动切换大/中/小布局 · 双击快速切换"></div>
      <div class="aether-resize-right" id="resizeRight" title="左右拖动切换大/中/小布局 · 双击快速切换"></div>
      <div class="aether-resize-top" id="resizeTop" title="上下拖动调整高度 · 双击最大/恢复"></div>
      <div class="aether-resize-bottom" id="resizeBottom" title="上下拖动调整高度 · 双击最大/恢复"></div>
      <div class="aether-resize-se" id="resizeSe" title="拖动调整窗口尺寸"></div>
      <div class="aether-resize-nw" id="resizeNw" title="拖动调整窗口尺寸"></div>
      <div class="aether-resize-ne" id="resizeNe" title="拖动调整窗口尺寸"></div>
      <div class="aether-resize-sw" id="resizeSw" title="拖动调整窗口尺寸"></div>
    </div>
    <button class="aether-ball" id="ball" hidden type="button" data-aether-theme="${currentTheme}" data-theme="light" title="单击打开控制台 · 拖动可移动位置">
      <span class="aether-ball-aura" aria-hidden="true"><span class="aether-ball-aura-spinner"></span></span>
      <svg class="aether-ball-ring" viewBox="0 0 64 64" aria-hidden="true">
        <defs>
          <linearGradient id="${ringGradId}-ball" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" style="stop-color: var(--aether-ring-stop-1)"></stop>
            <stop offset="50%" style="stop-color: var(--aether-ring-stop-2)"></stop>
            <stop offset="100%" style="stop-color: var(--aether-ring-stop-3)"></stop>
          </linearGradient>
        </defs>
        <circle class="aether-ball-track" cx="32" cy="32" r="28"></circle>
        <circle class="aether-ball-fill" id="ballArc" cx="32" cy="32" r="28" stroke="url(#${ringGradId}-ball)"></circle>
      </svg>
      ${icon(brand.icon || 'spark')}
      <span class="aether-ball-label">${ballLabel}</span>
    </button>
    <div class="aether-toasts" id="toasts"></div>
  `;

  const consoleEl = shadow.getElementById('console');
  const customThemeStyle = shadow.getElementById('aetherCustomThemeStyle');
  const islandAuraEl = shadow.getElementById('islandAura');
  const railEl = shadow.getElementById('rail');
  const navEl = shadow.getElementById('nav');
  const navSliderEl = shadow.getElementById('navSlider');
  const contentEl = shadow.getElementById('content');
  const topbarEl = shadow.getElementById('topbar');
  const crumbEl = shadow.getElementById('crumb');
  const statusPillEl = shadow.getElementById('statusPill');
  const statusPillTextEl = shadow.getElementById('statusPillText');
  const islandProgressEl = shadow.getElementById('islandProgress');
  const islandArcEl = shadow.getElementById('islandArc');
  const islandPctEl = shadow.getElementById('islandPct');
  const modeBtn = shadow.getElementById('modeBtn');
  const minBtn = shadow.getElementById('minBtn');
  const layoutBtn = shadow.getElementById('layoutBtn');
  const closeBtn = shadow.getElementById('closeBtn');
  const menuToggle = shadow.getElementById('menuToggle');
  const menuBackdrop = shadow.getElementById('menuBackdrop');
  const ballEl = shadow.getElementById('ball');
  const ballArcEl = shadow.getElementById('ballArc');
  const toTopEl = shadow.getElementById('toTop');
  const toast = createToastManager(shadow.getElementById('toasts'));

  const isHorizontallyCentered = (l, w) => Math.abs((l + w / 2) - window.innerWidth / 2) <= 28;

  let auraFade = null, auraTarget = false, auraLocked = false, auraFrame = 0;
  const setAuraVisible = (visible, immediate = false) => {
    if (!immediate && auraTarget === visible && (auraFade || islandAuraEl.hidden === !visible)) return;
    const from = islandAuraEl.hidden ? 0 : Number(getComputedStyle(islandAuraEl).opacity || 0);
    if (auraFade) { auraFade.onfinish = null; auraFade.cancel(); auraFade = null; }
    auraTarget = visible;
    islandAuraEl.classList.toggle('is-active', visible);
    if (immediate || !islandAuraEl.animate || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      islandAuraEl.hidden = !visible; return;
    }
    islandAuraEl.hidden = false;
    const anim = islandAuraEl.animate([{opacity:from},{opacity:visible?1:0}], {
      duration:visible?280:220,easing:'cubic-bezier(.22,.72,.28,1)',fill:'forwards'
    });
    auraFade = anim;
    anim.onfinish = () => {
      if (auraFade !== anim) return;
      islandAuraEl.hidden = !visible; auraFade = null; anim.cancel();
    };
  };
  const syncAuraPosition = () => {
    if (consoleEl.classList.contains('island-morphing')) { setAuraVisible(false,true); return; }
    if (auraLocked) {
      if (!thinking || document.hidden) setAuraVisible(false,true);
      return;
    }
    if (!open || !thinking || document.hidden) {
      setAuraVisible(false,!open || document.hidden); return;
    }
    const r = consoleEl.getBoundingClientRect();
    if (!r.width || !r.height) return;
    islandAuraEl.classList.remove('layout-transition');
    islandAuraEl.classList.toggle('minimized',minimized);
    Object.assign(islandAuraEl.style,{left:r.left+'px',top:r.top+'px',width:r.width+'px',height:r.height+'px',borderRadius:getComputedStyle(consoleEl).borderRadius});
    // Stable spinner texture for the entire viewport: resizing never reallocates it.
    const size=Math.ceil(Math.hypot(window.innerWidth+36,window.innerHeight+36))+'px';
    if(islandAuraEl.style.getPropertyValue('--aether-aura-size')!==size)islandAuraEl.style.setProperty('--aether-aura-size',size);
    if(consoleEl.classList.contains('layout-transition')&&!auraFrame){
      auraFrame=requestAnimationFrame(()=>{auraFrame=0;syncAuraPosition();});
    }
    setAuraVisible(true);
  };

  const syncNavSlider = () => {
    let active = navEl.querySelector('.aether-nav-item.active');
    for (let group=active?.parentElement?.closest('details'); group; group=group.parentElement?.closest('details')) {
      if (!(branchAnimations.get(group)?.target ?? group.open) || (!consoleEl.classList.contains('portrait') && !railEl.matches(':hover'))) active=group.querySelector(':scope > summary') || active;
    }
    if (!active) {
      navSliderEl.style.opacity = '0';
      return;
    }
    navSliderEl.style.opacity = '1';
    navSliderEl.style.height = `${active.offsetHeight || 40}px`;
    let top = 0;
    for (let item = active; item && item !== navEl; item = item.offsetParent) top += item.offsetTop;
    navSliderEl.style.transitionDuration = branchAnimations.size ? '0ms, 0ms, 180ms' : '';
    navSliderEl.style.transform = `translate3d(0, ${top}px, 0)`;
  };

  const branchAnimations = new Map();
  let navFrame = 0;
  const trackNav = () => {
    syncNavSlider();
    if (branchAnimations.size && !navFrame) navFrame = requestAnimationFrame(() => { navFrame = 0; trackNav(); });
  };
  const setBranch = (branch, target, animate = true) => {
    const old = branchAnimations.get(branch);
    if ((old?.target ?? branch.open) === target && (animate || !old)) return;
    const body = branch.lastElementChild;
    const from = body.getBoundingClientRect().height;
    old?.animation.cancel();
    branchAnimations.delete(branch);
    branch.open = true;
    const to = target ? body.getBoundingClientRect().height : 0;
    if (!animate || !body.animate || window.matchMedia('(prefers-reduced-motion: reduce)').matches || Math.abs(from-to)<1) {
      branch.open = target; syncNavSlider(); return;
    }
    const animation = body.animate([{height:from+'px'},{height:to+'px'}], {duration:420,easing:'cubic-bezier(.25,.65,.25,1)',fill:'both'});
    const entry = {animation,target};
    branchAnimations.set(branch,entry);
    animation.onfinish = () => {
      if (branchAnimations.get(branch)!==entry) return;
      branch.open=target; branchAnimations.delete(branch); animation.cancel(); syncNavSlider();
    };
    trackNav();
  };
  const collapseBranches = (animate = true) => {
    for (const branch of navEl.querySelectorAll('details.aether-nav-branch')) setBranch(branch,false,animate);
    navEl.scrollTo({top:0,behavior:animate?'smooth':'instant'});
    syncNavSlider();
  };
  const setMenuOpen = (nextOpen) => {
    const expanded = Boolean(nextOpen) && consoleEl.classList.contains('portrait') && !minimized;
    if (!expanded && (consoleEl.classList.contains('menu-open') || minimized || consoleEl.classList.contains('is-resizing') || consoleEl.classList.contains('layout-transition'))) collapseBranches();
    consoleEl.classList.toggle('menu-open', expanded);
    menuToggle.setAttribute('aria-expanded', String(expanded));
  };

  let railRevealAnim = null;

  const applyGeometry = () => {
    if (minimized) {
      const islandW = Math.min(468, window.innerWidth - 16);
      const left = clamp(Math.round((window.innerWidth - islandW) / 2), 8, Math.max(8, window.innerWidth - islandW - 8));
      consoleEl.style.left = `${left}px`;
      consoleEl.style.top = '12px';
      consoleEl.style.width = `${islandW}px`;
      consoleEl.style.height = '54px';
    } else {
      const displayW = resizePreviewWidth ?? targetWidthFor(layout);
      const displayH = layoutHeights[layout] || rect.height;
      rect.width = clamp(displayW, 360, window.innerWidth - 16);
      rect.height = clamp(displayH, 320, window.innerHeight - 16);
      rect.left = clamp(rect.left, -rect.width + 160, Math.max(12, window.innerWidth - 120));
      rect.top = clamp(rect.top, 8, Math.max(8, window.innerHeight - 64));
      consoleEl.style.left = `${Math.round(rect.left)}px`;
      consoleEl.style.top = `${Math.round(rect.top)}px`;
      consoleEl.style.width = `${Math.round(rect.width)}px`;
      consoleEl.style.height = `${Math.round(rect.height)}px`;
      const layoutChanged = consoleEl.dataset.layout !== layout;
      consoleEl.dataset.layout = layout;
      const nextPortrait = layout === 'small' || rect.width < 560;
      const portraitChanged = consoleEl.classList.contains('portrait') !== nextPortrait;
      if (portraitChanged) {
        collapseBranches(false);
        railRevealAnim?.cancel();
        consoleEl.classList.toggle('portrait', nextPortrait);
        if (!nextPortrait && !consoleEl.classList.contains('island-morphing') && typeof railEl.animate === 'function' &&
            !window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) {
          railRevealAnim = railEl.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 240, easing: 'cubic-bezier(.22, .8, .25, 1)' });
        }
      }
      layoutBtn.title = layout === 'small' ? '切换大布局' : '切换小布局';
      if (layoutChanged) host.dispatchEvent(new CustomEvent('aether-layout-change', { detail: { layout } }));
    }
    syncAuraPosition();
    scrollbar.sync();
  };

  const setLayout = (nextLayout) => {
    const target = ['large', 'medium', 'small'].includes(nextLayout) ? nextLayout : 'large';
    if (target === layout && !minimized) return;
    if (minimized) { setMinimized(false); return; }

    const prevRect = consoleEl.getBoundingClientRect();
    const centered = isHorizontallyCentered(prevRect.left, prevRect.width);
    const centerX = prevRect.left + prevRect.width / 2;
    const flipSnapshot = captureResponsiveMotion(consoleEl, layout, target, { open, minimized });

    layout = target;
    const nextW = targetWidthFor(layout);
    rect.width = nextW;
    if (centered) rect.left = clamp(Math.round(centerX - nextW / 2), 12, Math.max(12, window.innerWidth - nextW - 12));
    else rect.left = clamp(rect.left, 12, Math.max(12, window.innerWidth - nextW - 12));

    consoleEl.classList.add('layout-transition');
    setMenuOpen(false);
    applyGeometry();
    finishResponsiveMotion(consoleEl, flipSnapshot); saveState();

    clearTimeout(layoutTimer);
    layoutTimer = setTimeout(() => {
      consoleEl.classList.remove('layout-transition');
      syncAuraPosition();
      scrollbar.sync();
    }, 360);
  };

  const scrollbar = installOverlayScrollbar({
    consoleEl,
    contentEl,
    trackEl: shadow.getElementById('scrollbar'),
    thumbEl: shadow.getElementById('scrollbarThumb'),
    isVisible: () => open && !minimized && !consoleEl.classList.contains('menu-open')
  });

  const syncModeIcon = (mode, resolved) => {
    const iconName = mode === 'system' ? 'monitor' : resolved === 'dark' ? 'moon' : 'sun';
    modeBtn.innerHTML = icon(iconName);
    modeBtn.title = `外观模式: ${mode} (${resolved})`;
  };

  const applyResolvedAttributes = (themeId, resolvedMode) => {
    host.setAttribute('data-aether-theme', themeId);
    host.setAttribute('data-theme', resolvedMode);
    consoleEl.setAttribute('data-aether-theme', themeId);
    consoleEl.setAttribute('data-theme', resolvedMode);
    ballEl.setAttribute('data-aether-theme', themeId);
    ballEl.setAttribute('data-theme', resolvedMode);
    islandAuraEl.setAttribute('data-theme', resolvedMode);
    islandAuraEl.setAttribute('data-aether-theme', themeId);
    const themeObj = getTheme(themeId);
    if (brand.followTheme) shadow.querySelector(".aether-brand-name").textContent = themeObj.name;
    customThemeStyle.textContent = (themeId !== 'iris' && themeId !== 'amber') ? renderThemeCSS(themeObj) : '';
  };

  const modeController = createModeController(saved.mode || initialMode, ({ mode, resolved }) => {
    applyResolvedAttributes(currentTheme, resolved);
    syncModeIcon(mode, resolved);
    host.dispatchEvent(new CustomEvent("aether-mode-change", { detail: { mode, resolved } }));
    onModeChange?.({ mode, resolved });
  });

  applyResolvedAttributes(currentTheme, modeController.getResolved());
  syncModeIcon(modeController.getMode(), modeController.getResolved());

  const setTheme = (themeId) => {
    const resolvedTheme = getTheme(themeId);
    currentTheme = resolvedTheme.id;
    applyResolvedAttributes(currentTheme, modeController.getResolved());
    onThemeChange?.(resolvedTheme); saveState();
    return resolvedTheme;
  };

  const setMode = (nextMode) => {const result=modeController.setMode(nextMode);saveState();return result;};

  const setThinking = (active, { progress = null, label = null } = {}) => {
    thinking = Boolean(active);
    ballEl.classList.toggle('is-thinking', thinking);
    const indeterminate = thinking && (progress === null || progress < 0 || !Number.isFinite(progress));
    const ballPct = thinking ? (indeterminate ? 12 : clamp(progress, 0, 100)) : 0;
    ballEl.classList.toggle('indeterminate', indeterminate);
    ballArcEl.style.strokeDashoffset = String(2 * Math.PI * 28 * (1 - ballPct / 100));
    ballEl.setAttribute('aria-label', thinking ? (indeterminate ? '打开控制台 · 任务运行中' : `打开控制台 · 任务进度 ${Math.round(ballPct)}%`) : '打开控制台');
    statusPillEl.hidden = thinking && progress !== null;
    islandProgressEl.hidden = !(thinking && progress !== null);
    statusPillTextEl.textContent = label || (thinking ? 'AI Thinking…' : 'Idle');

    if (thinking && progress !== null) {
      const pct = clamp(Math.round(progress), 0, 100);
      islandArcEl.style.strokeDashoffset = String(69.115 * (1 - pct / 100));
      islandPctEl.textContent = progress < 0 ? '…' : `${pct}%`;
      islandProgressEl.classList.toggle('indeterminate', progress < 0);
    }
    syncAuraPosition();
  };

  const applyMinimizedState = (next) => {
    minimized = Boolean(next);
    consoleEl.classList.toggle('minimized', minimized);
    setMenuOpen(false);
  };

  const applyOpenState = (next) => {
    open = Boolean(next);
    consoleEl.classList.toggle('is-hidden', !open);
    ballEl.hidden = open;
    if (open) applyGeometry();
    else syncAuraPosition();
  };

  const morphController = createWindowMorphController({
    shadow,
    consoleEl,
    ballEl,
    islandAuraEl,
    getState: () => ({ minimized, open, thinking }),
    lockAura: (locked) => { auraLocked = locked; if (locked && auraFade) { const opacity=getComputedStyle(islandAuraEl).opacity; auraFade.onfinish = null; auraFade.cancel(); auraFade = null; islandAuraEl.style.opacity=opacity; } else if (!locked) { islandAuraEl.style.removeProperty('opacity'); } },
    applyMinimizedState,
    applyOpenState,
    applyGeometry,
    syncAuraPosition
  });

  const setMinimized = (next, opts) => { clearTimeout(layoutTimer); consoleEl.classList.remove('layout-transition'); cancelAnimationFrame(auraFrame); auraFrame=0; morphController.animateMinimized(next, opts); };
  const setOpen = (next) => {if (!next) collapseBranches(false); clearDepthHandoff(contentEl);morphController.animateWindowToBall(next);};

  let currentDepthDuration = depthDuration;
  let pageCleanup = null;
  const navigate = (pageId, { force = false } = {}) => {
    const targetIndex = pages.findIndex((p) => p.id === pageId);
    if (targetIndex < 0) return;
    const hasActiveStage = Boolean(contentEl.querySelector(':scope > :not([data-aether-exiting])'));
    if (!force && pageId === currentPageId && hasActiveStage) {
      setMenuOpen(false);
      return;
    }
    const prevIndex = pages.findIndex((p) => p.id === currentPageId);
    const page = pages[targetIndex];
    currentPageId = page.id;

    crumbEl.textContent = page.label || page.title || page.id;
    for (const btn of navEl.querySelectorAll('.aether-nav-item')) {
      const active = btn.dataset.page === page.id;
      btn.classList.toggle('active', active);
      if (active) btn.setAttribute('aria-current','page'); else btn.removeAttribute('aria-current');
    }
    setMenuOpen(false);
    requestAnimationFrame(syncNavSlider);

    pageCleanup?.(); pageCleanup = null;
    const stage = document.createElement('div');
    stage.className = 'aether-page-stage';
    if (typeof page.render === 'function') {
      const res = page.render(stage, api);
      if (typeof res === 'function') pageCleanup = res;
      else if (typeof res === 'string') stage.innerHTML = res;
      else if (res instanceof Node) stage.append(res);
    } else if (typeof page.html === 'string') {
      stage.innerHTML = page.html;
    }

    const direction = prevIndex < 0 || targetIndex >= prevIndex ? 1 : -1;
    animateDepthTransition(contentEl, stage, { direction, duration: currentDepthDuration });
    contentEl.scrollTop = 0;
    toTopEl.classList.remove('visible');
    requestAnimationFrame(() => scrollbar.sync());
  };

  const addNav = (page,parent) => {
    const btn=document.createElement('button');btn.type='button';btn.className='aether-nav-item';btn.dataset.page=page.id;
    btn.insertAdjacentHTML('afterbegin',icon(page.icon || 'layers'));
    const label=document.createElement('span');label.className='aether-nav-label';label.textContent=page.label||page.title||page.id;
    btn.append(label);
    btn.addEventListener('click',()=>navigate(page.id));parent.append(btn);
  };
  const buildNav = (definitions, parent) => {
    for (const page of definitions) {
      if (!Array.isArray(page.children)) { addNav(page,parent); continue; }
      const branch=document.createElement('details');branch.className='aether-nav-branch';
      const summary=document.createElement('summary');summary.className='aether-nav-item';
      summary.insertAdjacentHTML('afterbegin',icon(page.icon||'layers'));
      const label=document.createElement('span');label.className='aether-nav-label';label.textContent=page.label||page.id;summary.append(label);branch.append(summary);
      const body=document.createElement('div');body.className='aether-nav-branch-body';branch.append(body);
      buildNav(page.children,body);
      summary.addEventListener('click', e => {
        e.preventDefault();
        const target=!(branchAnimations.get(branch)?.target ?? branch.open);
        if(target) {
          for(const nested of body.querySelectorAll('details.aether-nav-branch')) setBranch(nested,Boolean(nested.querySelector('.active')),false);
        }
        setBranch(branch,target);
      });
      parent.append(branch);
    }
  };
  buildNav(pageDefinitions,navEl);

  /* ---------- Topbar Drag & Double-Click Dynamic Island ---------- */
  let dragState = null;
  topbarEl.addEventListener('pointerdown', (e) => {
    if (minimized || e.button !== 0 || e.target.closest('button')) return;
    const r = consoleEl.getBoundingClientRect();
    dragState = { x: e.clientX - r.left, y: e.clientY - r.top };
    consoleEl.classList.add('is-dragging');
    e.preventDefault();
  });
  const onDocMove = (e) => {
    if (dragState) {
      rect.left = e.clientX - dragState.x;
      rect.top = e.clientY - dragState.y;
      applyGeometry();
    } else if (resizeState && e.pointerId === resizeState.pointerId) {
      const s = resizeState;
      let pendingResizeMotion = null;
      if (s.axis !== 'height') {
        const maxW = s.centered
          ? Math.max(360, Math.min(s.centerX - 8, window.innerWidth - s.centerX - 8) * 2)
          : Math.max(360, s.edge.includes('left') ? s.right - 8 : window.innerWidth - s.left - 8);
        const dx = (e.clientX - s.x) * (s.edge.includes('left') ? -1 : 1);
        resizePreviewWidth = clamp(s.w + (s.centered ? dx * 2 : dx), Math.min(360, maxW), maxW);
        if (s.centered) rect.left = s.centerX - resizePreviewWidth / 2;
        else if (s.edge.includes('left')) rect.left = s.right - resizePreviewWidth;

        const prevLayout = layout;
        let next = layout;
        if (next === 'large' && resizePreviewWidth < 930) next = 'medium';
        if (next === 'medium' && resizePreviewWidth < 550) next = 'small';
        if (next === 'small' && resizePreviewWidth > 650) next = 'medium';
        if (next === 'medium' && resizePreviewWidth > 1030) next = 'large';
        if (next !== prevLayout) {
          const snap = captureResponsiveMotion(consoleEl, prevLayout, next, { open, minimized });
          layout = next;
          layoutHeights[layout] = rect.height;
          pendingResizeMotion = snap;
        }
      }
      if (s.axis !== 'width') {
        const maxH = Math.max(320, s.edge.includes('top') ? s.bottom - 8 : window.innerHeight - s.top - 8);
        const dy = (e.clientY - s.y) * (s.edge.includes('top') ? -1 : 1);
        const nextH = clamp(s.h + dy, Math.min(320, maxH), maxH);
        layoutHeights[layout] = nextH;
        if (s.edge.includes('top')) rect.top = s.bottom - nextH;
      }
      applyGeometry();
      if (pendingResizeMotion) finishResponsiveMotion(consoleEl,pendingResizeMotion);
    }
  };
  const onDocUp = (e) => {
    if (dragState) {
      dragState = null;
      consoleEl.classList.remove('is-dragging'); saveState();
    }
    if (resizeState && (!e || e.pointerId === resizeState.pointerId)) {
      const s = resizeState;
      resizeState = null;
      resizePreviewWidth = null;
      consoleEl.classList.remove('is-resizing');
      consoleEl.style.removeProperty('--aether-resize-cursor');
      if (s.axis !== 'height') {
        const settledW = targetWidthFor(layout);
        if (s.centered) rect.left = clamp(Math.round(s.centerX - settledW / 2), 12, Math.max(12, window.innerWidth - settledW - 12));
        else if (s.edge.includes('left')) rect.left = clamp(Math.round(s.right - settledW), 12, Math.max(12, window.innerWidth - settledW - 12));
      }
      consoleEl.classList.add('layout-transition');
      applyGeometry();
      clearTimeout(layoutTimer);
      layoutTimer = setTimeout(() => {
        consoleEl.classList.remove('layout-transition');
        syncAuraPosition();
        scrollbar.sync();
      }, 360);
      saveState();
      if (s.handle.hasPointerCapture?.(s.pointerId)) s.handle.releasePointerCapture(s.pointerId);
    }
  };
  document.addEventListener('pointermove', onDocMove, { passive: true });
  document.addEventListener('pointerup', onDocUp);
  document.addEventListener('pointercancel', onDocUp);

  topbarEl.addEventListener('dblclick', (e) => {
    if (e.button !== 0 || e.target.closest('button') || dragState || resizeState) return;
    e.preventDefault();
    setMinimized(!minimized);
  });

  /* ---------- 8-Direction Resize + Double-Click Edge Snap ---------- */
  let resizeState = null;
  const resizeHandles = [
    [shadow.getElementById('resizeSe'), 'bottom-right', 'both'],
    [shadow.getElementById('resizeNw'), 'top-left', 'both'],
    [shadow.getElementById('resizeNe'), 'top-right', 'both'],
    [shadow.getElementById('resizeSw'), 'bottom-left', 'both'],
    [shadow.getElementById('resizeRight'), 'right', 'width'],
    [shadow.getElementById('resizeLeft'), 'left', 'width'],
    [shadow.getElementById('resizeBottom'), 'bottom', 'height'],
    [shadow.getElementById('resizeTop'), 'top', 'height']
  ];
  for (const [handle, edge, axis] of resizeHandles) {
    handle.addEventListener('pointerdown', (e) => {
      if (e.button !== 0 || minimized || resizeState) return;
      const r = consoleEl.getBoundingClientRect();
      clearTimeout(layoutTimer);
      consoleEl.classList.remove('layout-transition');
      consoleEl.classList.add('is-resizing');
      setMenuOpen(false);
      consoleEl.style.setProperty('--aether-resize-cursor', axis === 'width' ? 'ew-resize' : axis === 'height' ? 'ns-resize' : (edge === 'top-right' || edge === 'bottom-left' ? 'nesw-resize' : 'nwse-resize'));
      resizeState = {
        x: e.clientX, y: e.clientY, w: r.width, h: r.height,
        left: r.left, top: r.top, right: r.right, bottom: r.bottom,
        centered: axis !== 'height' && isHorizontallyCentered(r.left, r.width),
        centerX: r.left + r.width / 2,
        edge, axis, handle, pointerId: e.pointerId
      };
      resizePreviewWidth = r.width;
      layoutHeights[layout] = r.height;
      handle.setPointerCapture?.(e.pointerId);
      e.preventDefault();
      e.stopPropagation();
    });
    handle.addEventListener('lostpointercapture', onDocUp);
    handle.addEventListener('dblclick', (e) => {
      if (e.button !== 0 || minimized) return;
      e.preventDefault();
      e.stopPropagation();
      const before = consoleEl.getBoundingClientRect();
      if (axis !== 'height') {
        setLayout(layout === 'large' ? 'small' : 'large');
        if (edge.includes('left') && !isHorizontallyCentered(before.left,before.width)) rect.left = clamp(before.right-targetWidthFor(layout),8,Math.max(8,window.innerWidth-targetWidthFor(layout)-8));
      }
      if (axis !== 'width') {
        const maxH = Math.min(820, Math.max(360, window.innerHeight - 24));
        const minH = Math.min(540, maxH);
        layoutHeights[layout] = before.height >= maxH - 16 ? minH : maxH;
        if (edge.includes('top')) rect.top = clamp(before.bottom-layoutHeights[layout],8,Math.max(8,window.innerHeight-layoutHeights[layout]-8));
        consoleEl.classList.add('layout-transition');
        applyGeometry();
        clearTimeout(layoutTimer);
        layoutTimer = setTimeout(() => {consoleEl.classList.remove('layout-transition');syncAuraPosition();}, 360);
      }
      applyGeometry(); saveState();
    });
  }

  /* ---------- Draggable 3D Floating Ball (5px Drag Threshold) ---------- */
  const applyBallPos = () => {
    const bw = ballEl.offsetWidth || 60;
    const bh = ballEl.offsetHeight || 60;
    ballPos.right = clamp(ballPos.right, 8, Math.max(8, window.innerWidth - bw - 8));
    ballPos.bottom = clamp(ballPos.bottom, 8, Math.max(8, window.innerHeight - bh - 8));
    ballEl.style.right = `${ballPos.right}px`;
    ballEl.style.bottom = `${ballPos.bottom}px`;
  };
  let ballDrag = null;
  let ballWasDragged = false;
  ballEl.addEventListener('pointerdown', (e) => {
    if (e.button !== 0 || ballDrag) return;
    const s = getComputedStyle(ballEl);
    ballDrag = { id: e.pointerId, x: e.clientX, y: e.clientY, right: parseFloat(s.right) || 26, bottom: parseFloat(s.bottom) || 26 };
    ballWasDragged = false;
    ballEl.setPointerCapture?.(e.pointerId);
  });
  ballEl.addEventListener('pointermove', (e) => {
    if (!ballDrag || ballDrag.id !== e.pointerId) return;
    const dx = e.clientX - ballDrag.x;
    const dy = e.clientY - ballDrag.y;
    if (!ballWasDragged && Math.hypot(dx, dy) < 5) return;
    ballWasDragged = true;
    ballEl.classList.add('dragging');
    ballPos.right = ballDrag.right - dx;
    ballPos.bottom = ballDrag.bottom - dy;
    applyBallPos();
  });
  const endBallDrag = (e) => {
    if (!ballDrag || (e && e.pointerId !== ballDrag.id)) return;
    ballDrag = null;
    ballEl.classList.remove('dragging'); saveState();
  };
  ballEl.addEventListener('pointerup', endBallDrag);
  ballEl.addEventListener('pointercancel', endBallDrag);
  ballEl.addEventListener('lostpointercapture', endBallDrag);
  ballEl.addEventListener('click', (e) => {
    if (e.detail === 0 || !ballWasDragged) setOpen(true);
  });

  /* ---------- Topbar Controls, Portrait Hover Menu, Back-to-Top, Hotkey ---------- */
  modeBtn.addEventListener('click', (e) => { e.stopPropagation(); modeController.cycle(); saveState(); });
  minBtn.addEventListener('click', (e) => { e.stopPropagation(); setMinimized(!minimized); });
  layoutBtn.addEventListener('click', (e) => { e.stopPropagation(); setLayout(layout === 'small' ? 'large' : 'small'); });
  closeBtn.addEventListener('click', (e) => { e.stopPropagation(); setOpen(false); });
  menuToggle.addEventListener('click', () => setMenuOpen(!consoleEl.classList.contains('menu-open')));
  menuToggle.addEventListener('mouseenter', () => {
    if (consoleEl.classList.contains('portrait') && !minimized) setMenuOpen(true);
  });
  menuBackdrop.addEventListener('click', () => setMenuOpen(false));
  railEl.addEventListener('mouseenter', () => syncNavSlider());
  railEl.addEventListener('mouseleave', () => {
    collapseBranches();
    if (consoleEl.classList.contains('portrait') && consoleEl.classList.contains('menu-open')) setMenuOpen(false);
  });
  consoleEl.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && consoleEl.classList.contains('menu-open')) {
      e.preventDefault();
      setMenuOpen(false);
    }
  });
  consoleEl.addEventListener('click', (e) => {
    const path = e.composedPath();
    if (minimized && path.includes(topbarEl) && !path.some(node => node.matches?.('button, [role="button"], input, select, a'))) {
      setMinimized(false, { pressFeedback: true });
    }
  });
  shadow.getElementById('brandBtn').addEventListener('click', () => {
    if (pages[0]) navigate(pages[0].id);
  });

  let scrollTimer;
  contentEl.addEventListener('scroll', () => {
    consoleEl.classList.add('content-scrolling');
    clearTimeout(scrollTimer);
    scrollTimer=setTimeout(()=>consoleEl.classList.remove('content-scrolling'),140);
    toTopEl.classList.toggle('visible', contentEl.scrollTop > 160);
  }, { passive: true });
  toTopEl.addEventListener('click', () => {
    contentEl.scrollTo({ top: 0, behavior: 'smooth' });
  });

  const onHotkey = (e) => {
    if (!hotkey) return;
    if (e.altKey && e.shiftKey && (e.code === 'KeyL' || e.key.toLowerCase() === 'l')) {
      e.preventDefault();
      setOpen(!open);
    }
  };
  document.addEventListener('keydown', onHotkey);

  const onVisibility = () => {
    consoleEl.classList.toggle('aether-paused', document.hidden);
    islandAuraEl.classList.toggle('aether-paused', document.hidden);
    ballEl.classList.toggle('aether-paused', document.hidden);
    if (document.hidden) { clearDepthHandoff(contentEl); morphController.settle(); railRevealAnim?.cancel(); }
    syncAuraPosition();
  };
  document.addEventListener('visibilitychange', onVisibility);
  const onWinResize = () => { applyBallPos(); applyGeometry(); };
  window.addEventListener('resize', onWinResize);

  const cleanupSprings = installSpringControls(shadow);
  const cleanupDetails = installDetailsMotion(shadow);

  const api = {
    host,
    shadow,
    consoleEl,
    contentEl,
    setTheme,
    getTheme: () => getTheme(currentTheme),
    setMode,
    getMode: () => modeController.getMode(),
    getResolvedMode: () => modeController.getResolved(),
    setLayout,
    getLayout: () => layout,
    setThinking,
    setMinimized,
    setOpen,
    navigate,
    setDepthDuration(value) { if ([480,720,960,1320].includes(value)) currentDepthDuration=value; },
    getDepthDuration: () => currentDepthDuration,
    getDiagnostics: () => ({open,minimized,thinking,layout,hidden:document.hidden,domNodes:shadow.querySelectorAll('*').length,activeAnimations:shadow.getAnimations?.().filter(a=>a.playState==='running').length ?? Array.from(shadow.querySelectorAll('*')).reduce((n,e)=>n+(e.getAnimations?.().filter(a=>a.playState==='running').length||0),0)}),
    toast,
    destroy() {
      if (!aetherInstances.has(host)) return;
      pageCleanup?.(); pageCleanup=null;
      clearTimeout(layoutTimer); clearTimeout(scrollTimer); cancelAnimationFrame(auraFrame);
      clearDepthHandoff(contentEl); railRevealAnim?.cancel();
      setAuraVisible(false,true); toast.destroy();
      morphController.cancel();
      shadow.querySelectorAll("*").forEach(el=>el.getAnimations?.().forEach(a=>a.cancel()));
      aetherInstances.delete(host);
      scrollbar.destroy();
      cleanupSprings();
      cleanupDetails();
      cancelAnimationFrame(navFrame);
      for (const {animation} of branchAnimations.values()) { animation.onfinish=null; animation.cancel(); }
      branchAnimations.clear();
      modeController.destroy();
      document.removeEventListener('pointermove', onDocMove);
      document.removeEventListener('pointerup', onDocUp);
      document.removeEventListener('pointercancel', onDocUp);
      document.removeEventListener('keydown', onHotkey);
      document.removeEventListener('visibilitychange', onVisibility);
      window.removeEventListener('resize', onWinResize);
      host.remove();
    }
  };

  aetherInstances.set(host,api);
  applyGeometry();
  onVisibility();
  if (currentPageId) navigate(currentPageId);

  return api;
}

  const api = {
    AETHER_VERSION,
    AETHER_CSS,
    AETHER_TOKENS_CSS,
    BUILTIN_THEMES,
    registerTheme,
    getTheme,
    listThemes,
    renderThemeCSS,
    VALID_MODES,
    normalizeMode,
    resolveMode,
    createModeController,
    sampleIslandSpring,
    sampleSpringFrames,
    installSpringControls,
    computeDepthTravel,
    clearDepthHandoff,
    animateDepthTransition,
    createWindowMorphController,
    captureResponsiveMotion,
    finishResponsiveMotion,
    animateReorder,
    installDetailsMotion,
    installOverlayScrollbar,
    AETHER_ICONS,
    icon,
    createToastManager,
    createVirtualQueue,
    createIncrementalLog,
    setConditionalVisible,
    setConditionalGroup,
    createDateRangePicker,
    createTimePicker,
    createDateTimePicker,
    createDateTimeRangePicker,
    createSegmentedControl,
    createTaskToolbar,
    createAetherConsole
  };
  globalScope.AetherUI = api;
})(typeof unsafeWindow !== 'undefined' ? unsafeWindow : globalThis);
