/*! Aether UI v2.3.6 | theme: amber | MIT License | Author: Danny Liang */
(function (globalScope) {
  "use strict";

const AETHER_VERSION = "2.3.6";

const AETHER_BUILT_THEMES = ["amber"];

const AETHER_CSS = "/* ---------- Aether Amber (琥珀暖金) — Light ---------- */\n:host([data-aether-theme=\"amber\"][data-theme=\"light\"]),\n.aether-console[data-aether-theme=\"amber\"][data-theme=\"light\"],\n.aether-island-morph-shell[data-aether-theme=\"amber\"][data-theme=\"light\"],\n.console[data-aether-theme=\"amber\"][data-theme=\"light\"],\n.aether-ball[data-aether-theme=\"amber\"][data-theme=\"light\"] {\n  --aether-shell-bg: radial-gradient(ellipse 62% 54% at 12% 6%, rgba(255, 244, 207, .26), rgba(255, 244, 207, 0) 68%), radial-gradient(ellipse 58% 50% at 88% 10%, rgba(255, 220, 157, .22), rgba(255, 220, 157, 0) 66%), radial-gradient(ellipse 54% 46% at 84% 92%, rgba(244, 172, 120, .16), rgba(244, 172, 120, 0) 70%), #faf6ef;\n  --aether-island-bg: radial-gradient(ellipse 70% 120% at 15% 0%, rgba(255, 244, 207, .24), rgba(255, 244, 207, 0) 70%), radial-gradient(ellipse 70% 120% at 85% 100%, rgba(244, 172, 120, .18), rgba(244, 172, 120, 0) 70%), rgba(250, 246, 239, .95);\n  --aether-stage-bg: #f7f0e5;\n  --aether-card-bg: #fffdf8;\n  --aether-card-surface: #fffdf8;\n  --aether-card-elevated: #ffffff;\n  --aether-surface-hover: #f1e5d2;\n  --aether-input-bg: #fffdf8;\n  --aether-glass-btn: rgba(255, 253, 248, .62);\n  --aether-glass-btn-hover: rgba(255, 253, 248, .90);\n  --aether-rail-flyout-bg: rgba(255, 253, 248, .82);\n  --aether-primary-grad: linear-gradient(135deg, #fff4cf 0%, #ffdc9d 56%, #f4ac78 100%);\n  --aether-primary-ink: #594332;\n  --aether-primary-grad-hover: linear-gradient(135deg, #ffedbd 0%, #ffd28e 56%, #efa16b 100%);\n  --aether-btn-bg: linear-gradient(180deg, #fffdf8 0%, #faf6ef 100%);\n  --aether-text: #594332;\n  --aether-muted: #635342;\n  --aether-muted-2: #7a6650;\n  --aether-hairline: rgba(120, 95, 65, .18);\n  --aether-line: rgba(120, 95, 65, .24);\n  --aether-accent: #9a6029;\n  --aether-accent-2: #dfad70;\n  --aether-accent-3: #d48a55;\n  --aether-accent-soft: rgba(166, 107, 53, .12);\n  --aether-accent-glow: rgba(255, 220, 157, .24);\n  --aether-shadow-tint: rgba(217, 197, 169, .12);\n  --aether-float-bg: linear-gradient(180deg,color-mix(in srgb,var(--aether-accent) 8%,white),color-mix(in srgb,var(--aether-accent) 15%,white));\n  --aether-float-tint: rgba(217,197,169,.22);\n  --aether-primary-shadow: 0 8px 20px -6px rgba(255, 220, 157, .46), 0 3px 8px -2px rgba(244, 172, 120, .30), inset 0 1px 1px rgba(255, 255, 255, .44);\n  --aether-ring-stop-1: #f4ac78;\n  --aether-ring-stop-2: #fff4cf;\n  --aether-ring-stop-3: #ffdc9d;\n  --aether-success: #4f8f62;\n  --aether-success-ink: #2f6b45;\n  --aether-success-soft: rgba(79, 143, 98, .14);\n  --aether-success-strong: #5aa06e;\n  --aether-success-grad: linear-gradient(135deg, #5aa06e, #4f8f62);\n  --aether-warn: #c07a12;\n  --aether-warn-ink: #8a5510;\n  --aether-warn-strong: #d59a3f;\n  --aether-warn-soft: rgba(192, 122, 18, .16);\n  --aether-danger: #c0553f;\n  --aether-danger-soft: rgba(192, 85, 63, .15);\n  --aether-danger-grad: linear-gradient(135deg, #d96a4f 0%, #c0553f 100%);\n  --aether-danger-shadow: 0 8px 18px -6px rgba(192, 85, 63, .40), inset 0 1px 1px rgba(255, 255, 255, .36);\n  --aether-log-error: #b4462f;\n  --aether-log-success: #3f7d55;\n  --aether-log-warning: #9a6a1f;\n  --aether-scroll-thumb: rgba(120, 100, 78, .34);\n  --aether-scroll-thumb-hover: rgba(100, 80, 58, .56);\n  --aether-scroll-thumb-active: rgba(80, 62, 42, .76);\n  --aether-scroll-track-hover: rgba(150, 125, 95, .10);\n  --aether-select-option-bg: linear-gradient(135deg, #5b4a38, #3f342a);\n  --aether-inset-bg: rgba(238, 226, 208, .52);\n  --aether-backdrop: rgba(36, 26, 18, .42);\n  --aether-brand-mark-shadow: 0 3px 8px -2px rgba(230, 165, 109, .38), 0 1px 2px rgba(89, 67, 50, .14), inset 0 1px 1px rgba(255, 255, 255, .52), inset 0 -2px 3px rgba(89, 67, 50, .22);\n  --aether-control-primary-shadow: 0 8px 22px -5px rgba(230, 165, 109, .44), 0 2px 8px -2px rgba(192, 120, 70, .30), inset 0 1px 1px rgba(255, 255, 255, .44), inset 0 -2px 4px rgba(120, 80, 45, .20);\n  --aether-control-input-shadow: inset 0 2px 4px rgba(90, 70, 45, .07), 0 1px 2px rgba(255, 255, 255, .05);\n  --aether-control-danger-grad: linear-gradient(135deg, #e0836a 0%, #c0553f 100%);\n  --aether-control-danger-shadow: 0 8px 20px -5px rgba(192, 85, 63, .40), 0 2px 6px -2px rgba(140, 50, 35, .24), inset 0 1px 1px rgba(255, 255, 255, .38), inset 0 -2px 4px rgba(120, 40, 25, .22);\n  --aether-log-bg: #302a24;\n  --aether-log-text: #f2e6d5;\n  color-scheme: light;\n}\n\n/* ---------- Aether Amber (琥珀暖金) — Dark ---------- */\n:host([data-aether-theme=\"amber\"][data-theme=\"dark\"]),\n.aether-console[data-aether-theme=\"amber\"][data-theme=\"dark\"],\n.aether-island-morph-shell[data-aether-theme=\"amber\"][data-theme=\"dark\"],\n.console[data-aether-theme=\"amber\"][data-theme=\"dark\"],\n.aether-ball[data-aether-theme=\"amber\"][data-theme=\"dark\"] {\n  --aether-shell-bg: radial-gradient(ellipse 62% 54% at 12% 6%, rgba(243, 205, 152, .17), rgba(243, 205, 152, 0) 66%), radial-gradient(ellipse 58% 50% at 88% 12%, rgba(230, 165, 109, .13), rgba(230, 165, 109, 0) 64%), radial-gradient(ellipse 52% 46% at 82% 92%, rgba(230, 165, 109, .14), rgba(230, 165, 109, 0) 68%), #24211d;\n  --aether-island-bg: radial-gradient(ellipse 70% 120% at 15% 0%, rgba(243, 205, 152, .20), rgba(243, 205, 152, 0) 70%), radial-gradient(ellipse 70% 120% at 85% 100%, rgba(230, 165, 109, .14), rgba(230, 165, 109, 0) 70%), rgba(36, 33, 29, .95);\n  --aether-stage-bg: #241f1a;\n  --aether-card-bg: #2f2923;\n  --aether-card-surface: #2f2923;\n  --aether-card-elevated: #3a332c;\n  --aether-surface-hover: #3f372e;\n  --aether-input-bg: #393129;\n  --aether-glass-btn: rgba(242, 230, 213, .07);\n  --aether-glass-btn-hover: rgba(242, 230, 213, .14);\n  --aether-rail-flyout-bg: rgba(36, 33, 29, .84);\n  --aether-primary-grad: linear-gradient(135deg, #65503b 0%, #a4784d 56%, #c58a56 100%);\n  --aether-primary-ink: #ffffff;\n  --aether-primary-grad-hover: linear-gradient(135deg, #735b43 0%, #af8052 56%, #d49a66 100%);\n  --aether-btn-bg: linear-gradient(180deg, #393129 0%, #302a24 100%);\n  --aether-text: #f2e6d5;\n  --aether-muted: #bfb09c;\n  --aether-muted-2: #a08f78;\n  --aether-hairline: rgba(230, 205, 170, .14);\n  --aether-line: rgba(230, 205, 170, .20);\n  --aether-accent: #f3cd98;\n  --aether-accent-2: #e6a56d;\n  --aether-accent-3: #c58a56;\n  --aether-accent-soft: rgba(243, 205, 152, .14);\n  --aether-accent-glow: rgba(243, 205, 152, .26);\n  --aether-shadow-tint: rgba(0, 0, 0, .60);\n  --aether-float-bg: linear-gradient(180deg,var(--aether-card-elevated),var(--aether-card-bg));\n  --aether-float-tint: rgba(0,0,0,.72);\n  --aether-primary-shadow: 0 10px 24px -6px rgba(243, 205, 152, .44), 0 3px 10px -2px rgba(230, 165, 109, .34), inset 0 1px 1px rgba(255, 255, 255, .26);\n  --aether-ring-stop-1: #c58a56;\n  --aether-ring-stop-2: #f3cd98;\n  --aether-ring-stop-3: #e6a56d;\n  --aether-success: #4f8f62;\n  --aether-success-ink: #8cc7a0;\n  --aether-success-soft: rgba(79, 143, 98, .14);\n  --aether-success-strong: #5aa06e;\n  --aether-success-grad: linear-gradient(135deg, #5aa06e, #4f8f62);\n  --aether-warn: #c07a12;\n  --aether-warn-ink: #e0a24a;\n  --aether-warn-strong: #d59a3f;\n  --aether-warn-soft: rgba(192, 122, 18, .16);\n  --aether-danger: #c0553f;\n  --aether-danger-soft: rgba(192, 85, 63, .15);\n  --aether-danger-grad: linear-gradient(135deg, #d96a4f 0%, #c0553f 100%);\n  --aether-danger-shadow: 0 8px 18px -6px rgba(192, 85, 63, .34), inset 0 1px 1px rgba(255, 255, 255, .36);\n  --aether-log-error: #d97a63;\n  --aether-log-success: #6fb98a;\n  --aether-log-warning: #d0a35a;\n  --aether-scroll-thumb: rgba(215, 195, 165, .28);\n  --aether-scroll-thumb-hover: rgba(230, 215, 190, .50);\n  --aether-scroll-thumb-active: rgba(240, 230, 210, .72);\n  --aether-scroll-track-hover: rgba(200, 180, 150, .09);\n  --aether-select-option-bg: linear-gradient(135deg, #5b4a38, #3f342a);\n  --aether-inset-bg: rgba(28, 23, 18, .58);\n  --aether-backdrop: rgba(16, 12, 9, .48);\n  --aether-brand-mark-shadow: 0 3px 8px -2px rgba(230, 165, 109, .38), 0 1px 2px rgba(89, 67, 50, .14), inset 0 1px 1px rgba(255, 255, 255, .52), inset 0 -2px 3px rgba(89, 67, 50, .22);\n  --aether-control-primary-shadow: 0 8px 22px -5px rgba(230, 165, 109, .44), 0 2px 8px -2px rgba(192, 120, 70, .30), inset 0 1px 1px rgba(255, 255, 255, .44), inset 0 -2px 4px rgba(120, 80, 45, .20);\n  --aether-control-input-shadow: inset 0 2px 6px rgba(0, 0, 0, .40), 0 1px 0 rgba(255, 240, 220, .05);\n  --aether-control-danger-grad: linear-gradient(135deg, #e0836a 0%, #c0553f 100%);\n  --aether-control-danger-shadow: 0 8px 20px -5px rgba(192, 85, 63, .40), 0 2px 6px -2px rgba(140, 50, 35, .24), inset 0 1px 1px rgba(255, 255, 255, .38), inset 0 -2px 4px rgba(120, 40, 25, .22);\n  --aether-log-bg: rgba(36, 33, 29, .92);\n  --aether-log-text: #f2e6d5;\n  color-scheme: dark;\n}\n\n/* ---------- Shared Structural Elevation Tokens (Mode-Aware, Theme-Neutral) ---------- */\n:host([data-theme=\"light\"]), .console[data-theme=\"light\"], .aether-console[data-theme=\"light\"], .aether-island-morph-shell[data-theme=\"light\"], .aether-ball[data-theme=\"light\"] {\n  --aether-aura-spectrum: conic-gradient(from 0deg, #ff5c93 0deg, #ff8f5c 52deg, #ffd479 105deg, #4ae3a8 160deg, #4cc3ff 215deg, #7478ff 270deg, #b86bff 318deg, #ff5c93 360deg);\n  --aether-aura-glow: linear-gradient(90deg, #ff5c93, #ffd479, #4ae3a8, #4cc3ff, #b86bff);\n}\n:host([data-theme=\"dark\"]), .console[data-theme=\"dark\"], .aether-console[data-theme=\"dark\"], .aether-island-morph-shell[data-theme=\"dark\"], .aether-ball[data-theme=\"dark\"] {\n  --aether-aura-spectrum: conic-gradient(from 0deg, #ff5c93 0deg, #ff8f5c 52deg, #ffd479 105deg, #4ae3a8 160deg, #4cc3ff 215deg, #7478ff 270deg, #b86bff 318deg, #ff5c93 360deg);\n  --aether-aura-glow: linear-gradient(90deg, #ff5c93, #ffd479, #4ae3a8, #4cc3ff, #b86bff);\n}\n:host([data-aura=\"off\"]), .console[data-aura=\"off\"], .aether-console[data-aura=\"off\"], .aether-island-morph-shell[data-aura=\"off\"], .aether-ball[data-aura=\"off\"] {\n  --aether-aura-spectrum: none;\n  --aether-aura-glow: none;\n}\n:host([data-theme=\"light\"]), .console[data-theme=\"light\"], .aether-console[data-theme=\"light\"] {\n  --aether-glass-shadow: 0 4px 12px -4px var(--aether-shadow-tint),\n    inset 0 1px 1px rgba(255, 255, 255, .92);\n  --aether-stage-shadow: 0 1px 3px rgba(15, 23, 42, .10),\n    0 14px 36px -12px var(--aether-shadow-tint),\n    0 6px 16px -6px rgba(15, 23, 42, .08), var(--aether-relief-edge);\n  --aether-card-shadow: 0 1px 3px rgba(15, 23, 42, .10),\n    0 10px 26px -8px var(--aether-shadow-tint),\n    0 3px 8px -2px rgba(15, 23, 42, .06), var(--aether-relief-edge);\n  --aether-card-shadow-hover: 0 1px 3px rgba(15, 23, 42, .12),\n    0 16px 34px -8px var(--aether-accent-glow),\n    0 4px 12px -2px rgba(15, 23, 42, .08), var(--aether-relief-edge);\n  --aether-rail-flyout-shadow: 0 1px 3px rgba(15, 23, 42, .12),\n    0 10px 26px -6px rgba(20, 34, 62, .20),\n    0 20px 46px -14px rgba(15, 28, 56, .22), var(--aether-relief-edge);\n  --aether-btn-shadow: 0 4px 10px -3px var(--aether-shadow-tint),\n    0 1px 3px rgba(15, 23, 42, .06),\n    inset 0 1px 1px rgba(255, 255, 255, .96),\n    inset 0 -1px 2px rgba(148, 163, 184, .18);\n  --aether-control-shadow: 0 5px 14px -3px rgba(30, 58, 138, .18),\n    0 1px 4px 0 rgba(15, 23, 42, .09),\n    0 0 0 1px rgba(148, 163, 184, .12),\n    inset 0 1px 1px rgba(255, 255, 255, .98),\n    inset 0 -2px 3px rgba(148, 163, 184, .22);\n  --aether-input-shadow:\n    inset 0 2px 5px rgba(15, 23, 42, .05),\n    0 1px 0 rgba(255, 255, 255, .92);\n  --aether-recessed-bg: rgba(75, 100, 147, .035);\n  --aether-recessed-shadow:\n    inset 0 2px 5px rgba(15, 23, 42, .065),\n    inset 0 6px 14px -5px rgba(30, 58, 138, .085),\n    inset 0 0 0 1px rgba(15, 23, 42, .035),\n    inset 0 -1px 1px rgba(255, 255, 255, .88),\n    0 1px 0 rgba(255, 255, 255, .92);\n  --aether-btn-disabled-bg: linear-gradient(180deg, #f4f7fa 0%, #ecf0f6 100%);\n  --aether-btn-disabled-color: rgba(86, 100, 122, .62);\n  --aether-btn-disabled-shadow:\n    0 1px 2px rgba(15, 23, 42, .07),\n    0 5px 14px -5px var(--aether-shadow-tint),\n    0 2px 5px -1px rgba(15, 23, 42, .04),\n    var(--aether-relief-edge);\n  --aether-primary-disabled-bg: linear-gradient(135deg, #c4cddf 0%, #b0bdd1 100%);\n  --aether-primary-disabled-color: rgba(255, 255, 255, .89);\n  --aether-primary-disabled-shadow:\n    0 4px 12px -4px rgba(71, 85, 105, .24),\n    0 1px 4px -1px rgba(15, 23, 42, .10),\n    inset 0 1px 1px rgba(255, 255, 255, .40),\n    inset 0 -1px 3px rgba(51, 65, 85, .15);\n  --aether-log-dock-bg: linear-gradient(180deg, #d8e0eb 0%, #cbd5e3 100%);\n  --aether-log-dock-shadow: 0 14px 34px -12px rgba(15, 23, 42, .22), 0 4px 12px -4px rgba(15, 23, 42, .10), inset 0 1px 1px rgba(255, 255, 255, .72);\n  --aether-log-dock-text: #0f172a;\n  --aether-log-dock-head: #334155;\n  --aether-dialog-backdrop: rgba(15, 23, 42, .22);\n  --aether-nav-active-shadow: 0 4px 20px 2px var(--aether-accent-soft), 0 2px 8px 0 rgba(15, 23, 42, .05), inset 0 1px 1px rgba(255, 255, 255, .95);\n}\n\n:host([data-theme=\"dark\"]), .console[data-theme=\"dark\"], .aether-console[data-theme=\"dark\"] {\n  --aether-glass-shadow: 0 4px 12px -4px rgba(0, 0, 0, .45),\n    inset 0 1px 0 rgba(255, 255, 255, .12);\n  --aether-stage-shadow: 0 1px 4px rgba(0, 0, 0, .46),\n    0 18px 44px -12px rgba(0, 0, 0, .62),\n    0 6px 16px -4px rgba(0, 0, 0, .44), var(--aether-relief-edge);\n  --aether-card-shadow: 0 1px 4px rgba(0, 0, 0, .44),\n    0 12px 28px -8px rgba(0, 0, 0, .56),\n    0 3px 10px -2px rgba(0, 0, 0, .40), var(--aether-relief-edge);\n  --aether-card-shadow-hover: 0 1px 4px rgba(0, 0, 0, .48),\n    0 18px 36px -8px var(--aether-accent-glow),\n    0 4px 14px -2px rgba(0, 0, 0, .50), var(--aether-relief-edge);\n  --aether-rail-flyout-shadow: 0 1px 4px rgba(0, 0, 0, .48),\n    0 12px 30px -6px rgba(0, 0, 0, .58),\n    0 24px 54px -14px rgba(0, 0, 0, .68), var(--aether-relief-edge);\n  --aether-btn-shadow: 0 6px 14px -4px rgba(0, 0, 0, .52),\n    0 1px 3px rgba(0, 0, 0, .36),\n    inset 0 1px 0 rgba(255, 255, 255, .12),\n    inset 0 -1px 2px rgba(0, 0, 0, .38);\n  --aether-control-shadow: 0 7px 18px -4px rgba(0, 0, 0, .64),\n    0 1px 5px 0 rgba(0, 0, 0, .44),\n    0 0 0 1px rgba(255, 255, 255, .08),\n    inset 0 1px 0 rgba(255, 255, 255, .14),\n    inset 0 -2px 3px rgba(0, 0, 0, .46);\n  --aether-input-shadow:\n    inset 0 2px 6px rgba(0, 0, 0, .42),\n    0 1px 0 rgba(255, 255, 255, .06);\n  --aether-recessed-bg: rgba(15, 23, 42, .26);\n  --aether-recessed-shadow:\n    inset 0 2px 5px rgba(0, 0, 0, .34),\n    inset 0 7px 16px -6px rgba(0, 0, 0, .40),\n    inset 0 0 0 1px rgba(0, 0, 0, .18),\n    inset 0 -1px 0 rgba(255, 255, 255, .07),\n    0 1px 0 rgba(255, 255, 255, .06);\n  --aether-btn-disabled-bg: linear-gradient(180deg, rgba(49, 61, 84, .73) 0%, rgba(37, 47, 66, .78) 100%);\n  --aether-btn-disabled-color: rgba(158, 172, 194, .57);\n  --aether-btn-disabled-shadow:\n    0 1px 3px rgba(0, 0, 0, .32),\n    0 6px 16px -6px rgba(0, 0, 0, .42),\n    0 2px 6px -2px rgba(0, 0, 0, .28),\n    var(--aether-relief-edge);\n  --aether-primary-disabled-bg: linear-gradient(135deg, #424f67 0%, #364258 100%);\n  --aether-primary-disabled-color: rgba(226, 232, 240, .65);\n  --aether-primary-disabled-shadow:\n    0 4px 14px -4px rgba(0, 0, 0, .40),\n    0 1px 4px -1px rgba(0, 0, 0, .26),\n    inset 0 1px 0 rgba(255, 255, 255, .13),\n    inset 0 -1px 3px rgba(0, 0, 0, .31);\n  --aether-log-dock-bg: linear-gradient(180deg, #1b2436 0%, #151d2e 100%);\n  --aether-log-dock-shadow: 0 16px 38px -12px rgba(0, 0, 0, .62), 0 4px 14px -4px rgba(0, 0, 0, .42), inset 0 1px 0 rgba(255, 255, 255, .09);\n  --aether-log-dock-text: #d9e4f5;\n  --aether-log-dock-head: #94a4bd;\n  --aether-dialog-backdrop: var(--aether-backdrop);\n  --aether-nav-active-shadow: 0 4px 22px 2px var(--aether-accent-glow), 0 2px 10px 0 rgba(0, 0, 0, .42), inset 0 1px 0 rgba(255, 255, 255, .14);\n}\n\n/* Aether Depth · shared geometry and material */\n:host {\n  --aether-radius-window:30px;\n  --aether-radius-stage:26px;\n  --aether-radius-card:24px;\n  --aether-radius-control:14px;\n  --aether-duration-window:320ms;\n  --aether-duration-menu-open:460ms;\n  --aether-duration-menu-close:420ms;\n  --aether-duration-conditional:240ms;\n}\n:host([data-theme=\"light\"]), .console[data-theme=\"light\"], .aether-console[data-theme=\"light\"], .aether-ball[data-theme=\"light\"], .aether-island-morph-shell[data-theme=\"light\"], .island-morph-shell[data-theme=\"light\"] {\n  --aether-island-shadow:0 1px 3px rgba(15,23,42,.12),0 10px 24px -6px rgba(20,34,62,.20),0 20px 46px -14px rgba(15,28,56,.22), var(--aether-relief-edge);\n  --aether-window-shadow:0 1px 3px rgba(15,23,42,.12),0 10px 26px -6px rgba(20,34,62,.20),0 24px 56px -16px rgba(15,28,56,.24), var(--aether-relief-edge);\n  --aether-float-shadow:0 1px 3px rgba(15,23,42,.12),0 14px 34px -10px var(--aether-float-tint,var(--aether-shadow-tint)),0 4px 12px -4px rgba(15,23,42,.08), var(--aether-relief-edge);\n  --aether-orb-bg:radial-gradient(circle at 30% 22%,color-mix(in srgb,var(--aether-accent) 42%,white),var(--aether-accent) 46%,var(--aether-accent-2) 100%);\n  --aether-orb-ink:#ffffff;\n  --aether-orb-shadow:0 14px 30px -6px var(--aether-accent-glow),0 5px 14px -2px var(--aether-shadow-tint),inset 0 3px 6px rgba(255,255,255,.64),inset 0 -5px 10px rgba(55,48,80,.42);\n  --aether-orb-rim:rgba(255,255,255,.48);\n}\n:host([data-theme=\"dark\"]), .console[data-theme=\"dark\"], .aether-console[data-theme=\"dark\"], .aether-ball[data-theme=\"dark\"], .aether-island-morph-shell[data-theme=\"dark\"], .island-morph-shell[data-theme=\"dark\"] {\n  --aether-island-shadow:0 1px 4px rgba(0,0,0,.50),0 12px 28px -6px rgba(0,0,0,.58),0 24px 54px -14px rgba(0,0,0,.68), var(--aether-relief-edge);\n  --aether-window-shadow:0 1px 4px rgba(0,0,0,.48),0 12px 30px -6px rgba(0,0,0,.58),0 28px 64px -16px rgba(0,0,0,.68), var(--aether-relief-edge);\n  --aether-float-shadow:0 1px 4px rgba(0,0,0,.48),0 18px 42px -10px rgba(0,0,0,.72),0 4px 14px -4px rgba(0,0,0,.48), var(--aether-relief-edge);\n  --aether-orb-bg:radial-gradient(circle at 30% 22%,var(--aether-ring-stop-2),var(--aether-accent) 48%,var(--aether-accent-2) 100%);\n  --aether-orb-ink:#ffffff;\n  --aether-orb-shadow:0 16px 34px -6px var(--aether-accent-glow),0 5px 14px -2px var(--aether-shadow-tint),inset 0 2px 5px rgba(255,255,255,.48),inset 0 -5px 10px rgba(15,23,42,.58);\n  --aether-orb-rim:rgba(255,255,255,.30);\n}\n\n /* Shared tactile edge: Aether-UI native window border relief applied globally. */\n:host, .console, .aether-console, .aether-ball, .aether-island-morph-shell, .island-morph-shell {\n  --aether-relief-edge: inset 0 -2px 6px rgba(28,45,82,.08), inset 0 0 12px -4px rgba(28,45,82,.09);\n  --aether-subpanel-shadow: inset 0 2px 5px rgba(30,58,138,.06), 0 2px 8px -3px rgba(30,58,138,.08), var(--aether-relief-edge);\n}\n:host([data-theme=\"dark\"]), .console[data-theme=\"dark\"], .aether-console[data-theme=\"dark\"], .aether-ball[data-theme=\"dark\"], .aether-island-morph-shell[data-theme=\"dark\"], .island-morph-shell[data-theme=\"dark\"] {\n  --aether-relief-edge: inset 0 -2px 6px rgba(0,0,0,.44), inset 0 0 14px -4px rgba(0,0,0,.46);\n  --aether-subpanel-shadow: inset 0 2px 6px rgba(0,0,0,.38), 0 2px 8px -3px rgba(0,0,0,.42), var(--aether-relief-edge);\n}\n\n\n/* ---------- Aether Amber (琥珀暖金) — Light — Structural Overrides ---------- */\n:host([data-aether-theme=\"amber\"][data-theme=\"light\"]),\n.aether-console[data-aether-theme=\"amber\"][data-theme=\"light\"],\n.aether-island-morph-shell[data-aether-theme=\"amber\"][data-theme=\"light\"],\n.console[data-aether-theme=\"amber\"][data-theme=\"light\"],\n.aether-ball[data-aether-theme=\"amber\"][data-theme=\"light\"] {\n  --aether-btn-disabled-bg: linear-gradient(180deg, #f4ebdd 0%, #eadbc8 100%);\n  --aether-btn-disabled-color: rgba(89, 67, 50, .48);\n  --aether-btn-disabled-shadow: 0 1px 2px rgba(72, 46, 20, .06), inset 0 1px 0 rgba(255, 255, 255, .4);\n  --aether-primary-disabled-bg: linear-gradient(135deg, #e9d7bd 0%, #d6bc9b 100%);\n  --aether-primary-disabled-color: rgba(89, 67, 50, .58);\n  --aether-primary-disabled-shadow: 0 4px 10px -6px rgba(120, 80, 45, .22), inset 0 1px 0 rgba(255, 255, 255, .4);\n  --aether-log-dock-bg: linear-gradient(180deg, #ede3d4 0%, #e1d3be 100%);\n  --aether-log-dock-shadow: 0 14px 34px -12px rgba(72, 46, 20, .22), 0 4px 12px -4px rgba(72, 46, 20, .10), inset 0 1px 1px rgba(255, 255, 255, .78);\n  --aether-log-dock-text: #2e241b;\n  --aether-log-dock-head: #6b5744;\n}\n\n/* ---------- Aether Amber (琥珀暖金) — Dark — Structural Overrides ---------- */\n:host([data-aether-theme=\"amber\"][data-theme=\"dark\"]),\n.aether-console[data-aether-theme=\"amber\"][data-theme=\"dark\"],\n.aether-island-morph-shell[data-aether-theme=\"amber\"][data-theme=\"dark\"],\n.console[data-aether-theme=\"amber\"][data-theme=\"dark\"],\n.aether-ball[data-aether-theme=\"amber\"][data-theme=\"dark\"] {\n  --aether-btn-disabled-bg: linear-gradient(180deg, #3a332c 0%, #302a24 100%);\n  --aether-btn-disabled-color: rgba(242, 230, 213, .42);\n  --aether-btn-disabled-shadow: 0 1px 3px rgba(0, 0, 0, .3), inset 0 1px 0 rgba(255, 255, 255, .06);\n  --aether-primary-disabled-bg: linear-gradient(135deg, #4a3e32 0%, #3a3128 100%);\n  --aether-primary-disabled-color: rgba(242, 230, 213, .52);\n  --aether-primary-disabled-shadow: 0 4px 10px -6px rgba(0, 0, 0, .4), inset 0 1px 0 rgba(255, 255, 255, .08);\n  --aether-log-dock-bg: linear-gradient(180deg, #2f2821 0%, #241e18 100%);\n  --aether-log-dock-shadow: 0 16px 38px -12px rgba(0, 0, 0, .62), 0 4px 14px -4px rgba(0, 0, 0, .42), inset 0 1px 0 rgba(255, 240, 220, .09);\n  --aether-log-dock-text: #f2e6d5;\n  --aether-log-dock-head: #b9a68e;\n}\n\n/* ==========================================================================\n   Aether UI · Core Shell & Adaptive Layout (Theme-Agnostic)\n   Shadow DOM isolation, 3-tier responsive window, hover-only icon rail,\n   borderless topbar, and elevated content stage.\n   ========================================================================== */\n\n:host {\n  all: initial;\n  position: fixed;\n  inset: 0;\n  z-index: 2147483647;\n  pointer-events: none;\n  --aether-font-ui: -apple-system, BlinkMacSystemFont, \"SF Pro Text\", \"PingFang SC\", \"Helvetica Neue\", \"Microsoft YaHei\", sans-serif;\n  --aether-font-mono: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, \"PingFang SC\", monospace;\n  font-family: var(--aether-font-ui);\n  -webkit-font-smoothing: auto;\n  -moz-osx-font-smoothing: auto;\n  text-rendering: auto;\n  font-synthesis: none;\n}\n\n*, *::before, *::after { box-sizing: border-box; }\n[hidden] { display: none !important; }\nbutton, input, select, textarea { font-family: inherit; }\nbutton { -webkit-tap-highlight-color: transparent; }\n\n.aether-ico {\n  width: 18px;\n  height: 18px;\n  flex: 0 0 auto;\n  display: inline-block;\n  vertical-align: middle;\n}\n\n/* ---------- Console Window Shell ---------- */\n.aether-console {\n  position: fixed;\n  z-index: 2147483646;\n  display: grid;\n  grid-template-columns: 72px minmax(0, 1fr);\n  grid-template-rows: var(--aether-header-height,64px) minmax(0, 1fr);\n  border-radius: var(--aether-radius-window,30px);\n  overflow: hidden;\n  pointer-events: auto;\n  color: var(--aether-text);\n  background: var(--aether-shell-bg);\n  font-size: 13px;\n  font-weight: 500;\n  line-height: 1.5;\n  box-shadow: var(--aether-window-shadow);\n  transition: box-shadow .28s ease, border-radius .28s ease;\n}\n\n.aether-console[data-theme=\"dark\"] {\n  box-shadow: var(--aether-window-shadow);\n}\n\n.aether-console.is-dragging,\n.aether-console.is-resizing {\n  cursor: var(--aether-resize-cursor, grabbing);\n  --aether-rail-blur: 8px;\n  user-select: none;\n}\n\n.aether-console.content-scrolling,\n.aether-console.module-exchanging {\n  --aether-rail-blur: 8px;\n}\n\n.aether-console.layout-transition {\n  overflow: hidden !important;\n  contain: layout paint;\n  transition:\n    left 320ms cubic-bezier(.22, 1, .36, 1),\n    top 320ms cubic-bezier(.22, 1, .36, 1),\n    width 320ms cubic-bezier(.22, 1, .36, 1),\n    height 320ms cubic-bezier(.22, 1, .36, 1),\n    box-shadow .28s ease,\n    border-radius .28s ease;\n}\n\n.aether-console.layout-transition[data-resize-axis=\"width\"] { transition-property: width, left; }\n.aether-console.layout-transition[data-resize-axis=\"height\"] { transition-property: height, top; }\n\n.aether-console.layout-transition .aether-content {\n  overflow: hidden !important;\n}\n\n.aether-console.is-hidden {\n  display: none;\n}\n\n/* Suppress all initial mount transitions (portrait drawer, rail width, geometry restore)\n   so refreshing or navigating never flashes the sidebar open and back closed. */\n.aether-console.is-booting,\n.aether-console.is-booting *,\n.aether-console.is-booting *::before,\n.aether-console.is-booting *::after {\n  transition: none !important;\n  animation: none !important;\n}\n\n/* ---------- Hover-Only Zero-Reflow Icon Rail ---------- */\n.aether-rail {\n  position: absolute;\n  isolation: isolate;\n  top: 8px;\n  bottom: 8px;\n  left: 8px;\n  width: 60px;\n  z-index: 26;\n  display: flex;\n  flex-direction: column;\n  padding: 16px 8px;\n  border-radius: 24px;\n  background: transparent;\n  overflow: hidden;\n  transition: width 420ms cubic-bezier(.25,.65,.25,1);\n}\n.aether-console:not(.minimized):not(.portrait) .aether-rail::before {\n  content: \"\";\n  position: absolute;\n  inset: 0;\n  z-index: -1;\n  border-radius: inherit;\n  pointer-events: none;\n  background: var(--aether-rail-flyout-bg);\n  box-shadow: var(--aether-menu-shadow);\n  opacity: 0;\n  backdrop-filter: none;\n  -webkit-backdrop-filter: none;\n  transition: opacity 420ms cubic-bezier(.25,.65,.25,1),\n    backdrop-filter 0s linear 420ms, -webkit-backdrop-filter 0s linear 420ms;\n}\n.aether-console:not(.minimized):not(.portrait):not(.is-resizing,.layout-transition) .aether-rail:hover {\n  width: 232px;\n  overflow: visible;\n  transition: width 460ms cubic-bezier(.25,.65,.25,1);\n}\n.aether-console:not(.minimized):not(.portrait):not(.is-resizing,.layout-transition) .aether-rail:hover::before {\n  opacity: 1;\n  backdrop-filter: blur(var(--aether-rail-blur, 20px)) saturate(150%);\n  -webkit-backdrop-filter: blur(var(--aether-rail-blur, 20px)) saturate(150%);\n  transition: opacity 360ms ease, backdrop-filter 0s, -webkit-backdrop-filter 0s;\n}\n.aether-console:is(.is-resizing,.layout-transition) .aether-rail::before {\n  opacity: 0;\n  backdrop-filter: none;\n  -webkit-backdrop-filter: none;\n  transition: none;\n}\n\n.aether-brand {\n  display: flex;\n  align-items: center;\n  gap: 11px;\n  width: 100%;\n  padding: 4px;\n  margin-bottom: 20px;\n  flex: 0 0 54px;\n  border: 0;\n  border-radius: 15px;\n  background: transparent;\n  color: var(--aether-text);\n  cursor: pointer;\n  text-align: left;\n  white-space: nowrap;\n}\n\n.aether-brand-mark {\n  flex: 0 0 36px;\n  width: 36px;\n  height: 36px;\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  border-radius: 13px;\n  background: var(--aether-primary-grad);\n  color: var(--aether-primary-ink, #ffffff);\n  box-shadow: var(--aether-brand-mark-shadow);\n}\n\n.aether-brand-text {\n  display: flex;\n  flex-direction: column;\n  min-width: 0;\n  opacity: 0;\n  transform: translateX(-4px);\n  pointer-events: none;\n  transition: opacity 240ms cubic-bezier(.25,.65,.25,1), transform 280ms cubic-bezier(.25,.65,.25,1);\n}\n\n.aether-console:not(.minimized):not(.portrait):not(.is-resizing, .layout-transition) .aether-rail:hover .aether-brand-text,\n.aether-console.menu-open .aether-brand-text {\n  opacity: 1;\n  transform: translateX(0);\n  pointer-events: auto;\n  transition: opacity 320ms ease 85ms, transform 360ms cubic-bezier(.25,.65,.25,1) 85ms;\n}\n\n.aether-brand-eyebrow {\n  font-size: 11px;\n  font-weight: 600;\n  letter-spacing: .035em;\n  text-transform: uppercase;\n  color: var(--aether-muted);\n  line-height: 1.2;\n}\n\n.aether-brand-name {\n  font-size: 18px;\n  font-weight: 650;\n  letter-spacing: -.02em;\n  color: var(--aether-text);\n  line-height: 1.4;\n}\n\n.aether-nav {\n  position: relative;\n  display: flex;\n  flex-direction: column;\n  gap: 5px;\n  flex: 1 1 auto;\n  overflow-y: auto;\n  scrollbar-width: none;\n}\n.aether-nav::-webkit-scrollbar { display: none; }\n\n.aether-nav-slider {\n  position: absolute;\n  left: 0;\n  right: 0;\n  top: 0;\n  height: 40px;\n  border-radius: 14px;\n  background: var(--aether-btn-bg);\n  box-shadow: 0 4px 20px 2px var(--aether-accent-soft),\n    0 2px 8px 0 rgba(15, 23, 42, .05),\n    inset 0 1px 1px rgba(255, 255, 255, .95);\n  pointer-events: none;\n  opacity: 0;\n  transition:\n    transform 360ms cubic-bezier(.22, 1, .36, 1),\n    height 260ms cubic-bezier(.22, 1, .36, 1),\n    opacity 180ms ease;\n}\n\n.aether-nav-item {\n  position: relative;\n  z-index: 1;\n  display: flex;\n  align-items: center;\n  gap: 12px;\n  width: 100%;\n  min-height: 40px;\n  padding: 10px 12px;\n  overflow: hidden;\n  border: 0;\n  border-radius: 14px;\n  background: transparent;\n  color: var(--aether-muted);\n  font-size: 13px;\n  font-weight: 500;\n  cursor: pointer;\n  white-space: nowrap;\n  text-align: left;\n  transition: background 160ms ease, color 160ms ease, box-shadow 160ms ease;\n}\n\n.aether-nav-item:hover {\n  background: var(--aether-btn-bg);\n  color: var(--aether-text);\n  box-shadow: var(--aether-btn-shadow);\n}\n\n.aether-nav-item.active {\n  color: var(--aether-accent);\n}\n\n.aether-nav-item.active .aether-ico {\n  color: var(--aether-accent);\n}\n\n.aether-nav-label {\n  opacity: 0;\n  transform: translateX(-4px);\n  pointer-events: none;\n  transition: opacity 240ms cubic-bezier(.25,.65,.25,1), transform 280ms cubic-bezier(.25,.65,.25,1);\n  overflow: hidden;\n  text-overflow: ellipsis;\n}\n\n.aether-console:not(.minimized):not(.portrait):not(.is-resizing, .layout-transition) .aether-rail:hover .aether-nav-label,\n.aether-console.menu-open .aether-nav-label {\n  opacity: 1;\n  transform: translateX(0);\n  pointer-events: auto;\n  transition: opacity 320ms ease 85ms, transform 360ms cubic-bezier(.25,.65,.25,1) 85ms;\n}\n\n.aether-rail-foot {\n  margin-top: auto;\n  padding: 10px 6px 2px;\n  border-top: 1px solid var(--aether-hairline);\n  font-size: 10.5px;\n  color: var(--aether-muted-2);\n  white-space: nowrap;\n  opacity: 0;\n  transform: translateX(-4px);\n  pointer-events: none;\n  transition: opacity 240ms cubic-bezier(.25,.65,.25,1), transform 280ms cubic-bezier(.25,.65,.25,1);\n}\n\n.aether-console:not(.minimized):not(.portrait):not(.is-resizing, .layout-transition) .aether-rail:hover .aether-rail-foot,\n.aether-console.menu-open .aether-rail-foot {\n  opacity: 1;\n  transform: translateX(0);\n  pointer-events: auto;\n  transition: opacity 320ms ease 85ms, transform 360ms cubic-bezier(.25,.65,.25,1) 85ms;\n}\n\n.aether-rail-status {\n  display: flex;\n  align-items: center;\n  gap: 7px;\n  color: var(--aether-muted);\n  font-size: 11px;\n  font-weight: 400;\n  line-height: 1.6;\n  margin-bottom: 4px;\n}\n\n.aether-rail-foot > div:not(.aether-rail-status) {\n  font-weight: 400;\n  line-height: 1.8;\n}\n\n.aether-rail-foot b,\n.aether-rail-foot strong {\n  color: var(--aether-muted);\n  font-weight: 700;\n}\n\n.aether-dot-live {\n  width: 7px;\n  height: 7px;\n  min-width: 7px;\n  min-height: 7px;\n  flex: 0 0 7px;\n  display: inline-block;\n  aspect-ratio: 1 / 1;\n  box-sizing: border-box;\n  overflow: visible;\n  border-radius: 50%;\n  background: var(--aether-success);\n  box-shadow: 0 0 0 3px var(--aether-success-soft);\n}\n\n/* ---------- Portrait Drawer Mode ---------- */\n.aether-console.portrait {\n  grid-template-columns: minmax(0, 1fr);\n}\n\n.aether-console.portrait .aether-rail {\n  width: 232px;\n  padding: 16px 8px;\n  background: var(--aether-rail-flyout-bg);\n  backdrop-filter: none;\n  -webkit-backdrop-filter: none;\n  box-shadow: var(--aether-menu-shadow);\n  transform: translateX(calc(-100% - 24px));\n  opacity: 0;\n  visibility: hidden;\n  pointer-events: none;\n  transition:\n    transform 420ms cubic-bezier(.25,.65,.25,1),\n    opacity 300ms ease,\n    visibility 0s linear 420ms, backdrop-filter 0s linear 420ms, -webkit-backdrop-filter 0s linear 420ms;\n}\n\n.aether-console.portrait.menu-open:not(.is-resizing,.layout-transition) .aether-rail {\n  backdrop-filter: blur(var(--aether-rail-blur, 20px)) saturate(150%);\n  -webkit-backdrop-filter: blur(var(--aether-rail-blur, 20px)) saturate(150%);\n  transform: translateX(0);\n  opacity: 1;\n  visibility: visible;\n  pointer-events: auto;\n  transition:\n    transform 460ms cubic-bezier(.25,.65,.25,1),\n    opacity 320ms ease,\n    visibility 0s, backdrop-filter 0s, -webkit-backdrop-filter 0s;\n}\n\n.aether-console.portrait .aether-brand-text,\n.aether-console.portrait .aether-nav-label,\n.aether-console.portrait .aether-rail-foot {\n  opacity: 1;\n  transform: none;\n  pointer-events: auto;\n}\n\n/* Suppress rail transition & text during layout/resize transitions to prevent left-edge flash */\n.aether-console:is(.is-resizing, .layout-transition) .aether-rail {\n  transition: none !important;\n  pointer-events: none !important;\n  overflow: hidden !important;\n}\n\n.aether-console:is(.is-resizing, .layout-transition).portrait .aether-rail {\n  display: none !important;\n  visibility: hidden !important;\n  opacity: 0 !important;\n}\n\n.aether-console:is(.is-resizing, .layout-transition):not(.portrait):not(.minimized) .aether-rail {\n  width: 60px !important;\n}\n\n.aether-console:is(.is-resizing, .layout-transition):not(.portrait) .aether-rail :is(.aether-brand-text, .aether-nav-label, .aether-rail-foot) {\n  display: none !important;\n}\n\n.aether-console:is(.is-resizing, .layout-transition):not(.portrait) .aether-rail .aether-nav-item {\n  width: 48px !important;\n  transition: none !important;\n}\n\n.aether-menu-backdrop {\n  position: absolute;\n  inset: 0;\n  z-index: 25;\n  border: 0;\n  background: transparent;\n  display: none;\n}\n\n.aether-console.portrait.menu-open .aether-menu-backdrop {\n  display: block;\n}\n\n/* ---------- Borderless Glass Topbar ---------- */\n.aether-topbar {\n  grid-column: 2;\n  grid-row: 1;\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 12px;\n  padding: 28px 18px 12px 14px;\n  height:76px;\n  cursor: grab;\n  user-select: none;\n  position: relative;\n  z-index: 12;\n}\n.aether-console.is-dragging,\n.aether-console.is-dragging .aether-topbar,\n.aether-topbar:active {\n  cursor: grabbing;\n}\n\n.aether-console.portrait .aether-topbar {\n  grid-column: 1;\n  padding-left: 14px;\n}\n\n.aether-top-left {\n  display: flex;\n  align-items: center;\n  gap: 10px;\n  flex: 1 1 auto;\n  min-width: 0;\n}\n\n.aether-top-right,\n.aether-top-controls {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  flex: 0 0 auto;\n}\n\n.aether-menu-toggle {\n  display: none;\n  flex: 0 0 auto;\n  width: 32px;\n  height: 32px;\n  min-width: 32px;\n  aspect-ratio: 1;\n  border: 0;\n  border-radius: 50%;\n  background: var(--aether-glass-btn);\n  box-shadow: var(--aether-btn-shadow);\n  color: var(--aether-text);\n  align-items: center;\n  justify-content: center;\n  cursor: pointer;\n}\n\n.aether-console.portrait .aether-menu-toggle {\n  display: inline-flex;\n}\n\n.aether-crumb {\n  font-size: 16px;\n  font-weight: 800;\n  letter-spacing: -.02em;\n  color: var(--aether-text);\n  white-space: nowrap;\n  overflow: hidden;\n  text-overflow: ellipsis;\n}\n\n.aether-subtitle {\n  font-size: 11.5px;\n  color: var(--aether-muted-2);\n  white-space: nowrap;\n  overflow: hidden;\n  text-overflow: ellipsis;\n}\n\n.aether-console.portrait .aether-subtitle {\n  display: none !important;\n}\n.aether-console:not(.minimized)[data-layout=\"small\"] .aether-topbar .aether-crumb,\n.aether-console.portrait:not(.minimized) .aether-topbar .aether-crumb {\n  display: none;\n}\n.aether-console.minimized .aether-topbar .aether-crumb {\n  display: block;\n  font-size: 14px;\n  font-weight: 800;\n  letter-spacing: -.015em;\n}\n.aether-console:not(.minimized) .aether-topbar .aether-pill {\n  height: 30px;\n  min-height: 30px;\n  padding: 0 11px;\n  gap: 7px;\n  overflow: visible;\n  box-sizing: border-box;\n  border: 0;\n  border-radius: 999px;\n  background: var(--aether-glass-btn);\n  color: var(--aether-text);\n  box-shadow: var(--aether-glass-shadow);\n  font-size: 11px;\n  font-weight: 600;\n}\n.aether-console:not(.minimized) .aether-topbar .aether-pill-dot {\n  width: 6px;\n  height: 6px;\n  min-width: 6px;\n  min-height: 6px;\n  flex: 0 0 6px;\n  display: inline-block;\n  aspect-ratio: 1 / 1;\n  box-sizing: border-box;\n  overflow: visible;\n  background: var(--aether-success);\n  box-shadow: 0 0 0 3px var(--aether-success-soft);\n}\n.aether-console[data-task-state=\"paused\"] .aether-topbar .aether-pill {\n  color: var(--aether-warn-ink, var(--aether-warn));\n  background: var(--aether-warn-soft);\n  box-shadow: var(--aether-glass-shadow);\n}\n.aether-console[data-task-state=\"paused\"] .aether-topbar .aether-pill-dot {\n  background: var(--aether-warn);\n  box-shadow: 0 0 0 3px var(--aether-warn-soft);\n}\n\n/* ---------- Elevated Content Stage ---------- */\n.aether-stage-wrap {\n  grid-column: 2;\n  grid-row: 2;\n  position: relative;\n  min-height: 0;\n  margin: var(--aether-stage-top,22px) var(--aether-stage-inset,24px) var(--aether-stage-inset,24px) 8px;\n  border-radius: var(--aether-radius-stage,26px);\n  background: var(--aether-stage-bg);\n  box-shadow: var(--aether-stage-shadow);\n  overflow: visible;\n}\n\n.aether-console.portrait .aether-stage-wrap {\n  grid-column: 1;\n  margin: 22px 16px 16px;\n}\n\n.aether-content {\n  position: relative;\n  border-radius: inherit;\n  width: 100%;\n  height: 100%;\n  padding: var(--aether-page-top,22px) var(--aether-page-padding,26px) 28px;\n  overscroll-behavior: contain;\n  overflow-y: auto;\n  overflow-x: hidden;\n  scrollbar-width: none;\n  will-change: scroll-position;\n  transform: translateZ(0);\n}\n.aether-content::-webkit-scrollbar { display: none; }\n\n.aether-console .aether-scrollbar {\n  position: absolute;\n  right: -11px;\n  top: 12px;\n  bottom: 12px;\n  width: 11px;\n  z-index: 20;\n  border-radius: 99px;\n  cursor: pointer;\n  user-select: none;\n  touch-action: none;\n  overscroll-behavior: contain;\n  transition: background-color .18s ease;\n}\n.aether-console.portrait .aether-scrollbar { right: -8px; width: 8px; }\n.aether-console .aether-scrollbar[hidden],\n.aether-console:is(.is-hidden, .minimized, .menu-open) .aether-scrollbar {\n  display: none !important;\n}\n.aether-console .aether-scrollbar:hover,\n.aether-console .aether-scrollbar.dragging {\n  background: var(--aether-scroll-track-hover);\n}\n.aether-console[data-theme=\"dark\"] .aether-scrollbar:hover,\n.aether-console[data-theme=\"dark\"] .aether-scrollbar.dragging {\n  background: var(--aether-scroll-track-hover);\n}\n.aether-console .aether-scrollbar-thumb {\n  position: absolute;\n  top: 0;\n  left: 0;\n  right: 0;\n  min-height: 36px;\n  will-change: transform;\n  cursor: grab;\n}\n.aether-console .aether-scrollbar.dragging,\n.aether-console .aether-scrollbar.dragging .aether-scrollbar-thumb {\n  cursor: grabbing;\n}\n.aether-console .aether-scrollbar-thumb::before {\n  content: '';\n  position: absolute;\n  top: 1px;\n  bottom: 1px;\n  left: 3px;\n  right: 3px;\n  border-radius: 99px;\n  background: var(--aether-scroll-thumb);\n  box-shadow: inset 0 0 0 .5px rgba(255, 255, 255, .42);\n  transition: left .16s ease, right .16s ease, background-color .16s ease, box-shadow .16s ease;\n}\n.aether-console.content-scrolling .aether-scrollbar-thumb::before,\n.aether-console .aether-scrollbar:hover .aether-scrollbar-thumb::before {\n  left: 2px;\n  right: 2px;\n  background: var(--aether-scroll-thumb-hover);\n  box-shadow: inset 0 0 0 .5px rgba(255, 255, 255, .55), 0 2px 6px rgba(26, 40, 71, .16);\n}\n.aether-console .aether-scrollbar.dragging .aether-scrollbar-thumb::before {\n  left: 1.5px;\n  right: 1.5px;\n  background: var(--aether-scroll-thumb-active);\n  box-shadow: inset 0 0 0 .5px rgba(255, 255, 255, .62), 0 2px 8px rgba(26, 40, 71, .24);\n}\n.aether-console[data-theme=\"dark\"] .aether-scrollbar-thumb::before {\n  background: var(--aether-scroll-thumb);\n  box-shadow: inset 0 0 0 .5px rgba(255, 255, 255, .14);\n}\n.aether-console[data-theme=\"dark\"].content-scrolling .aether-scrollbar-thumb::before,\n.aether-console[data-theme=\"dark\"] .aether-scrollbar:hover .aether-scrollbar-thumb::before {\n  background: var(--aether-scroll-thumb-hover);\n  box-shadow: inset 0 0 0 .5px rgba(255, 255, 255, .24), 0 2px 6px rgba(0, 0, 0, .32);\n}\n.aether-console[data-theme=\"dark\"] .aether-scrollbar.dragging .aether-scrollbar-thumb::before {\n  background: var(--aether-scroll-thumb-active);\n  box-shadow: inset 0 0 0 .5px rgba(255, 255, 255, .34), 0 2px 8px rgba(0, 0, 0, .42);\n}\n.aether-to-top {\n  position: absolute;\n  right: 18px;\n  bottom: 16px;\n  z-index: 22;\n  display: inline-flex;\n  align-items: center;\n  gap: 5px;\n  height: 32px;\n  padding: 0 12px;\n  border: 0;\n  border-radius: 14px;\n  background: var(--aether-float-bg);\n  color: var(--aether-text);\n  font-size: 11.5px;\n  font-weight: 600;\n  box-shadow: var(--aether-float-shadow);\n  cursor: pointer;\n  opacity: 0;\n  transform: translateY(8px);\n  pointer-events: none;\n  transition: opacity 200ms ease, transform 220ms cubic-bezier(.22, 1, .36, 1), background 160ms ease, color 160ms ease;\n}\n\n.aether-to-top.visible {\n  opacity: 1;\n  transform: translateY(0);\n  pointer-events: auto;\n}\n\n.aether-to-top.visible:hover {\n  background: var(--aether-btn-bg-hover);\n  transform: translateY(-1px);\n}\n\n.aether-console [data-aether-pressed=\"\"] { scale: .94; }\n.aether-console [data-aether-pressed=\"soft\"] { scale: .975; }\n.aether-console [data-aether-pressed=\"subtle\"] { scale: .985; }\n\n.aether-page-stage {\n  will-change: auto;\n}\n\n.aether-content.module-depth-motion {\n  overflow: hidden !important;\n  border-radius: var(--aether-radius-stage, 26px);\n  will-change: transform, opacity;\n}\n\n.aether-handoff-clip {\n  position: absolute;\n  overflow: hidden;\n  border-radius: var(--aether-radius-stage, 26px);\n  pointer-events: none;\n  z-index: 2;\n  will-change: transform, opacity;\n}\n\n.aether-console:is(.is-hidden, .minimized, .menu-open, .is-resizing) .aether-handoff-clip {\n  display: none;\n}\n\n.aether-handoff-body {\n  position: absolute;\n}\n\n/* Decorative exit layers cannot affect layout, focus, or pointer hit testing. */\n.aether-responsive-exit-text {\n  position: absolute;\n  display: block;\n  overflow: hidden;\n  white-space: nowrap;\n  pointer-events: none;\n  color: var(--aether-muted);\n  font-size: 11px;\n  z-index: 2;\n}\n\n/* ---------- 5-Edge Resize Handles (Left / Right / Top / Bottom / SE) ---------- */\n.aether-resize-left,\n.aether-resize-right {\n  position: absolute;\n  top: 18px;\n  bottom: 18px;\n  width: 8px;\n  cursor: ew-resize;\n  z-index: 30;\n}\n.aether-resize-left { left: 0; }\n.aether-resize-right { right: 0; }\n\n.aether-resize-top,\n.aether-resize-bottom {\n  position: absolute;\n  left: 18px;\n  right: 18px;\n  height: 8px;\n  cursor: ns-resize;\n  z-index: 30;\n}\n.aether-resize-top { top: 0; }\n.aether-resize-bottom { bottom: 0; }\n\n.aether-resize-se, .aether-resize-nw, .aether-resize-ne, .aether-resize-sw {\n  position: absolute;\n  touch-action: none;\n  width: 18px;\n  height: 18px;\n  cursor: nwse-resize;\n  z-index: 32;\n}\n\n.aether-resize-se { right: 0; bottom: 0; }\n.aether-resize-nw { left: 0; top: 0; }\n.aether-resize-ne { right: 0; top: 0; cursor: nesw-resize; }\n.aether-resize-sw { left: 0; bottom: 0; cursor: nesw-resize; }\n.aether-resize-left, .aether-resize-right, .aether-resize-top, .aether-resize-bottom { touch-action: none; }\n\n@media (prefers-reduced-motion: reduce) {\n  .aether-rail,\n  .aether-brand-text,\n  .aether-nav-label,\n  .aether-console {\n    transition: none !important;\n  }\n}\n\n/* Stable rail geometry; blur is gated by visibility rather than motion. */\n.aether-console:not(.portrait):not(.minimized) .aether-brand { height: 54px; min-height: 54px; flex-shrink: 0; border-radius: 16px; }\n.aether-console:not(.portrait):not(.minimized) .aether-nav-item { height: 43px; flex-shrink: 0; }\n.aether-brand:hover { background: var(--aether-btn-bg); box-shadow: var(--aether-btn-shadow); }\n.aether-nav-slider { transition-duration: 500ms,260ms,180ms; }\n.aether-nav-branch { width:100%; flex-shrink:0; }\n.aether-nav-branch summary { list-style:none; }\n.aether-nav-branch > summary:active { background: var(--aether-btn-bg); }\n.aether-nav-branch summary::-webkit-details-marker { display:none; }\n.aether-nav-branch[open] > summary { color:var(--aether-text); }\n\n.aether-console.portrait { --aether-page-top:18px; --aether-page-padding:18px; }\n\n/* Sculpted active-pill material and decoupled collapsed icon rail. */\n.aether-nav-slider { display: none; }\n.aether-topbar { cursor: grab; }\n.aether-console.is-dragging,\n.aether-console.is-dragging .aether-topbar,\n.aether-topbar:active { cursor: grabbing; }\n.aether-console.module-exchanging,\n.aether-console.aether-page-exchanging,\n.aether-console.content-scrolling {\n  --aether-rail-blur: 20px;\n}\n.aether-console:is(.is-resizing, .layout-transition):not(.portrait) .aether-rail .aether-nav-item {\n  width: 100%;\n}\n.aether-brand-mark.is-custom {\n  background: transparent;\n  box-shadow: none;\n  padding: 0;\n}\n.aether-rail .aether-nav-stack {\n  position: relative;\n  flex: 1 1 auto;\n  min-height: 0;\n  display: flex;\n  flex-direction: column;\n}\n.aether-rail .aether-nav-collapsed-rail {\n  display: none;\n}\n.aether-console:not(.minimized):not(.portrait) .aether-rail .aether-nav-collapsed-rail {\n  position: absolute;\n  inset: 0;\n  display: flex;\n  flex-direction: column;\n  gap: 5px;\n  padding: 6px 0 12px 0;\n  opacity: 1;\n  pointer-events: none;\n  transition: opacity 200ms ease 40ms;\n}\n.aether-console:not(.minimized):not(.portrait):not(.is-resizing,.layout-transition) .aether-rail:hover .aether-nav-collapsed-rail {\n  opacity: 0;\n  transition: opacity 130ms ease 0ms;\n}\n.aether-console:not(.minimized):not(.portrait) .aether-rail .aether-nav-stack > .aether-nav {\n  opacity: 0;\n  visibility: hidden;\n  pointer-events: none;\n  transition: opacity 160ms ease 0ms, visibility 0s linear 160ms;\n}\n.aether-console:not(.minimized):not(.portrait):not(.is-resizing,.layout-transition) .aether-rail:hover .aether-nav-stack > .aether-nav {\n  opacity: 1;\n  visibility: visible;\n  pointer-events: auto;\n  transition: opacity 240ms ease 60ms, visibility 0s linear 0s;\n}\n.aether-console .aether-nav-item.active,\n.aether-console .aether-nav-branch:has(.aether-nav-item.active) > summary.aether-nav-item,\n.aether-console .aether-nav-collapsed-item.active {\n  color: var(--aether-accent);\n  border-radius: 16px;\n  background: var(--aether-btn-bg);\n  box-shadow: var(--aether-nav-active-shadow);\n}\n.aether-console .aether-nav-item.active:hover,\n.aether-console .aether-nav-branch:has(.aether-nav-item.active) > summary.aether-nav-item:hover {\n  color: var(--aether-accent);\n  background: var(--aether-btn-bg);\n  box-shadow: var(--aether-nav-active-shadow);\n}\n.aether-console .aether-nav-branch:has(.aether-nav-item.active) > summary.aether-nav-item .aether-ico,\n.aether-console .aether-nav-collapsed-item.active .aether-ico {\n  color: var(--aether-accent);\n  opacity: 1;\n}\n.aether-nav-branch[open] > summary .aether-nav-branch-chevron {\n  transform: rotate(90deg);\n}\n@media (prefers-reduced-motion: reduce) {\n  .aether-rail .aether-nav-collapsed-rail,\n  .aether-rail .aether-nav-stack > .aether-nav { transition: none !important; }\n}\n.aether-nav {\n  padding: 16px 10px 18px;\n  margin: -10px -10px 0;\n  overflow-anchor: none;\n  overflow-x: hidden;\n}\n.aether-console:not(.portrait):not(.minimized) .aether-rail { overflow: visible; }\n.aether-console:not(.portrait):not(.minimized) .aether-rail:not(:hover) .aether-nav {\n  overflow: visible;\n}\n.aether-nav-branch-body { overflow: hidden; padding-left: 12px; }\n@media (prefers-reduced-motion: no-preference) {\n  @supports (interpolate-size: allow-keywords) and selector(details::details-content) {\n    .aether-nav-branch::details-content {\n      display: flow-root;\n      interpolate-size: allow-keywords;\n      block-size: 0;\n      opacity: 0;\n      overflow: clip;\n      transition: block-size 420ms cubic-bezier(.25, .65, .25, 1),\n        opacity 300ms cubic-bezier(.25, .65, .25, 1),\n        content-visibility 420ms allow-discrete;\n    }\n    .aether-nav-branch[open]::details-content {\n      block-size: auto;\n      opacity: 1;\n    }\n    @starting-style {\n      .aether-nav-branch[open]::details-content {\n        block-size: 0;\n        opacity: 0;\n      }\n    }\n  }\n}\n/* Prevent open submenu pills from clipping their soft shadows (square-corner shadow bug). */\n.aether-nav-branch::details-content {\n  overflow-clip-margin: 18px;\n}\n.aether-nav-branch[open]::details-content {\n  overflow: visible;\n}\n.aether-nav-branch[open] > .aether-nav-branch-body {\n  overflow: visible;\n}\n.aether-nav-branch-body > .aether-nav-item, .aether-nav-branch-body > .aether-nav-branch { margin-top: 5px; }\n.aether-console:not(.portrait):not(.minimized) .aether-rail :is(.aether-brand-text,.aether-nav-label,.aether-rail-foot) {\n  white-space: nowrap;\n}\n.aether-console:not(.portrait):not(.minimized) .aether-rail .aether-nav-item .aether-ico {\n  flex: 0 0 20px;\n}\n.aether-rail-foot { flex-shrink: 0; }\n@media (prefers-reduced-motion: reduce) {\n  .aether-rail::before, .aether-rail-foot { transition: none !important; }\n}\n.aether-console:not(.portrait):not(.minimized) .aether-rail:not(:hover) .aether-brand { overflow: visible; }\n.aether-nav-item.active:hover { background: transparent; box-shadow: none; color: var(--aether-accent); }\n.aether-nav-item[data-aether-pressed], .aether-win-btn[data-aether-pressed], .aether-brand[data-aether-pressed] {\n  scale: .94;\n  box-shadow: none;\n}\n.aether-nav-item:not(.active)[data-aether-pressed] {\n  background: var(--aether-btn-bg);\n  box-shadow: var(--aether-btn-shadow);\n  color: var(--aether-text);\n}\n.aether-nav-item.active[data-aether-pressed] { background: transparent; }\n\n.aether-console {\n  --aether-menu-shadow: var(--aether-window-shadow);\n}\n.aether-console[data-theme=\"dark\"] {\n  --aether-menu-shadow: var(--aether-window-shadow);\n}\n\n/* Strict horizontal centerline alignment for icon + text controls & chevron fade decoupling */\n.aether-rail .aether-nav-item { display: flex; align-items: center; line-height: 1; }\n.aether-rail .aether-nav-item > .aether-ico { display: block; width: 18px; height: 18px; flex: 0 0 18px; align-self: center; }\n.aether-rail .aether-nav-item > .aether-nav-label { display: block; min-width: 0; line-height: 18px; }\n.aether-rail .aether-nav-branch-chevron { display: block; align-self: center; margin-inline-start: auto; opacity: 0; pointer-events: none; transition: opacity 140ms ease, transform .2s ease; }\n.aether-console:not(.minimized):not(.portrait):not(.is-resizing,.layout-transition) .aether-rail:hover .aether-nav-branch-chevron,\n.aether-console.portrait.menu-open .aether-rail .aether-nav-branch-chevron { opacity: 1; pointer-events: auto; transition: opacity 280ms ease 85ms, transform .2s ease; }\n.aether-rail .aether-nav-branch-body .aether-nav-label { transform: none; transition: opacity 220ms ease 0ms; }\n.aether-console :is(.aether-card-title, .aether-btn, .aether-details > summary, .aether-pill, .aether-eyebrow, .aether-to-top) > .aether-ico { display: block; flex-shrink: 0; align-self: center; }\n@media (prefers-reduced-motion: reduce) {\n  .aether-rail .aether-nav-branch-chevron { transition: none !important; }\n}\n\n\n/* Aether Geometry / Depth / Pulse */\n.aether-console.portrait:not(.minimized) { border-radius:26px; }\n.aether-page-state { display:inline-flex; align-items:center; gap:6px; padding-left:3px; margin-left:-3px; color:var(--aether-muted); font-size:11px; min-width:0; overflow:hidden; text-overflow:ellipsis; white-space:nowrap; }\n.aether-page-state::before { content:\"\"; width:6px; height:6px; min-width:6px; min-height:6px; flex:0 0 6px; display:inline-block; aspect-ratio:1 / 1; box-sizing:border-box; overflow:visible; border-radius:50%; background:var(--aether-muted-2); }\n.aether-page-state[data-tone=\"ok\"] { color:var(--aether-success-ink, var(--aether-success)); }\n.aether-page-state[data-tone=\"ok\"]::before { background:var(--aether-success); box-shadow:0 0 0 3px var(--aether-success-soft); }\n.aether-page-state[data-tone=\"warn\"] { color:var(--aether-warn-ink, var(--aether-warn-strong)); }\n.aether-page-state[data-tone=\"warn\"]::before { background:var(--aether-warn); box-shadow:0 0 0 3px var(--aether-warn-soft); }\n.aether-shortcuts { display:flex; gap:6px; }\n.aether-shortcuts:empty,.aether-console.portrait .aether-shortcuts,.aether-console.portrait .aether-page-state { display:none; }\n.aether-nav-item.task-running::after { content:\"\"; width:6px;height:6px;min-width:6px;min-height:6px;display:inline-block;aspect-ratio:1/1;box-sizing:border-box;overflow:visible;border-radius:50%;background:var(--aether-success);flex:0 0 6px;box-shadow:0 0 0 3px var(--aether-success-soft); }\n.aether-rail-foot { font-size:10.5px; line-height:1.8; }\n.aether-dot-live { background:var(--aether-success); }\n.aether-to-top { border-radius:14px; background:var(--aether-float-bg); box-shadow:var(--aether-float-shadow); backdrop-filter:none; -webkit-backdrop-filter:none; }\n.aether-console.minimized .aether-page-state,.aether-console.minimized .aether-shortcuts { display:none; }\n.aether-console[data-task-state=\"paused\"] .aether-pill-dot { background:var(--aether-warn-strong); box-shadow:0 0 0 3px var(--aether-warn-soft); }\n.aether-page-stage { min-width:0; }\n\n/* ---------- Bottom home bar (iOS style) ---------- */\n.aether-home-bar {\n  position: absolute;\n  left: 50%;\n  bottom: 5px;\n  z-index: 60;\n  width: 150px;\n  height: 5px;\n  padding: 0;\n  border: 0;\n  border-radius: 999px;\n  background: color-mix(in srgb, var(--aether-text) 18%, transparent);\n  translate: -50% 0;\n  cursor: pointer;\n  touch-action: none;\n  transition: background 160ms ease;\n}\n.aether-home-bar:hover { background: color-mix(in srgb, var(--aether-text) 32%, transparent); }\n.aether-home-bar.is-dragging { transition: none; }\n.aether-console.minimized .aether-home-bar { display: none; }\n\n\n/* Aether Aura rotation (component consumers get it with the component layer). */\n@keyframes aether-aura-rotate {\n  from { transform: translate(-50%, -50%) rotate(0deg); }\n  to { transform: translate(-50%, -50%) rotate(360deg); }\n}\n\n/* ==========================================================================\n   Aether UI · Neumorphic Components (Aether Surface)\n   Sculpted cards, tactile buttons, inset inputs, 3D checkboxes, elastic\n   switches, status pills, progress bars, live logs, and floating toasts.\n   ========================================================================== */\n\n.aether-page-head {\n  margin-bottom: 20px;\n}\n\n.aether-eyebrow {\n  display: inline-flex;\n  align-items: center;\n  gap: 7px;\n  font-size: 11px;\n  font-weight: 650;\n  letter-spacing: .05em;\n  text-transform: uppercase;\n  color: var(--aether-accent);\n  margin-bottom: 4px;\n}\n\n/* Shared overview eyebrow dot: accent core + soft halo ring */\n.aether-eyebrow-dot {\n  width: 5px;\n  height: 5px;\n  min-width: 5px;\n  min-height: 5px;\n  flex: 0 0 5px;\n  display: inline-block;\n  aspect-ratio: 1 / 1;\n  border-radius: 50%;\n  background: var(--aether-accent);\n  box-shadow: 0 0 0 4px var(--aether-accent-soft);\n  box-sizing: border-box;\n  overflow: visible;\n}\n\n.aether-page-head h1 {\n  margin: 0;\n  font-size: 26px;\n  font-weight: 700;\n  letter-spacing: -.03em;\n  line-height: 1.3;\n  color: var(--aether-text);\n}\n\n.aether-page-head p {\n  margin: 6px 0 0;\n  font-size: 12.5px;\n  color: var(--aether-muted);\n  line-height: 1.65;\n}\n\n.aether-grid {\n  display: grid;\n  grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));\n  gap: 14px;\n}\n\n.aether-row {\n  display: flex;\n  flex-wrap: wrap;\n  align-items: center;\n  gap: 10px;\n}\n\n/* ---------- Sculpted Neumorphic Card ---------- */\n.aether-card {\n  position: relative;\n  padding: 21px;\n  border-radius: var(--aether-radius-card,24px);\n  background: var(--aether-card-surface);\n  color: var(--aether-text);\n  font-weight: 400;\n  line-height: 1.6;\n  box-shadow: var(--aether-card-shadow);\n  transition: all;\n}\n\n.aether-card.elevated {\n  background: var(--aether-card-elevated);\n}\n\n.aether-card.interactive:hover {\n  box-shadow: var(--aether-card-shadow-hover);\n  transform: translateY(-1px);\n}\n\n.aether-card-title {\n  display: inline-flex;\n  align-items: center;\n  gap: 7px;\n  margin: 0 0 4px;\n  font-size: 14px;\n  font-weight: 650;\n  line-height: 1.4;\n  color: var(--aether-text);\n  white-space: nowrap;\n}\n\n.aether-card-title > .aether-ico {\n  width: 16px;\n  height: 16px;\n  color: var(--aether-accent);\n}\n\n.aether-card > h3 {\n  margin: 16px 0 10px;\n}\n\n.aether-card > h3:first-child {\n  margin-top: 0;\n}\n\n.aether-card-sub {\n  margin: 0 0 14px;\n  font-size: 12px;\n  color: var(--aether-muted-2);\n  line-height: 1.6;\n}\n\n/* ---------- Tactile Neumorphic Buttons ---------- */\n.aether-btn {\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  gap: 6px;\n  min-height: 37px;\n  padding: 9px 13px;\n  border: 0;\n  border-radius: 14px;\n  background: var(--aether-btn-bg);\n  color: var(--aether-text);\n  font-size: 12px;\n  font-weight: 650;\n  box-shadow: var(--aether-control-shadow);\n  cursor: pointer;\n  user-select: none;\n  white-space: nowrap;\n  transition: transform 150ms ease, box-shadow 180ms ease, filter 160ms ease;\n}\n\n.aether-btn > .aether-ico {\n  width: 15px;\n  height: 15px;\n  flex-shrink: 0;\n}\n\n.aether-btn:hover:not(:disabled) {\n  box-shadow: var(--aether-control-shadow);\n}\n\n.aether-btn:not(.primary):not(.danger):hover:not(:disabled) {\n  color: var(--aether-accent);\n}\n\n.aether-btn[data-aether-pressed] {\n  scale: 0.94;\n}\n[data-aether-pressed=\"soft\"] {\n  scale: 0.975;\n}\n[data-aether-pressed=\"subtle\"] {\n  scale: 0.985;\n}\n\n.aether-btn.primary {\n  background: var(--aether-primary-grad);\n  color: var(--aether-primary-ink);\n  box-shadow: var(--aether-control-primary-shadow);\n}\n\n.aether-btn.primary:hover:not(:disabled),\n.aether-btn.primary:active:not(:disabled) {\n  background: var(--aether-primary-grad-hover);\n  box-shadow: var(--aether-control-primary-shadow);\n}\n\n.aether-btn.ghost {\n  background: var(--aether-btn-bg);\n  color: var(--aether-muted);\n  box-shadow: var(--aether-control-shadow);\n}\n\n.aether-btn.danger {\n  background: var(--aether-control-danger-grad);\n  color: #ffffff;\n  box-shadow: var(--aether-control-danger-shadow);\n}\n\n.aether-btn.danger:hover:not(:disabled),\n.aether-btn.danger:active:not(:disabled) {\n  box-shadow: var(--aether-control-danger-shadow);\n}\n\n.aether-btn.sm {\n  min-height: 30px;\n  padding: 5px 10px;\n  border-radius: 14px;\n  font-size: 11px;\n}\n\n.aether-btn.big {\n  min-height: 43px;\n  padding: 12px;\n  border-radius: 14px;\n  font-size: 13px;\n}\n\n.aether-btn.accent {\n  background: var(--aether-primary-grad);\n  color: var(--aether-primary-ink);\n  box-shadow: var(--aether-control-primary-shadow);\n}\n\n.aether-btn.accent:hover:not(:disabled),\n.aether-btn.accent:active:not(:disabled) {\n  background: var(--aether-primary-grad-hover);\n  box-shadow: var(--aether-control-primary-shadow);\n}\n\n.aether-btn:disabled {\n  opacity: .35;\n  background: var(--aether-btn-disabled-bg);\n  color: var(--aether-btn-disabled-color);\n  box-shadow: var(--aether-control-shadow);\n  cursor: not-allowed;\n}\n\n.aether-btn.danger:disabled {\n  box-shadow: var(--aether-btn-disabled-shadow);\n}\n\n.aether-btn.primary:disabled,\n.aether-btn.accent:disabled {\n  opacity: 1;\n  background: var(--aether-primary-disabled-bg);\n  color: var(--aether-primary-disabled-color);\n  box-shadow: var(--aether-control-primary-shadow);\n}\n\n/* ---------- Recessed Tactile Inputs ---------- */\n.aether-field {\n  display: flex;\n  flex-direction: column;\n  gap: 6px;\n  margin-bottom: 12px;\n}\n\n.aether-label {\n  font-size: 12px;\n  font-weight: 600;\n  color: var(--aether-muted);\n}\n\n.aether-input,\n.aether-select,\n.aether-textarea {\n  width: 100%;\n  padding: 0 11px;\n  border: 1px solid var(--aether-hairline);\n  border-radius: 14px;\n  height: 36px;\n  min-height: 36px;\n  background: var(--aether-input-bg);\n  color: var(--aether-text);\n  font-size: 12px;\n  line-height: 19.2px;\n  box-shadow: var(--aether-control-input-shadow);\n  outline: none;\n  transition: border-color 180ms ease, box-shadow 180ms ease, background 180ms ease;\n}\n\n.aether-textarea {\n  height: auto;\n  min-height: 108px;\n  padding: 9px 11px;\n  line-height: 1.7;\n}\n\n.aether-input:focus,\n.aether-select:focus,\n.aether-textarea:focus {\n  border-color: var(--aether-accent);\n  box-shadow: 0 0 0 3px var(--aether-accent-soft), var(--aether-input-shadow);\n}\n\n.aether-input::placeholder,\n.aether-textarea::placeholder {\n  color: var(--aether-muted-2);\n}\n\n/* ---------- 3D Neumorphic Switch ---------- */\n.aether-switch {\n  position: relative;\n  display: inline-flex;\n  align-items: center;\n  gap: 10px;\n  cursor: pointer;\n  user-select: none;\n  font-size: 12.5px;\n  color: var(--aether-text);\n}\n\n.aether-switch input {\n  position: absolute;\n  opacity: 0;\n  width: 1px;\n  height: 1px;\n}\n\n.aether-switch-track {\n  position: relative;\n  width: 40px;\n  height: 23px;\n  border-radius: 999px;\n  background: var(--aether-surface-hover);\n  box-shadow: var(--aether-input-shadow);\n  transition: background 200ms ease, box-shadow 200ms ease;\n}\n\n.aether-switch-knob {\n  position: absolute;\n  top: 2px;\n  left: 2px;\n  width: 19px;\n  height: 19px;\n  border-radius: 50%;\n  background: #ffffff;\n  box-shadow: 0 2px 6px rgba(15, 23, 42, .22), inset 0 1px 1px #ffffff;\n  transition: transform 180ms cubic-bezier(.22, 1, .36, 1);\n}\n\n.aether-switch input:checked + .aether-switch-track {\n  background: var(--aether-primary-grad);\n  box-shadow: var(--aether-primary-shadow);\n}\n\n.aether-switch input:checked + .aether-switch-track .aether-switch-knob {\n  transform: translateX(17px);\n}\n\n/* ---------- 3D Neumorphic Checkbox ---------- */\n.aether-check {\n  display: inline-flex;\n  align-items: center;\n  gap: 8px;\n  cursor: pointer;\n  user-select: none;\n  font-size: 12.5px;\n  color: var(--aether-text);\n}\n\n/* Sculpted checkbox material: inset face, contact shadow, soft rim. */\n.aether-console input[type=\"checkbox\"]:not(.aether-switch input),\n.aether-check input[type=\"checkbox\"] {\n  appearance: none;\n  -webkit-appearance: none;\n  box-sizing: border-box;\n  width: 18px;\n  height: 18px;\n  flex: 0 0 18px;\n  margin: 0;\n  padding: 0;\n  border-radius: 7px;\n  border: 0;\n  background: var(--aether-btn-bg);\n  box-shadow:\n    inset 0 2px 4px rgba(15, 23, 42, .14),\n    0 2px 6px -2px var(--aether-shadow-tint),\n    0 0 0 1px var(--aether-line);\n  display: inline-grid;\n  place-items: center;\n  cursor: pointer;\n  vertical-align: middle;\n  transition: background 160ms ease, box-shadow 160ms ease, transform 140ms ease;\n}\n\n.aether-console[data-theme=\"dark\"] input[type=\"checkbox\"]:not(.aether-switch input) {\n  box-shadow:\n    inset 0 2px 5px rgba(0, 0, 0, .58),\n    0 2px 6px -2px rgba(0, 0, 0, .48),\n    0 0 0 1px rgba(255, 255, 255, .10);\n}\n\n.aether-console input[type=\"checkbox\"]:not(.aether-switch input)::after,\n.aether-check input[type=\"checkbox\"]::after {\n  content: \"\";\n  width: 12px;\n  height: 12px;\n  background: var(--aether-primary-ink, #ffffff);\n  clip-path: polygon(8% 48%, 22% 34%, 43% 55%, 78% 20%, 92% 34%, 43% 83%);\n  transform: scale(0);\n  transition: transform 150ms cubic-bezier(.34, 1.56, .64, 1);\n}\n\n@keyframes aether-checkbox-pop {\n  0% { scale: .8; }\n  62% { scale: 1.13; }\n  82% { scale: .98; }\n  100% { scale: 1; }\n}\n\n@keyframes aether-checkbox-unpop {\n  0% { scale: 1; }\n  38% { scale: .82; }\n  74% { scale: 1.05; }\n  100% { scale: 1; }\n}\n\n@keyframes aether-check-draw {\n  from { stroke-dashoffset: 21; }\n  to { stroke-dashoffset: 0; }\n}\n\n@keyframes aether-check-erase {\n  from { stroke-dashoffset: 0; opacity: 1; }\n  to { stroke-dashoffset: 21; opacity: 0; }\n}\n\n.aether-console input[type=\"checkbox\"]:not(.aether-switch input):checked,\n.aether-console[data-theme=\"dark\"] input[type=\"checkbox\"]:not(.aether-switch input):checked,\n.aether-check input[type=\"checkbox\"]:checked {\n  background: var(--aether-primary-grad);\n  box-shadow:\n    0 4px 10px -3px var(--aether-accent-glow),\n    inset 0 1px 1px rgba(255, 255, 255, .40);\n  animation: aether-checkbox-pop 300ms both;\n}\n\n.aether-console input[type=\"checkbox\"]:not(.aether-switch input)[data-aether-checkbox-uncheck],\n.aether-check input[type=\"checkbox\"][data-aether-checkbox-uncheck],\n.aether-check-mark[data-aether-checkbox-uncheck] {\n  animation: aether-checkbox-unpop 280ms both;\n}\n\n.aether-check-mark path {\n  stroke-dasharray: 21;\n  stroke-dashoffset: 21;\n}\n\n.aether-check input[type=\"checkbox\"]:checked + .aether-check-mark {\n  animation: aether-checkbox-pop 300ms both;\n}\n\n.aether-check input[type=\"checkbox\"]:checked + .aether-check-mark path {\n  animation: aether-check-draw 300ms ease-out both;\n}\n\n.aether-check-mark[data-aether-checkbox-uncheck] path {\n  stroke-dasharray: 21;\n  animation: aether-check-erase 240ms ease-in both;\n}\n\n.aether-console input[type=\"checkbox\"]:not(.aether-switch input):checked::after,\n.aether-check input[type=\"checkbox\"]:checked::after {\n  transform: scale(1);\n}\n\n.aether-console input[type=\"checkbox\"]:not(.aether-switch input):focus-visible,\n.aether-check input[type=\"checkbox\"]:focus-visible {\n  outline: 2px solid var(--aether-accent);\n  outline-offset: 3px;\n}\n\n@media (prefers-reduced-motion: reduce) {\n  .aether-console input[type=\"checkbox\"]:not(.aether-switch input),\n  .aether-console input[type=\"checkbox\"]:not(.aether-switch input)::after,\n  .aether-check input[type=\"checkbox\"],\n  .aether-check input[type=\"checkbox\"]::after,\n  .aether-check-mark,\n  .aether-check-mark path {\n    animation: none !important;\n    transition: none !important;\n  }\n}\n\n/* ---------- Segmented Theme / Mode Switcher ---------- */\n.aether-segment {\n  display: inline-flex;\n  padding: 3px;\n  border-radius: 13px;\n  background: var(--aether-surface-hover);\n  box-shadow: var(--aether-input-shadow);\n  gap: 3px;\n}\n\n.aether-segment-btn {\n  padding: 6px 12px;\n  border: 0;\n  border-radius: 10px;\n  background: transparent;\n  color: var(--aether-muted);\n  font-size: 12px;\n  font-weight: 600;\n  cursor: pointer;\n  transition: background 160ms ease, color 160ms ease, box-shadow 160ms ease;\n}\n\n.aether-segment-btn.active {\n  background: var(--aether-card-elevated);\n  color: var(--aether-text);\n  box-shadow: var(--aether-btn-shadow);\n}\n\n/* ---------- Status Pill & Progress ---------- */\n@keyframes aether-pill-pulse {\n  0%, 100% { opacity: 1; transform: scale(1); }\n  50% { opacity: .45; transform: scale(.86); }\n}\n\n.aether-pill {\n  flex: 0 0 auto;\n  display: inline-flex;\n  align-items: center;\n  gap: 7px;\n  padding: 5px 11px;\n  border-radius: 999px;\n  overflow: visible;\n  font-size: 11.5px;\n  font-weight: 700;\n  color: var(--aether-text);\n  background: var(--aether-glass-btn);\n  box-shadow: var(--aether-glass-shadow);\n  white-space: nowrap;\n  transition: background 160ms ease, color 160ms ease, box-shadow 160ms ease;\n}\n\n.aether-pill.running {\n  background: linear-gradient(135deg, color-mix(in srgb, var(--aether-accent) 16%, transparent), color-mix(in srgb, var(--aether-accent-2) 16%, transparent));\n  color: var(--aether-accent);\n}\n\n.aether-pill.running .aether-pill-dot {\n  background: var(--aether-accent);\n  box-shadow: 0 0 0 4px color-mix(in srgb, var(--aether-accent) 18%, transparent);\n  animation: aether-pill-pulse 1.4s ease-in-out infinite;\n}\n\n.aether-pill.done {\n  background: var(--aether-success-soft);\n  color: var(--aether-success-ink);\n}\n\n.aether-pill.done .aether-pill-dot {\n  background: var(--aether-success);\n}\n\n.aether-pill.warn {\n  background: var(--aether-warn-soft);\n  color: var(--aether-warn-ink);\n}\n\n.aether-pill.warn .aether-pill-dot {\n  background: var(--aether-warn);\n}\n\n\n.aether-pill[hidden],\n.aether-island-progress[hidden] {\n  display: none !important;\n}\n\n.aether-pill-dot {\n  width: 7px;\n  height: 7px;\n  min-width: 7px;\n  min-height: 7px;\n  flex: 0 0 7px;\n  display: inline-block;\n  aspect-ratio: 1 / 1;\n  box-sizing: border-box;\n  overflow: visible;\n  border-radius: 50%;\n  background: var(--aether-success);\n  box-shadow: 0 0 0 3px var(--aether-success-soft);\n}\n\n.aether-progress {\n  width: 100%;\n  height: 7px;\n  border-radius: 999px;\n  background: var(--aether-surface-hover);\n  box-shadow: var(--aether-input-shadow);\n  overflow: hidden;\n}\n\n.aether-progress-bar {\n  height: 100%;\n  border-radius: 999px;\n  background: var(--aether-primary-grad);\n  transition: width 260ms cubic-bezier(.22, 1, .36, 1);\n}\n\n/* ---------- Stat Chip ---------- */\n.aether-stat {\n  display: flex;\n  flex-direction: column;\n  gap: 4px;\n  padding: 14px 16px;\n  border-radius: 16px;\n  background: var(--aether-card-elevated);\n  box-shadow: var(--aether-card-shadow);\n}\n\n.aether-stat-label {\n  font-size: 11px;\n  font-weight: 600;\n  color: var(--aether-muted-2);\n}\n\n.aether-stat-value {\n  font-size: 22px;\n  font-weight: 700;\n  letter-spacing: -.03em;\n  font-variant-numeric: tabular-nums;\n  color: var(--aether-text);\n}\n\n/* ---------- Log Viewer ---------- */\n.aether-log {\n  height: 160px;\n  min-height: 160px;\n  max-height: 240px;\n  margin: 0;\n  padding: 14px 16px;\n  border: 0;\n  border-radius: 16px;\n  background: var(--aether-log-bg);\n  color: var(--aether-log-text);\n  box-shadow: var(--aether-subpanel-shadow);\n  font-family: var(--aether-font-mono);\n  font-size: 11.5px;\n  line-height: 1.9;\n  overflow-y: auto;\n  white-space: pre-wrap;\n  overflow-wrap: anywhere;\n  scrollbar-width: thin;\n}\n.aether-log.tall {\n  height: 236px;\n  min-height: 236px;\n  max-height: 320px;\n}\n.aether-log:empty::before {\n  content: \"暂无运行日志\";\n  opacity: .48;\n  font-family: var(--aether-font-ui);\n}\n.aether-log .aether-log-row {\n  padding: 1px 0;\n  line-height: 1.75;\n}\n\n/* ---------- Floating Toasts (iOS top-down banner by default) ---------- */\n.aether-toasts {\n  position: fixed;\n  top: 18px;\n  bottom: auto;\n  left: 50%;\n  transform: translateX(-50%);\n  align-items: center;\n  display: flex;\n  flex-direction: column-reverse;\n  gap: 7px;\n  max-width: min(460px, calc(100vw - 40px));\n  pointer-events: none;\n  z-index: 35;\n}\n.aether-toasts[data-toast-placement=\"bottom\"] {\n  top: auto;\n  bottom: 30px;\n  flex-direction: column;\n}\n.aether-console > .aether-toasts {\n  position: absolute;\n  top: calc(var(--aether-topbar-height, 64px) + 10px);\n  bottom: auto;\n  left: var(--aether-rail-offset, 68px);\n  right: 0;\n  transform: none;\n  max-width: none;\n  padding-inline: 14px;\n  align-items: center;\n}\n.aether-console.portrait > .aether-toasts {\n  left: 0;\n}\n\n.aether-toast {\n  display: inline-flex;\n  align-items: center;\n  gap: 9px;\n  padding: 10px 14px;\n  border-radius: 14px;\n  background: var(--aether-card-elevated);\n  color: var(--aether-text);\n  font-size: 12.5px;\n  font-weight: 550;\n  line-height: 1.5;\n  max-width: min(420px, 100%);\n  box-shadow: var(--aether-rail-flyout-shadow);\n  opacity: 0;\n  transform: translateY(-18px) scale(.94);\n  transition: opacity 220ms cubic-bezier(.22, 1, .36, 1),\n    transform 340ms cubic-bezier(.18, 1.18, .32, 1);\n  pointer-events: auto;\n}\n.aether-toasts[data-toast-placement=\"bottom\"] .aether-toast {\n  transform: translateY(8px) scale(.96);\n}\n\n.aether-toast.in {\n  opacity: 1;\n  transform: translateY(0) scale(1);\n}\n\n.aether-toast-glyph {\n  width: 20px;\n  height: 20px;\n  border-radius: 50%;\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  font-size: 11px;\n  font-weight: 700;\n  color: var(--aether-primary-ink);\n  background: var(--aether-primary-grad);\n}\n\n.aether-toast.success .aether-toast-glyph {\n  color: #ffffff;\n  background: var(--aether-success-grad);\n}\n\n.aether-toast.error .aether-toast-glyph {\n  color: #ffffff;\n  background: var(--aether-danger-grad);\n}\n\n/* ---------- Smooth Accordion Details ---------- */\n.aether-details {\n  border-radius: 16px;\n  background: var(--aether-card-bg);\n  box-shadow: var(--aether-card-shadow);\n  overflow: hidden;\n}\n\n.aether-details > summary {\n  list-style: none;\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  padding: 13px 16px;\n  font-size: 13px;\n  font-weight: 650;\n  color: var(--aether-text);\n  cursor: pointer;\n  user-select: none;\n  transform-origin: left center;\n  transition: background 120ms ease;\n}\n\n.aether-details > summary:active { background: var(--aether-surface-hover); }\n.aether-details > summary::-webkit-details-marker { display: none; }\n.aether-details > summary:focus:not(:focus-visible) { outline: none; }\n.aether-details > summary:focus-visible {\n  border-radius: 16px;\n  outline: 2px solid var(--aether-accent);\n  outline-offset: -2px;\n}\n\n.aether-details-chevron {\n  transition: transform 220ms cubic-bezier(.22, 1, .36, 1);\n  color: var(--aether-muted);\n}\n\n.aether-details[open] > summary .aether-details-chevron {\n  transform: rotate(90deg);\n}\n\n.aether-details-body {\n  padding: 0 16px 14px;\n  font-size: 12.5px;\n  color: var(--aether-muted);\n  line-height: 1.65;\n}\n\n.aether-virtual-queue,.aether-incremental-log { max-height: 240px; overflow:auto; border-radius:12px; background:var(--aether-input-bg); }\n.aether-queue-row { box-sizing:border-box; display:flex; align-items:center; padding:0 12px; overflow:hidden; border-bottom:1px solid var(--aether-line); }\n.aether-log-row { padding:4px 10px; font-family:monospace; overflow-wrap:anywhere; }\n.aether-log-row[data-level=\"error\"] {color:var(--aether-log-error)}\n.aether-log-row[data-level=\"success\"] {color:var(--aether-log-success)}\n.aether-log-row[data-level=\"warning\"] {color:var(--aether-log-warning)}\n.aether-calendar { display:grid; gap:8px; width:100%; max-width:340px; }\n.aether-calendar-grid { display:grid; grid-template-columns:repeat(7,minmax(0,1fr)); text-align:center; gap:2px 0; }\n.aether-calendar-day { border:0; background:transparent; color:var(--aether-text); min-height:32px; cursor:pointer; }\n.aether-calendar-day:hover,.aether-calendar-day.in-range { background:var(--aether-btn-bg); }\n.aether-calendar-day.endpoint { border-radius:10px; background:var(--aether-primary-grad); color:var(--aether-primary-ink, #fff); }\n\n/* Aether Spring · continuous segmented thumb. */\n.aether-segment.has-slider { position:relative; isolation:isolate; max-width:100%; flex-wrap:wrap; }\n.aether-segment.has-slider > .aether-segment-btn { position:relative; z-index:1; min-height:30px; flex:1 1 auto; background:transparent; box-shadow:none; transition:color 160ms ease; }\n.aether-segment.has-slider:not(.slider-ready) > .aether-segment-btn.active { background:var(--aether-card-elevated); box-shadow:var(--aether-btn-shadow); }\n.aether-segment-slider { position:absolute; z-index:0; left:0; top:0; border-radius:10px; background:var(--aether-card-elevated); box-shadow:var(--aether-btn-shadow); pointer-events:none; opacity:0; }\n.slider-ready > .aether-segment-slider { opacity:1; transition:transform 380ms cubic-bezier(.22,1,.36,1),width 380ms cubic-bezier(.22,1,.36,1),height 380ms cubic-bezier(.22,1,.36,1); }\n@media(prefers-reduced-motion:reduce){.slider-ready > .aether-segment-slider{transition:none;}}\n\n/* Aether Surface · matched calendar material and connected range. */\n.aether-calendar { display:block; max-width:530px; min-width:0; }\n.aether-calendar-panel { padding:14px; background:var(--aether-card-elevated); border:0; border-radius:22px; box-shadow:var(--aether-card-shadow); color:var(--aether-text); }\n.aether-calendar-panel[popover] { position:fixed; margin:0; inset:auto; max-height:calc(100dvh - 16px); overflow:auto; pointer-events:auto; }\n.aether-calendar-trigger { width:100%; text-align:left; cursor:pointer; }\n.aether-calendar-head { display:flex; align-items:center; gap:4px; padding-bottom:8px; border-bottom:1px solid var(--aether-line); }\n.aether-calendar-head strong { flex:1; min-width:0; text-align:center; font-size:13px; color:var(--aether-accent); line-height:1.4; }\n.aether-calendar-nav { border:0; border-radius:9px; background:transparent; color:var(--aether-accent); width:28px; height:30px; cursor:pointer; flex-shrink:0; }\n.aether-calendar-nav:disabled,.aether-calendar-day:disabled { opacity:.42; cursor:default; }\n.aether-calendar-nav:not(:disabled):hover { background:var(--aether-accent-soft); }\n.aether-calendar-body { display:flex; gap:12px; margin-top:8px; }\n.aether-calendar-grid { flex:1; min-width:0; gap:3px 0; }\n.aether-calendar-grid > span { font-size:11px; color:var(--aether-muted); padding:5px 0; }\n.aether-calendar-day { border-radius:9px; min-height:32px; font-size:12px; padding:0; }\n.aether-calendar-day.in-range { border-radius:0; background:var(--aether-accent-soft); }\n.aether-calendar-day.endpoint { background:var(--aether-primary-grad); color:var(--aether-primary-ink, #fff); border-radius:9px; box-shadow:var(--aether-primary-shadow); }\n.aether-calendar-day.range-start:not(.range-end) { border-start-end-radius:0; border-end-end-radius:0; }\n.aether-calendar-day.range-end:not(.range-start) { border-start-start-radius:0; border-end-start-radius:0; }\n.aether-calendar-panel.range-preview .in-range:not(.endpoint) { background:var(--aether-surface-hover); }\n.aether-calendar-day:not(:disabled):hover { box-shadow:inset 0 0 0 1px var(--aether-accent); }\n.aether-calendar-day.outside { background:transparent; }\n.aether-calendar-day.today:not(.endpoint) { color:var(--aether-accent); font-weight:700; }\n.aether-calendar-result { margin-top:10px; color:var(--aether-muted); font-size:12px; text-align:center; }\n.aether-calendar-day:focus-visible,.aether-calendar-nav:focus-visible { outline:2px solid var(--aether-accent); outline-offset:-2px; }\n@media(max-width:460px){.aether-calendar-body{flex-direction:column;}}\n.aether-calendar-panel[data-layout=\"stack\"] .aether-calendar-body { flex-direction:column; }\n.aether-console.portrait .aether-calendar-panel:not([popover]) .aether-calendar-body { flex-direction:column; }\n.aether-calendar-panel.is-popup:not([popover]) { position:fixed; z-index:100; max-height:calc(100dvh - 16px); overflow:auto; }\n.aether-calendar-panel.is-popup {\n  clip-path: inset(-36px round 22px);\n  transition: clip-path 360ms cubic-bezier(.25,.65,.25,1),\n    display 360ms allow-discrete,\n    overlay 360ms allow-discrete;\n}\n.aether-calendar-panel.is-popup[hidden],\n.aether-calendar-panel.is-popup[popover]:not(:popover-open) {\n  clip-path: inset(0 0 100% 0 round 22px);\n}\n.aether-calendar-panel.is-popup[data-placement=\"top\"][hidden],\n.aether-calendar-panel.is-popup[data-placement=\"top\"][popover]:not(:popover-open) {\n  clip-path: inset(100% 0 0 0 round 22px);\n}\n@starting-style {\n  .aether-calendar-panel.is-popup:not([hidden]),\n  .aether-calendar-panel.is-popup[popover]:popover-open {\n    clip-path: inset(0 0 100% 0 round 22px);\n  }\n  .aether-calendar-panel.is-popup[data-placement=\"top\"]:not([hidden]),\n  .aether-calendar-panel.is-popup[data-placement=\"top\"][popover]:popover-open {\n    clip-path: inset(100% 0 0 0 round 22px);\n  }\n}\n@media (prefers-reduced-motion: reduce) {\n  .aether-calendar-panel.is-popup { transition: none; }\n}\n\n/* Shared page rhythm: all modules inherit the same layout contract. */\n.aether-page-stage { display:flex; flex-direction:column; gap:var(--aether-section-gap,14px); }\n.aether-page-stage > :is(h1,p,.aether-page-head,.aether-card,.aether-grid) { margin:0; }\n.aether-page-stage > h1,.aether-page-head h1 { font-size:var(--aether-page-title-size,22px); line-height:1.3; letter-spacing:-.03em; }\n.aether-page-stage > p { color:var(--aether-muted); line-height:1.65; }\n.aether-page-stage .aether-card { display:flex; flex-direction:column; align-items:stretch; gap:var(--aether-field-gap,12px); min-width:0; padding:var(--aether-card-padding,18px 20px); }\n.aether-page-stage .aether-card > :is(h3,p,.aether-row,.aether-segment,.aether-grid,.aether-field) { margin:0; }\n.aether-page-stage .aether-card > :is(.aether-card-title,h3) { font-size:14px; line-height:1.45; }\n.aether-page-stage .aether-card > :is(.aether-segment,.aether-btn) { align-self:flex-start; }\n.aether-grid { grid-template-columns:repeat(auto-fit,minmax(min(240px,100%),1fr)); }\n.aether-console.portrait { --aether-card-padding:14px 16px; }\n.aether-clock,.aether-datetime { min-width:0; width:100%; max-width:530px; }\n.aether-clock-trigger,.aether-calendar-trigger { display:flex; align-items:center; justify-content:space-between; font-variant-numeric:tabular-nums; }\n.aether-clock-trigger::after,\n.aether-calendar-trigger::after {\n  content: '';\n  display: block;\n  width: 15px;\n  height: 15px;\n  flex-shrink: 0;\n  margin-inline-start: 8px;\n  background-color: var(--aether-muted);\n  -webkit-mask-repeat: no-repeat;\n  -webkit-mask-position: center;\n  -webkit-mask-size: contain;\n  mask-repeat: no-repeat;\n  mask-position: center;\n  mask-size: contain;\n}\n.aether-clock-trigger::after {\n  -webkit-mask-image: url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='black' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Ccircle cx='12' cy='12' r='9'/%3E%3Cpath d='M12 7v5l3 2'/%3E%3C/svg%3E\");\n  mask-image: url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='black' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Ccircle cx='12' cy='12' r='9'/%3E%3Cpath d='M12 7v5l3 2'/%3E%3C/svg%3E\");\n}\n.aether-calendar-trigger::after {\n  -webkit-mask-image: url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='black' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Crect x='3' y='4' width='18' height='18' rx='3'/%3E%3Cpath d='M16 2v4M8 2v4M3 10h18'/%3E%3C/svg%3E\");\n  mask-image: url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='black' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Crect x='3' y='4' width='18' height='18' rx='3'/%3E%3Cpath d='M16 2v4M8 2v4M3 10h18'/%3E%3C/svg%3E\");\n}\n.aether-clock-panel { position:fixed; z-index:100; margin:0; inset:auto; max-height:calc(100dvh - 16px); overflow:auto; }\n.aether-clock-columns { display:grid; grid-auto-flow:column; grid-auto-columns:minmax(0,1fr); gap:6px; margin-bottom:12px; }\n.aether-clock-columns > div { min-width:0; text-align:center; }\n.aether-clock-columns span { display:block; color:var(--aether-muted); font-size:12px; padding-bottom:6px; }\n.aether-clock-list { position:relative; height:210px; max-height:40dvh; overflow:auto; overscroll-behavior:contain; scrollbar-width:thin; }\n.aether-clock-list button { display:block; width:100%; height:29px; border:0; border-radius:7px; background:transparent; color:var(--aether-text); cursor:pointer; font-variant-numeric:tabular-nums; }\n.aether-clock-list button:hover { background:var(--aether-btn-bg); }\n.aether-clock-list button[aria-pressed=\"true\"] { background:var(--aether-accent-soft); color:var(--aether-accent); font-weight:700; }\n.aether-clock-panel > button { width:100%; }\n.aether-clock-trigger:focus-visible,.aether-calendar-trigger:focus-visible { outline:2px solid var(--aether-accent); outline-offset:-2px; }\n.aether-datetime { display:flex; align-items:center; gap:0; border:1px solid var(--aether-hairline); border-radius:12px; background:var(--aether-input-bg); box-shadow:var(--aether-input-shadow); }\n.aether-datetime > div { flex:1; min-width:0; }\n.aether-datetime > .aether-clock { flex:0 1 42%; border-inline-start:1px solid var(--aether-line); }\n.aether-datetime .aether-input { border:0; box-shadow:none; background:transparent; }\n.aether-datetime .aether-input:focus-visible { outline:2px solid var(--aether-accent); outline-offset:-2px; }\n\n.aether-stack { display:flex; flex-direction:column; gap:var(--aether-field-gap,12px); }\n\n.aether-clock-panel.is-inline { position:relative; padding:0; box-shadow:none; background:transparent; }\n.aether-fused-panel { display:grid; gap:12px; }\n.aether-fused-panel .aether-calendar-panel { padding:0; background:transparent; box-shadow:none; }\n.aether-fused-panel .aether-calendar-result { display:none; }\n.aether-fused-preview { display:grid; grid-template-columns:repeat(2,minmax(0,1fr)); border-block:1px solid var(--aether-line); }\n.aether-fused-side { display:flex; flex-wrap:wrap; justify-content:center; gap:4px 10px; padding:8px; }\n.aether-fused-side + .aether-fused-side { border-inline-start:1px solid var(--aether-line); }\n.aether-fused-part { border:0; background:transparent; color:var(--aether-text); font-variant-numeric:tabular-nums; cursor:pointer; padding:5px; border-radius:8px; }\n.aether-fused-part[aria-pressed=\"true\"] { color:var(--aether-accent); background:var(--aether-accent-soft); }\n.aether-fused-error { color:var(--aether-log-error); font-size:12px; }\n.aether-fused-error:empty { display:none; }\n.aether-fused-panel > .aether-btn { justify-self:end; }\n.aether-datetime-range .aether-calendar-trigger { white-space:normal; overflow-wrap:anywhere; }\n\n/* Fused range keeps each calendar/clock in its own half. */\n.aether-fused-panel .aether-calendar-body { display:grid; grid-template-columns:repeat(2,minmax(0,1fr)); align-items:start; }\n.aether-fused-panel .aether-calendar-grid,.aether-fused-clock-side { min-width:0; width:100%; }\n.aether-fused-clock-side .aether-clock-list { height:210px; }\n.aether-fused-clock-side .aether-clock-columns { margin:0; }\n\n\n.aether-console.portrait .aether-page-head h1 { font-size:22px; }\n.aether-field.horizontal { display:grid;grid-template-columns:minmax(90px,8em) minmax(0,1fr);align-items:center; }\n.aether-console.portrait .aether-field.horizontal { grid-template-columns:1fr; }\n.aether-textarea { min-height:108px; resize:vertical; }\n:is(.aether-input,.aether-select,.aether-textarea):disabled { opacity:.5;cursor:not-allowed; }\n:is(.aether-input,.aether-select,.aether-textarea)[aria-invalid=\"true\"] { border-color:var(--aether-danger);box-shadow:0 0 0 3px var(--aether-danger-soft),var(--aether-input-shadow); }\n.aether-select { appearance:none; padding-right:32px; background-image:linear-gradient(45deg,transparent 50%,var(--aether-muted) 50%),linear-gradient(135deg,var(--aether-muted) 50%,transparent 50%);background-position:calc(100% - 16px) 50%,calc(100% - 11px) 50%;background-size:5px 5px;background-repeat:no-repeat; }\n.aether-btn.tiny { min-height:26px;padding:0 8px;font-size:11px; }\n.aether-btn.big { min-height:44px; }\n.aether-radio-card { display:flex;align-items:center;gap:8px;padding:12px;border-radius:14px;background:var(--aether-card-bg);box-shadow:var(--aether-card-shadow);cursor:pointer; }\n.aether-radio-card:has(input:checked) { outline:2px solid var(--aether-accent);background:var(--aether-accent-soft); }\n.aether-stepper,.aether-tag-editor,.aether-search-box { display:flex;align-items:center;gap:8px;flex-wrap:wrap; }\n.aether-tag-editor { align-items:flex-start;align-content:flex-start; }\n.aether-tag { display:inline-flex;align-items:center;gap:4px;padding:4px 8px;border-radius:999px;background:var(--aether-accent-soft);color:var(--aether-text); }\n.aether-image-grid { display:grid;grid-template-columns:repeat(auto-fit,minmax(100px,1fr));gap:10px; }\n.aether-image-grid img { width:100%;aspect-ratio:1;object-fit:cover;border-radius:14px; }\n.aether-empty { padding:24px;text-align:center;color:var(--aether-muted); }\n.aether-floating-actions { display:flex;align-items:center;flex-wrap:wrap;gap:8px;position:absolute;right:16px;bottom:16px;z-index:25;padding:10px;border-radius:22px;background:var(--aether-float-bg);box-shadow:var(--aether-float-shadow);max-width:calc(100% - 32px); }\n.aether-float-handle { cursor:grab;touch-action:none; }\n.aether-log-dock {\n  position:absolute;bottom:14px;z-index:4;box-sizing:border-box;pointer-events:auto;\n  padding:9px 13px;border:0;border-radius:20px;\n  background:var(--aether-log-dock-bg);\n  color:var(--aether-log-dock-text);\n  box-shadow:var(--aether-log-dock-shadow);\n}\n.aether-log-dock[hidden] { display:none; }\n.aether-log-dock-head { display:flex;justify-content:space-between;color:var(--aether-log-dock-head);font-size:10px;font-weight:600;margin-bottom:4px; }\n.aether-log-dock-lines { height:57px;margin:0;padding:0;overflow:auto;color:var(--aether-log-dock-text);font:11px/19px ui-monospace,SFMono-Regular,Menlo,\"PingFang SC\",monospace;white-space:pre-wrap;overflow-wrap:anywhere;scrollbar-width:thin; }\n.aether-console.minimized .aether-log-dock { display:none; }\n@media(prefers-reduced-motion:reduce){ .aether-toast,.aether-floating-actions {transition:none;} }\n\n.aether-stepper .aether-input,.aether-search-box .aether-input {flex:1;min-width:60px;width:auto;}\n\n/* Page-scoped overlays sit outside the scrolling stage. */\n.aether-auto-dock { position:absolute;left:22px;right:22px;bottom:16px;width:auto;max-height:calc(100% - 40px);overflow:hidden;z-index:24;box-sizing:border-box; }\n.aether-stage-wrap:has(.aether-to-top.visible) .aether-auto-dock { right:108px; }\n.aether-stage-wrap:has(.aether-floating-actions:not([hidden])) .aether-auto-dock { right:164px; }\n.aether-auto-dock[hidden],.aether-floating-actions[hidden] { display:none!important; }\n.aether-console:is(.minimized,.menu-open,.is-resizing,.layout-transition) .aether-auto-dock,\n.aether-console:is(.minimized,.menu-open,.is-resizing,.layout-transition) .aether-floating-actions { visibility:hidden;pointer-events:none; }\n\n.aether-queue-row-auto { padding-block:8px;white-space:normal;overflow-wrap:anywhere; }\n.aether-virtual-queue { overflow-anchor:none; }\n\n.aether-sortable-list { display:flex;flex-direction:column;gap:10px; }\n.aether-sortable-list > .aether-row { position:relative;cursor:grab; }\n.aether-sortable-list > .aether-row.aether-sort-dragging { cursor:grabbing; }\n.aether-sort-handle { cursor:grab;touch-action:none;flex:none; }\n.aether-sort-handle:active { cursor:grabbing; }\n.aether-sort-dragging { opacity:.42; }\n.aether-sortable-list > .aether-sort-before::before,\n.aether-sortable-list > .aether-sort-after::after {\n  content:\"\";\n  position:absolute;\n  left:6px;\n  right:6px;\n  height:3px;\n  border-radius:999px;\n  background:var(--aether-accent);\n  box-shadow:0 0 8px var(--aether-accent-glow);\n  pointer-events:none;\n  z-index:4;\n}\n.aether-sortable-list > .aether-sort-before::before { top:-7px; }\n.aether-sortable-list > .aether-sort-after::after { bottom:-7px; }\n.aether-image-grid > .aether-image-tile { position:relative;cursor:grab; }\n.aether-image-grid > .aether-sort-before::before,\n.aether-image-grid > .aether-sort-after::after {\n  content:\"\";\n  position:absolute;\n  top:4px;\n  bottom:4px;\n  width:3px;\n  border-radius:999px;\n  background:var(--aether-accent);\n  box-shadow:0 0 8px var(--aether-accent-glow);\n  pointer-events:none;\n  z-index:4;\n}\n.aether-image-grid > .aether-sort-before::before { left:-6px; }\n.aether-image-grid > .aether-sort-after::after { right:-6px; }\n.aether-image-tile { position:relative;min-width:0; }\n.aether-image-tile>.aether-btn:not(.aether-sort-handle) { width:100%; }\n.aether-image-tile>.aether-sort-handle { position:absolute;right:6px;top:6px;z-index:1; }\n\n/* ---------- Native Customizable <select> (Progressive Enhancement) ---------- */\n@supports (appearance: base-select) and selector(::picker(select)) {\n  .aether-select, .aether-select::picker(select) { appearance: base-select; }\n  .aether-select { background-image: none; padding-right: 13px; align-items: center; gap: 6px; cursor: pointer; }\n  .aether-select::picker-icon { color: var(--aether-muted); transition: rotate 180ms ease; }\n  .aether-select:open::picker-icon { rotate: 180deg; }\n  .aether-select::picker(select) {\n    background: var(--aether-card-elevated);\n    background-image: linear-gradient(var(--aether-surface-hover), var(--aether-surface-hover));\n    color: var(--aether-text);\n    border: 1px solid var(--aether-hairline);\n    border-radius: 14px;\n    padding: 5px;\n    margin-block: 5px;\n    box-shadow: var(--aether-subpanel-shadow, var(--aether-card-shadow)), var(--aether-btn-shadow);\n    max-height: 260px;\n    overflow: auto;\n  }\n  .aether-select option {\n    padding: 8px 10px;\n    border-radius: 9px;\n    min-height: 32px;\n    gap: 8px;\n    color: var(--aether-muted);\n    background: transparent;\n    font-weight: 600;\n    transition: background 180ms ease, color 180ms ease, box-shadow 180ms ease;\n  }\n  .aether-select option::checkmark {\n    order: 1;\n    margin-inline-start: auto;\n    color: var(--aether-success);\n  }\n  .aether-select option:not(:disabled):not(:checked):hover,\n  .aether-select option:not(:disabled):not(:checked):focus-visible {\n    background: var(--aether-card-elevated);\n    box-shadow: var(--aether-relief-edge, inset 0 1px 0 rgba(255, 255, 255, .82)), 0 3px 8px -5px rgba(15, 23, 42, .30);\n    color: var(--aether-text);\n  }\n  .aether-select option:checked {\n    background: var(--aether-card-elevated);\n    box-shadow: 0 5px 12px -8px rgba(15, 23, 42, .45), var(--aether-relief-edge, inset 0 1px 0 rgba(255, 255, 255, .82));\n    color: var(--aether-text);\n    font-weight: 700;\n  }\n  .aether-console[data-theme=\"dark\"] .aether-select option:checked,\n  .aether-console[data-theme=\"dark\"] .aether-select option:not(:disabled):not(:checked):is(:hover, :focus-visible) {\n    background: var(--aether-select-option-bg);\n    box-shadow: 0 7px 14px -10px rgba(0, 0, 0, .58), var(--aether-relief-edge, inset 0 1px 0 rgba(255, 255, 255, .14));\n  }\n  .aether-select option:focus-visible {\n    outline: 1px solid var(--aether-accent);\n    outline-offset: -1px;\n  }\n  .aether-select option:disabled { opacity: .4; }\n  @media (prefers-reduced-motion: no-preference) {\n    .aether-select::picker(select) {\n      clip-path: inset(0 0 100% 0 round 14px);\n      transition: clip-path 360ms cubic-bezier(.25,.65,.25,1),\n        display 360ms allow-discrete, overlay 360ms allow-discrete;\n    }\n    .aether-select:open::picker(select) { clip-path: inset(-24px round 14px); }\n    @starting-style {\n      .aether-select:open::picker(select) { clip-path: inset(0 0 100% 0 round 14px); }\n    }\n  }\n}\n\n/* ---------- 3D Sculpted Radio Button ---------- */\n.aether-console .aether-inset-pill {\n  display: inline-flex;\n  align-items: center;\n  padding: 5px 12px;\n  border-radius: 10px;\n  border: 0;\n  background: var(--aether-inset-bg);\n  color: var(--aether-muted);\n  font-weight: 600;\n  box-shadow:\n    inset 0 2px 5px rgba(15, 23, 42, .12),\n    inset 0 1px 2px rgba(15, 23, 42, .08),\n    0 1px 0 rgba(255, 255, 255, .85);\n}\n.aether-console[data-theme=\"dark\"] .aether-inset-pill {\n  background: var(--aether-inset-bg);\n  box-shadow:\n    inset 0 2px 6px rgba(0, 0, 0, .52),\n    inset 0 1px 2px rgba(0, 0, 0, .38),\n    0 1px 0 rgba(255, 255, 255, .07);\n}\n.aether-console dialog {\n  opacity: 0;\n  transform: translateY(8px) scale(.96);\n  transition: opacity 220ms cubic-bezier(.22, .8, .2, 1), transform 220ms cubic-bezier(.22, .8, .2, 1), display 220ms allow-discrete, overlay 220ms allow-discrete;\n}\n.aether-console dialog[open] {\n  opacity: 1;\n  transform: translateY(0) scale(1);\n}\n@starting-style {\n  .aether-console dialog[open] {\n    opacity: 0;\n    transform: translateY(8px) scale(.96);\n  }\n}\n.aether-console dialog::backdrop {\n  background: var(--aether-backdrop);\n  opacity: 0;\n  transition: opacity 220ms ease, display 220ms allow-discrete, overlay 220ms allow-discrete;\n}\n.aether-console dialog[open]::backdrop { opacity: 1; }\n@starting-style {\n  .aether-console dialog[open]::backdrop { opacity: 0; }\n}\n.aether-console .aether-select-trigger {\n  display: inline-flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 8px;\n  width: 100%;\n  min-height: 36px;\n  padding: 6px 12px;\n  border: 0;\n  border-radius: 12px;\n  background: var(--aether-btn-bg);\n  box-shadow: var(--aether-btn-shadow);\n  color: var(--aether-text);\n  font: inherit;\n  font-weight: 600;\n  cursor: pointer;\n  transition: background 160ms ease, box-shadow 180ms ease;\n}\n.aether-console .aether-select-trigger:hover:not(:disabled) {\n  background: var(--aether-card-elevated);\n  box-shadow: var(--aether-card-shadow-hover);\n}\n.aether-console .aether-select-label { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }\n.aether-console .aether-select-caret {\n  width: 0; height: 0; flex: 0 0 auto;\n  border-left: 4px solid transparent; border-right: 4px solid transparent;\n  border-top: 5px solid var(--aether-muted);\n  transition: transform 180ms ease;\n}\n.aether-console .aether-select-trigger[aria-expanded=\"true\"] .aether-select-caret { transform: rotate(180deg); }\n.aether-console .aether-select-popover {\n  position: fixed; margin: 0; padding: 5px;\n  border: 1px solid var(--aether-hairline); border-radius: 14px;\n  background: var(--aether-card-elevated);\n  background-image: linear-gradient(var(--aether-surface-hover), var(--aether-surface-hover));\n  color: var(--aether-text);\n  box-shadow: var(--aether-subpanel-shadow, var(--aether-card-shadow)), var(--aether-btn-shadow);\n  max-height: 260px; overflow: auto; display: grid; gap: 2px; z-index: 60;\n  clip-path: inset(-24px round 14px);\n  transition: clip-path 360ms cubic-bezier(.25,.65,.25,1), display 360ms allow-discrete, overlay 360ms allow-discrete;\n}\n.aether-console .aether-select-popover[hidden] { display: none; clip-path: inset(0 0 100% 0 round 14px); }\n@starting-style { .aether-console .aether-select-popover:not([hidden]) { clip-path: inset(0 0 100% 0 round 14px); } }\n.aether-console .aether-select-option {\n  display: flex; align-items: center; justify-content: space-between; gap: 10px;\n  width: 100%; min-height: 32px; padding: 6px 10px; border: 0; border-radius: 9px;\n  background: transparent; color: var(--aether-muted); font: inherit; font-weight: 600;\n  text-align: left; cursor: pointer;\n  transition: background 160ms ease, color 160ms ease, box-shadow 160ms ease;\n}\n.aether-console .aether-select-option:not(:disabled):hover,\n.aether-console .aether-select-option:not(:disabled):focus-visible {\n  background: var(--aether-card-elevated);\n  box-shadow: var(--aether-relief-edge, inset 0 1px 0 rgba(255, 255, 255, .82)), 0 3px 8px -5px rgba(15, 23, 42, .30);\n  color: var(--aether-text); outline: none;\n}\n.aether-console .aether-select-option[aria-selected=\"true\"] {\n  background: var(--aether-card-elevated);\n  box-shadow: 0 5px 12px -8px rgba(15, 23, 42, .45), var(--aether-relief-edge, inset 0 1px 0 rgba(255, 255, 255, .82));\n  color: var(--aether-text); font-weight: 700;\n}\n.aether-console[data-theme=\"dark\"] .aether-select-option[aria-selected=\"true\"],\n.aether-console[data-theme=\"dark\"] .aether-select-option:not(:disabled):is(:hover, :focus-visible) {\n  background: var(--aether-select-option-bg);\n  box-shadow: 0 7px 14px -10px rgba(0, 0, 0, .58), var(--aether-relief-edge, inset 0 1px 0 rgba(255, 255, 255, .14));\n}\n.aether-console .aether-select-option:disabled { opacity: .4; cursor: not-allowed; }\n.aether-console .aether-select-check { color: var(--aether-success); font-weight: 700; font-size: 13px; }\n.aether-console input[type=\"radio\"] {\n  appearance: none;\n  -webkit-appearance: none;\n  width: 17px;\n  height: 17px;\n  flex: 0 0 17px;\n  margin: 0;\n  border-radius: 50%;\n  border: 0;\n  background: var(--aether-btn-bg);\n  box-shadow:\n    inset 0 2px 4px rgba(15, 23, 42, .14),\n    0 1px 4px -1px var(--aether-shadow-tint),\n    0 0 0 1px var(--aether-line);\n  display: inline-grid;\n  place-content: center;\n  cursor: pointer;\n  vertical-align: middle;\n  transition: background 150ms ease, box-shadow 150ms ease;\n}\n.aether-console[data-theme=\"dark\"] input[type=\"radio\"] {\n  box-shadow:\n    inset 0 2px 5px rgba(0, 0, 0, .58),\n    0 0 0 1px rgba(255, 255, 255, .12);\n}\n.aether-console input[type=\"radio\"]::after {\n  content: \"\";\n  width: 7px;\n  height: 7px;\n  border-radius: 50%;\n  background: var(--aether-primary-ink, #ffffff);\n  transform: scale(0);\n  transition: transform 140ms cubic-bezier(.34, 1.56, .64, 1);\n}\n.aether-console input[type=\"radio\"]:checked {\n  background: var(--aether-primary-grad);\n  box-shadow:\n    0 3px 8px -2px var(--aether-accent-glow),\n    inset 0 1px 1px rgba(255, 255, 255, .42);\n}\n.aether-console input[type=\"radio\"]:checked::after { transform: scale(1); }\n\n/* ---------- Recessed Stat Well, Subpanel, Dropzone & Smooth Accordion ---------- */\n.aether-stat.recessed {\n  background: var(--aether-recessed-bg);\n  box-shadow: var(--aether-recessed-shadow);\n}\n.aether-subpanel {\n  border: 0;\n  border-radius: 18px;\n  padding: 14px 16px;\n  background: var(--aether-card-bg);\n  box-shadow: var(--aether-subpanel-shadow);\n}\n.aether-recessed-panel {\n  display: flex;\n  flex-direction: column;\n  gap: 10px;\n  padding: 12px;\n  border-radius: 18px;\n  background: var(--aether-recessed-bg);\n  box-shadow: var(--aether-recessed-shadow);\n  contain: layout style;\n}\n.aether-recessed-panel > .aether-details {\n  overflow: visible;\n  contain: layout style;\n}\n.aether-recessed-panel > .aether-details > .aether-details-body {\n  padding: 2px 16px 14px;\n}\n.aether-dropzone {\n  border: 1.5px dashed color-mix(in srgb, var(--aether-accent) 36%, transparent);\n  border-radius: 20px;\n  padding: 18px 20px;\n  background: var(--aether-card-bg);\n  box-shadow: var(--aether-card-shadow);\n  cursor: pointer;\n  transition: border-color 160ms ease, background 160ms ease, box-shadow 180ms ease;\n}\n.aether-dropzone:hover, .aether-dropzone.dragging {\n  border-color: var(--aether-accent);\n  background: var(--aether-surface-hover);\n  box-shadow: 0 0 0 4px var(--aether-accent-soft), var(--aether-card-shadow-hover);\n}\n.aether-virtual-queue, .aether-log { contain: layout style paint; }\n@media (prefers-reduced-motion: no-preference) {\n  @supports (interpolate-size: allow-keywords) and selector(details::details-content) {\n    .aether-details::details-content {\n      display: flow-root;\n      interpolate-size: allow-keywords;\n      block-size: 0;\n      overflow: clip;\n      contain: layout style;\n      transition: block-size 260ms cubic-bezier(.22, 1, .36, 1),\n        content-visibility 260ms allow-discrete;\n    }\n    .aether-details[open]::details-content {\n      block-size: auto;\n    }\n  }\n}\n\n/* ---------- In-Console Confirmation Dialog with Flowing Aether Aura ---------- */\n@keyframes aether-confirm-dot-pulse {\n  0%, 100% { opacity: .65; transform: scale(1); }\n  50% { opacity: 1; transform: scale(1.22); }\n}\n.aether-confirm-backdrop {\n  position: absolute;\n  inset: 0;\n  z-index: 60;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  padding: 20px;\n  border-radius: inherit;\n  background: rgba(15, 23, 42, .22);\n  -webkit-backdrop-filter: blur(8px) saturate(125%);\n  backdrop-filter: blur(8px) saturate(125%);\n  opacity: 0;\n  transition: opacity 200ms ease;\n}\n.aether-console[data-theme=\"dark\"] .aether-confirm-backdrop { background: var(--aether-backdrop); }\n.aether-confirm-backdrop.in { opacity: 1; }\n.aether-confirm-dialog {\n  position: relative;\n  width: min(380px, 100%);\n  border-radius: 24px;\n  overflow: visible;\n  transform: translateY(8px) scale(.96);\n  opacity: 0;\n  transition: transform 240ms cubic-bezier(.22, .8, .2, 1), opacity 200ms ease;\n}\n.aether-confirm-backdrop.in .aether-confirm-dialog { transform: translateY(0) scale(1); opacity: 1; }\n.aether-confirm-aura {\n  position: absolute;\n  inset: 0;\n  border-radius: inherit;\n  pointer-events: none;\n  z-index: 0;\n}\n.aether-confirm-aura-halo {\n  position: absolute;\n  inset: -8px;\n  border-radius: inherit;\n  overflow: hidden;\n  filter: blur(22px);\n  opacity: .52;\n}\n.aether-console[data-theme=\"dark\"] .aether-confirm-aura-halo { opacity: .66; filter: blur(24px); }\n.aether-confirm-aura-glow {\n  position: absolute;\n  left: 8%;\n  right: 8%;\n  bottom: -22px;\n  height: 36px;\n  background: var(--aether-aura-glow);\n  border-radius: 999px;\n  overflow: hidden;\n  filter: blur(18px);\n  opacity: .48;\n}\n.aether-console[data-theme=\"dark\"] .aether-confirm-aura-glow { opacity: .64; filter: blur(20px); }\n.aether-confirm-aura-spinner {\n  position: absolute;\n  left: 50%;\n  top: 50%;\n  width: 680px;\n  height: 680px;\n  will-change: transform;\n  background: var(--aether-aura-spectrum);\n  animation: aether-aura-rotate 6.4s linear infinite;\n}\n.aether-confirm-surface {\n  position: relative;\n  z-index: 1;\n  border: 0;\n  border-radius: 24px;\n  padding: 20px 22px 18px;\n  background: var(--aether-card-elevated);\n  color: var(--aether-text);\n  box-shadow: var(--aether-card-shadow);\n}\n.aether-console[data-theme=\"dark\"] .aether-confirm-surface { background: var(--aether-card-bg); }\n.aether-confirm-head { display: flex; flex-direction: column; gap: 6px; }\n.aether-confirm-eyebrow {\n  display: inline-flex;\n  align-items: center;\n  gap: 6px;\n  font-size: 11px;\n  font-weight: 600;\n  letter-spacing: .04em;\n  color: var(--aether-accent);\n}\n.aether-confirm-dot {\n  width: 6px;\n  height: 6px;\n  border-radius: 50%;\n  background: var(--aether-accent);\n  box-shadow: 0 0 0 3px var(--aether-accent-soft);\n  animation: aether-confirm-dot-pulse 2s ease-in-out infinite;\n}\n.aether-confirm-title { margin: 0; font-size: 16px; font-weight: 650; letter-spacing: -.015em; color: var(--aether-text); }\n.aether-confirm-msg { margin: 10px 0 0; font-size: 13px; line-height: 1.65; color: var(--aether-muted); }\n.aether-confirm-actions { display: flex; justify-content: flex-end; gap: 10px; margin-top: 18px; }\n.aether-confirm-actions .aether-btn { min-width: 84px; justify-content: center; }\n@media (prefers-reduced-motion: reduce) {\n  .aether-confirm-aura-spinner, .aether-confirm-dot { animation: none !important; }\n  .aether-confirm-backdrop, .aether-confirm-dialog { transition: none !important; }\n}\n\n/* Aether UI · independent hover preview and compact text fields. */\n.aether-segment-preview { position:absolute;z-index:0;left:0;top:0;border-radius:10px;background:var(--aether-card-elevated);box-shadow:var(--aether-relief-edge);pointer-events:none;opacity:0; }\n.aether-segment-preview.visible { opacity:.72; }\n.aether-segment-slider { box-shadow:var(--aether-btn-shadow),var(--aether-relief-edge); }\n@media (prefers-reduced-motion:no-preference) {\n  .aether-segment-preview { transition:transform 260ms cubic-bezier(.22,.75,.24,1),width 260ms cubic-bezier(.22,.75,.24,1),height 260ms cubic-bezier(.22,.75,.24,1),opacity 220ms ease; }\n}\n.aether-counted-input,.aether-keyword-row { display:flex;align-items:center;gap:8px;min-width:0; }\n.aether-counted-input > .aether-input,.aether-keyword-row > .aether-input { flex:1;min-width:0;width:auto; }\n.aether-input-count { flex:none;color:var(--aether-muted);font-size:10px;font-variant-numeric:tabular-nums;white-space:nowrap; }\n.aether-keyword-fields { display:flex;flex-direction:column;gap:8px;contain:layout style; }\n.aether-keyword-fields > .aether-btn { align-self:flex-start; }\n/* Opt-in layout isolation for shadow-bearing conditional forms. */\n.aether-layout-isolated { contain:layout style; }\n\n/* ---------- Window Control Buttons ---------- */\n.aether-win-btn {\n  flex: 0 0 auto;\n  width: 31px;\n  height: 31px;\n  min-width: 31px;\n  min-height: 31px;\n  aspect-ratio: 1;\n  padding: 1px 6px;\n  border: 0;\n  border-radius: 50%;\n  background: var(--aether-glass-btn);\n  color: var(--aether-text);\n  box-shadow: var(--aether-glass-shadow);\n  display: grid;\n  place-items: center;\n  cursor: pointer;\n  transition: background 160ms ease, transform 160ms ease, box-shadow 160ms ease;\n}\n\n.aether-win-btn:hover {\n  background: var(--aether-glass-btn-hover);\n  color: var(--aether-text);\n}\n\n.aether-win-btn.close:hover {\n  background: var(--aether-danger-soft);\n  color: var(--aether-danger);\n}\n\n\n/* ---------- Aura dialog (secondary modals) ---------- */\ndialog.aether-aura-dialog,\n.aether-console dialog.aether-aura-dialog[open],\n.console dialog.aether-aura-dialog[open] {\n  position: fixed;\n  pointer-events: auto;\n  inset: auto;\n  left: 50%;\n  top: 50%;\n  margin: 0;\n  translate: -50% -50%;\n  max-width: min(calc(100vw - 24px), var(--aether-aura-max-width, calc(100vw - 24px)));\n  max-height: min(calc(100dvh - 24px), var(--aether-aura-max-height, calc(100dvh - 24px)));\n  box-sizing: border-box;\n  overflow: visible !important;\n  border: 0;\n  border-radius: 24px;\n  background: transparent !important;\n  box-shadow: none !important;\n  isolation: isolate;\n}\ndialog.aether-aura-dialog {\n  opacity: 0;\n  transform: translateY(8px) scale(.96);\n  transition:\n    transform 240ms cubic-bezier(.22, .8, .2, 1),\n    opacity 200ms ease,\n    display 240ms allow-discrete,\n    overlay 240ms allow-discrete;\n}\ndialog.aether-aura-dialog[open],\n.aether-console dialog.aether-aura-dialog[open],\n.console dialog.aether-aura-dialog[open] {\n  display: flex;\n  flex-direction: column;\n  opacity: 1;\n  transform: translateY(0) scale(1);\n}\n.aether-dialog-head {\n  flex: none;\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 8px;\n  margin: 0;\n  padding: 14px 16px;\n  border-bottom: 1px solid var(--aether-hairline);\n}\n.aether-dialog-head h2, .aether-dialog-head h3 { margin: 0; font-size: 14px; font-weight: 700; }\n.aether-dialog-body {\n  flex: 1 1 auto;\n  min-height: 0;\n  overflow: auto;\n  padding: 14px 16px;\n}\n.aether-dialog-footer {\n  flex: none;\n  display: flex;\n  flex-wrap: wrap;\n  align-items: center;\n  justify-content: space-between;\n  gap: 8px;\n  padding: 11px 16px;\n  border-top: 1px solid var(--aether-hairline);\n  border-radius: 0 0 24px 24px;\n  background: var(--aether-surface-soft);\n}\n.aether-dialog-actions { display: flex; gap: 6px; margin-inline-start: auto; }\n@starting-style {\n  dialog.aether-aura-dialog[open],\n  .aether-console dialog.aether-aura-dialog[open],\n  .console dialog.aether-aura-dialog[open] {\n    opacity: 0;\n    transform: translateY(8px) scale(.96);\n  }\n}\ndialog.aether-aura-dialog::backdrop {\n  background: var(--aether-dialog-backdrop);\n  -webkit-backdrop-filter: blur(8px) saturate(125%);\n  backdrop-filter: blur(8px) saturate(125%);\n  clip-path: var(--aether-aura-mask, none);\n  opacity: 0;\n  transition:\n    opacity 200ms ease,\n    display 200ms allow-discrete,\n    overlay 200ms allow-discrete;\n}\ndialog.aether-aura-dialog[open]::backdrop {\n  opacity: 1;\n}\n@starting-style {\n  dialog.aether-aura-dialog[open]::backdrop {\n    opacity: 0;\n  }\n}\n.aether-aura-dialog-aura {\n  position: absolute;\n  inset: 0;\n  border-radius: inherit;\n  pointer-events: none;\n  z-index: -2;\n}\n.aether-aura-dialog-halo {\n  position: absolute;\n  inset: -8px;\n  border-radius: inherit;\n  overflow: hidden;\n  filter: blur(22px);\n  opacity: .52;\n}\n.aether-console[data-theme=\"dark\"] .aether-aura-dialog-halo,\n.console[data-theme=\"dark\"] .aether-aura-dialog-halo {\n  opacity: .66;\n  filter: blur(24px);\n}\n.aether-aura-dialog-glow {\n  position: absolute;\n  left: 8%;\n  right: 8%;\n  bottom: -22px;\n  height: 36px;\n  background: var(--aether-aura-glow);\n  border-radius: 999px;\n  overflow: hidden;\n  filter: blur(18px);\n  opacity: .48;\n}\n.aether-console[data-theme=\"dark\"] .aether-aura-dialog-glow,\n.console[data-theme=\"dark\"] .aether-aura-dialog-glow {\n  opacity: .64;\n  filter: blur(20px);\n}\n.aether-aura-dialog-spinner {\n  position: absolute;\n  left: 50%;\n  top: 50%;\n  width: 680px;\n  height: 680px;\n  will-change: transform;\n  background: var(--aether-aura-spectrum);\n  animation: aether-aura-rotate 6.4s linear infinite;\n}\n.aether-aura-dialog-surface {\n  position: absolute;\n  inset: 0;\n  border-radius: inherit;\n  background: var(--aether-card-elevated);\n  box-shadow: var(--aether-card-shadow);\n  pointer-events: none;\n  z-index: -1;\n}\n.aether-console[data-theme=\"dark\"] .aether-aura-dialog-surface { background: var(--aether-card-bg); }\n.aether-paused .aether-aura-dialog-spinner { animation-play-state: paused !important; }\n@media (prefers-reduced-motion: reduce) {\n  .aether-aura-dialog-spinner { animation: none !important; }\n  dialog.aether-aura-dialog,\n  dialog.aether-aura-dialog::backdrop { transition: none !important; }\n}\n\n/* ---------- Fold 3D Shadow Anti-Clipping ---------- */\n.aether-console [data-aether-fold=\"1\"],\n.aether-console details::details-content {\n  overflow: clip;\n  overflow-clip-margin: 18px;\n}\n\n/* ---------- Shared 12-Column Grid, Module Header, Overview & Dialog Primitives ---------- */\n.aether-grid-12 {\n  display: grid;\n  grid-template-columns: repeat(12, minmax(0, 1fr));\n  gap: var(--aether-section-gap, 14px);\n}\n.aether-span-12 { grid-column: span 12; }\n.aether-span-6 { grid-column: span 6; }\n.aether-span-4 { grid-column: span 4; }\n.aether-span-3 { grid-column: span 3; }\n.aether-console[data-layout=\"medium\"] .aether-span-4,\n.aether-console[data-layout=\"medium\"] .aether-span-3 { grid-column: span 6; }\n.aether-console.portrait :is(.aether-span-6, .aether-span-4, .aether-span-3) { grid-column: span 12; }\n\n.aether-module-head {\n  display: flex;\n  align-items: flex-end;\n  justify-content: space-between;\n  gap: 12px;\n  flex-wrap: wrap;\n}\n.aether-page-title-row {\n  display: flex;\n  align-items: center;\n  gap: 10px;\n  flex-wrap: wrap;\n}\n.aether-ver-pill {\n  display: inline-flex;\n  align-items: center;\n  padding: 2px 9px;\n  border-radius: 999px;\n  font-size: 11px;\n  font-weight: 600;\n  color: var(--aether-accent);\n  background: var(--aether-accent-soft);\n}\n\n.aether-overview-hero {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 18px;\n  flex-wrap: wrap;\n}\n.aether-overview-stats {\n  display: grid;\n  grid-template-columns: repeat(4, minmax(0, 1fr));\n  gap: 12px;\n}\n.aether-console[data-layout=\"medium\"] .aether-overview-stats { grid-template-columns: repeat(2, minmax(0, 1fr)); }\n.aether-console.portrait .aether-overview-stats { grid-template-columns: minmax(0, 1fr); }\n.aether-overview-stat {\n  display: flex;\n  flex-direction: column;\n  gap: 4px;\n  padding: 12px 14px;\n  border-radius: 16px;\n  background: var(--aether-recessed-bg);\n  box-shadow: var(--aether-recessed-shadow);\n}\n.aether-overview-bottom {\n  display: grid;\n  grid-template-columns: repeat(2, minmax(0, 1fr));\n  gap: var(--aether-section-gap, 14px);\n}\n.aether-console.portrait .aether-overview-bottom { grid-template-columns: minmax(0, 1fr); }\n\n.aether-banner {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  padding: 10px 14px;\n  border-radius: 14px;\n  font-size: 12.5px;\n  line-height: 1.5;\n  background: var(--aether-accent-soft);\n  color: var(--aether-accent);\n}\n.aether-banner[data-tone=\"done\"] { background: var(--aether-success-soft); color: var(--aether-success-ink, var(--aether-success)); }\n.aether-banner[data-tone=\"warn\"] { background: var(--aether-warn-soft); color: var(--aether-warn-ink, var(--aether-warn)); }\n.aether-banner[data-tone=\"danger\"] { background: var(--aether-danger-soft); color: var(--aether-danger); }\n\n.aether-kv-list { display: grid; gap: 8px; }\n.aether-kv-row {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 12px;\n  font-size: 12px;\n}\n.aether-kv-row span { color: var(--aether-muted); }\n.aether-kv-row code {\n  font-family: var(--aether-font-mono);\n  font-size: 11.5px;\n  color: var(--aether-text);\n}\n\n.aether-dialog-inner {\n  position: relative;\n  z-index: 2;\n  padding: 20px 22px;\n  color: var(--aether-text);\n}\n.aether-dialog-form { display: grid; gap: 10px; }\n.aether-dialog-hint {\n  margin: 0;\n  font-size: 11.5px;\n  line-height: 1.55;\n  color: var(--aether-muted-2);\n}\n.aether-dialog-actions {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 10px;\n  margin-top: 6px;\n}\n\n\n/* ==========================================================================\n   Aether UI · Aether Aura (AI Thinking Effect + Dynamic Island + Ball)\n   GPU-composited rotating conic-gradient halo, thinking pulse, Dynamic Island\n   minimized pill, and glossy 3D neumorphic floating ball.\n   ========================================================================== */\n\n\n@keyframes aether-breathe {\n  0%, 100% { transform: scale(1); }\n  45% { transform: scale(1.028); }\n}\n\n@keyframes aether-indeterminate {\n  to { transform: rotate(360deg); }\n}\n\n/* ---------- AI Thinking Aura (Reusable on Cards, Badges, or Inputs) ---------- */\n.aether-thinking {\n  position: relative;\n  isolation: isolate;\n}\n\n.aether-thinking::before {\n  content: \"\";\n  position: absolute;\n  inset: -2px;\n  border-radius: inherit;\n  padding: 2px;\n  background: var(--aether-aura-spectrum);\n  -webkit-mask: linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0);\n  -webkit-mask-composite: xor;\n  mask-composite: exclude;\n  opacity: 0;\n  pointer-events: none;\n  transition: opacity 280ms ease;\n}\n\n.aether-thinking.is-thinking::before {\n  opacity: .92;\n}\n\n/* ---------- Dynamic Island Minimized Shell ---------- */\n.aether-console.minimized {\n  grid-template-columns: 1fr;\n  grid-template-rows: 54px;\n  width: min(468px, calc(100vw - 16px)) !important;\n  height: 54px !important;\n  border-radius: 27px !important;\n  background: var(--aether-island-bg);\n  box-shadow:var(--aether-island-shadow);\n  cursor: pointer;\n}\n\n.aether-console.minimized .aether-rail,\n.aether-console.minimized .aether-stage-wrap,\n.aether-console.minimized .aether-resize-left,\n.aether-console.minimized .aether-resize-right,\n.aether-console.minimized .aether-resize-top,\n.aether-console.minimized .aether-resize-bottom,\n.aether-console.minimized .aether-resize-se,\n.aether-console.minimized .aether-resize-nw,\n.aether-console.minimized .aether-resize-ne,\n.aether-console.minimized .aether-resize-sw,\n.aether-console.minimized .aether-menu-toggle,\n.aether-console.minimized .aether-subtitle,\n.aether-console.minimized #minBtn,\n.aether-console.minimized #layoutBtn {\n  display: none !important;\n}\n\n.aether-console.minimized .aether-topbar {\n  height:100%;\n  grid-column: 1;\n  padding: 0 10px 0 12px;\n  gap: 8px;\n  cursor: pointer !important;\n}\n\n.aether-console.minimized .aether-top-left {\n  flex: 1 1 auto;\n  min-width: 0;\n  gap: 8px;\n  overflow: hidden;\n  cursor: pointer !important;\n}\n\n.aether-console.minimized .aether-pill,\n.aether-console.minimized .aether-island-progress {\n  flex: 0 0 auto;\n  cursor: pointer !important;\n}\n\n.aether-console.minimized .aether-crumb {\n  font-size: 13px;\n  font-weight: 650;\n  letter-spacing: -.01em;\n  min-width: 0;\n  overflow: hidden;\n  text-overflow: ellipsis;\n  white-space: nowrap;\n  cursor: pointer !important;\n}\n\n.aether-console.minimized .aether-top-right,\n.aether-console.minimized .aether-top-controls {\n  flex: 0 0 auto;\n  gap: 6px;\n}\n\n.aether-console.minimized .aether-win-btn {\n  width: 28px;\n  height: 28px;\n  min-width: 28px;\n  min-height: 28px;\n  flex: 0 0 28px;\n  aspect-ratio: 1;\n  border-radius: 50%;\n}\n\n.aether-console.island-morphing {\n  transition: none !important;\n  pointer-events: none !important;\n}\n\n.aether-island-morph-shell {\n  position: fixed;\n  z-index: 2147483645;\n  pointer-events: none;\n  overflow: hidden;\n  transform-origin: center center;\n  backface-visibility: hidden;\n  -webkit-backface-visibility: hidden;\n  background: var(--aether-island-bg);\n  box-shadow: var(--aether-window-shadow);\n  will-change: left, top, width, height, border-radius, opacity;\n}\n\n.aether-island-morph-shell.is-expanding {\n  background: var(--aether-shell-bg);\n}\n\n.aether-island-morph-shell[data-theme=\"dark\"] {\n  box-shadow: var(--aether-window-shadow);\n}\n\n/* ---------- Dynamic Island Flowing AI Aura ---------- */\n.aether-island-aura {\n  position: fixed;\n  pointer-events: none;\n  z-index: 2147483644;\n  border-radius: 999px;\n  opacity: 0;\n  transition: opacity 300ms ease;\n}\n\n.aether-island-aura.is-active {\n  opacity: 1;\n}\n\n@keyframes aether-aura-rotor {\n  from { transform: rotate(0deg); }\n  to { transform: rotate(360deg); }\n}\n\n.aether-island-aura-halo {\n  position: absolute;\n  inset: -14px;\n  border-radius: inherit;\n  overflow: hidden;\n  filter: blur(22px);\n  opacity: .52;\n}\n\n.aether-island-aura-rotor {\n  position: absolute;\n  top: 50%;\n  left: 50%;\n  width: 0;\n  height: 0;\n  will-change: transform;\n  animation: aether-aura-rotor 6.4s linear infinite;\n}\n\n.aether-island-aura-spinner {\n  position: absolute;\n  top: 0;\n  left: 0;\n  width: var(--aether-aura-size, 1560px);\n  height: var(--aether-aura-size, 1560px);\n  transform: translate(-50%, -50%);\n  background: var(--aether-aura-spectrum);\n}\n\n.aether-island-aura-glow {\n  position: absolute;\n  left: 8%;\n  right: 8%;\n  bottom: -12px;\n  height: 24px;\n  border-radius: 999px;\n  background: var(--aether-aura-glow);\n  filter: blur(18px);\n  opacity: .48;\n}\n\n/* ---------- Dynamic Island Status Slot & Progress Ring ---------- */\n.aether-status-slot {\n  position: relative;\n  display: inline-flex;\n  align-items: center;\n  flex: 0 0 auto;\n  height: 30px;\n  overflow: visible;\n}\n.aether-status-slot.is-morphing > .aether-pill,\n.aether-status-slot.is-morphing > .aether-island-progress {\n  position: absolute;\n  left: 0;\n  top: 50%;\n  margin: 0;\n  pointer-events: none;\n}\n\n.aether-island-progress {\n  position: relative;\n  width: 28px;\n  height: 28px;\n  flex: 0 0 28px;\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  border-radius: 50%;\n  background: color-mix(in srgb, white 64%, transparent);\n  box-shadow: inset 0 1px 0 color-mix(in srgb, white 90%, transparent), 0 2px 8px -3px var(--aether-accent-glow);\n}\n.aether-console[data-theme=\"dark\"] .aether-island-progress {\n  background: color-mix(in srgb, white 7%, transparent);\n  box-shadow: inset 0 1px 0 color-mix(in srgb, white 14%, transparent), 0 2px 10px -3px color-mix(in srgb, black 50%, transparent);\n}\n\n.aether-island-ring {\n  width: 28px;\n  height: 28px;\n  transform: rotate(-90deg);\n}\n\n.aether-island-progress.indeterminate .aether-island-ring {\n  animation: aether-indeterminate 1.25s linear infinite;\n}\n\n.aether-island-track {\n  fill: none;\n  stroke: color-mix(in srgb, var(--aether-muted) 24%, transparent);\n  stroke-width: 2.8;\n}\n.aether-console[data-theme=\"dark\"] .aether-island-track {\n  stroke: color-mix(in srgb, var(--aether-text) 16%, transparent);\n}\n\n.aether-island-fill {\n  fill: none;\n  stroke-width: 2.8;\n  stroke-linecap: round;\n  stroke-dasharray: 69.115;\n  stroke-dashoffset: 69.115;\n  transition: stroke-dashoffset .28s cubic-bezier(.22, .8, .2, 1);\n}\n@keyframes aether-ring-hue {\n  from { filter: hue-rotate(0deg); }\n  to { filter: hue-rotate(360deg); }\n}\n.aether-console[data-task-state=\"running\"] .aether-island-fill {\n  animation: aether-ring-hue 3.6s linear infinite;\n}\n\n.aether-island-pct {\n  position: absolute;\n  inset: 0;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  font-size: 8px;\n  font-weight: 700;\n  font-variant-numeric: tabular-nums;\n  color: var(--aether-text);\n  transition: opacity 180ms ease, transform 220ms cubic-bezier(.22, 1, .36, 1);\n}\n\n.aether-island-check {\n  position: absolute;\n  inset: 0;\n  width: 28px;\n  height: 28px;\n  pointer-events: none;\n  opacity: 0;\n}\n.aether-island-check-path {\n  fill: none;\n  stroke: var(--aether-success);\n  stroke-width: 2.5;\n  stroke-linecap: round;\n  stroke-linejoin: round;\n  stroke-dasharray: 1;\n  stroke-dashoffset: 1;\n}\n@keyframes aether-faceid-ring {\n  0% { transform: scale(1); }\n  38% { transform: scale(1.14); }\n  72% { transform: scale(.96); }\n  100% { transform: scale(1); }\n}\n@keyframes aether-faceid-check {\n  0% { stroke-dashoffset: 1; opacity: 0; }\n  18% { opacity: 1; }\n  100% { stroke-dashoffset: 0; opacity: 1; }\n}\n.aether-island-progress.is-complete {\n  box-shadow: 0 0 0 3px var(--aether-success-soft), 0 4px 14px -4px var(--aether-success-soft);\n  animation: aether-faceid-ring 460ms cubic-bezier(.22, 1, .36, 1) both;\n}\n.aether-island-progress.is-complete .aether-island-fill {\n  stroke: var(--aether-success);\n  stroke-dashoffset: 0 !important;\n  animation: none !important;\n  transition: stroke 220ms ease, stroke-dashoffset 260ms cubic-bezier(.22, 1, .36, 1);\n}\n.aether-island-progress.is-complete .aether-island-pct {\n  opacity: 0;\n  transform: scale(.5);\n}\n.aether-island-progress.is-complete .aether-island-check {\n  opacity: 1;\n}\n.aether-island-progress.is-complete .aether-island-check-path {\n  animation: aether-faceid-check 380ms cubic-bezier(.22, 1, .36, 1) 100ms both;\n}\n@media (prefers-reduced-motion: reduce) {\n  .aether-island-progress.is-complete,\n  .aether-island-progress.is-complete .aether-island-check-path { animation: none !important; }\n  .aether-island-progress.is-complete .aether-island-check-path { stroke-dashoffset: 0; opacity: 1; }\n}\n\n/* ---------- 3D Neumorphic Floating Ball ---------- */\n.aether-ball {\n  position: fixed;\n  right: 26px;\n  bottom: 26px;\n  width: 64px;\n  height: 64px;\n  padding: 0;\n  border: 0;\n  border-radius: 50%;\n  background: var(--aether-orb-bg,var(--aether-primary-grad));\n  color: var(--aether-orb-ink, var(--aether-primary-ink, #ffffff));\n  pointer-events: auto;\n  cursor: pointer;\n  display: inline-flex;\n  flex-direction: column;\n  align-items: center;\n  justify-content: center;\n  gap: 1px;\n  box-shadow: var(--aether-orb-shadow);\n  border:1px solid var(--aether-orb-rim);\n  transition: transform 200ms cubic-bezier(.22, 1, .36, 1), box-shadow 200ms ease;\n  isolation: isolate;\n}\n\n.aether-ball:hover {\n  transform: scale(1.06);\n}\n\n.aether-ball.dragging {\n  cursor: grabbing;\n  transform: scale(1.04);\n  transition: none;\n}\n\n.aether-ball-aura {\n  position: absolute;\n  inset: -6px;\n  border-radius: 50%;\n  overflow: hidden;\n  z-index: -1;\n  filter: blur(8px);\n  opacity: 0;\n  transition: opacity 280ms ease;\n}\n\n.aether-ball.is-thinking .aether-ball-aura {\n  opacity: .9;\n}\n\n.aether-ball-aura-spinner {\n  position: absolute;\n  top: 50%;\n  left: 50%;\n  width: 120px;\n  height: 120px;\n  background: var(--aether-aura-spectrum);\n  animation: aether-aura-rotate 5.6s linear infinite;\n  will-change: transform;\n}\n\n.aether-ball-label {\n  font-size: 10px;\n  font-weight: 700;\n  letter-spacing: .02em;\n  line-height: 1;\n}\n\n/* Pause decorative animations when tab is hidden or reduced motion is preferred */\n.aether-paused .aether-island-aura-rotor,\n.aether-paused .aether-island-aura-spinner,\n.aether-paused .aether-ball-aura-spinner,\n.aether-paused .aether-thinking.is-thinking::after {\n  animation-play-state: paused !important;\n}\n\n@media (prefers-reduced-motion: reduce) {\n  .aether-island-aura-rotor,\n  .aether-island-aura-spinner,\n  .aether-ball-aura-spinner,\n  .aether-thinking.is-thinking::after,\n  .aether-island-progress.indeterminate .aether-island-ring,\n  .aether-console[data-task-state=\"running\"] .aether-island-fill {\n    animation: none !important;\n  }\n}\n\n/* Aura is sequenced by the window controller, not competing CSS transitions. */\n.aether-island-aura { transition: none; }\n.aether-island-aura-spinner { width: var(--aether-aura-size,1280px); height: var(--aether-aura-size,1280px); }\n.aether-ball:not(.is-thinking) .aether-ball-aura-spinner { animation: none; will-change: auto; }\n.aether-paused .aether-island-progress.indeterminate .aether-island-ring { animation-play-state: paused; }\n\n.aether-island-aura[data-theme=\"dark\"] .aether-island-aura-halo { opacity:.66; filter:blur(24px); }\n.aether-island-aura.minimized .aether-island-aura-halo { inset:-10px; border-radius:33px; filter:blur(16px); opacity:.62; }\n.aether-island-aura.minimized[data-theme=\"dark\"] .aether-island-aura-halo { opacity:.76; filter:blur(18px); }\n.aether-island-aura[data-theme=\"dark\"] .aether-island-aura-glow { opacity:.64; filter:blur(20px); }\n\n/* Aether Orb outer progress ring, with an instance-local theme gradient. */\n.aether-ball-ring {\n  position: absolute;\n  inset: -5px;\n  width: calc(100% + 10px);\n  height: calc(100% + 10px);\n  transform: rotate(-90deg);\n  pointer-events: none;\n  z-index: 1;\n}\n.aether-ball-ring circle { fill: none; stroke-width: 3.2; }\n.aether-ball-track { stroke: rgba(255,255,255,.28); }\n.aether-ball[data-theme=\"dark\"] .aether-ball-track { stroke: rgba(255,255,255,.24); }\n.aether-ball-fill {\n  stroke-linecap: round;\n  stroke-dasharray: 175.92919;\n  stroke-dashoffset: 175.92919;\n  transition: stroke-dashoffset .45s cubic-bezier(.22,.8,.2,1);\n}\n.aether-ball.indeterminate:not([hidden]) .aether-ball-ring {\n  animation: aether-indeterminate 1.25s linear infinite;\n}\n.aether-ball.aether-paused .aether-ball-ring { animation-play-state: paused; }\n@media (prefers-reduced-motion: reduce) {\n  .aether-ball.indeterminate .aether-ball-ring { animation: none; }\n  .aether-ball-fill { transition: none; }\n}\n";

const AETHER_TOKENS_CSS = "/* ---------- Aether Amber (琥珀暖金) — Light ---------- */\n:host([data-aether-theme=\"amber\"][data-theme=\"light\"]),\n.aether-console[data-aether-theme=\"amber\"][data-theme=\"light\"],\n.aether-island-morph-shell[data-aether-theme=\"amber\"][data-theme=\"light\"],\n.console[data-aether-theme=\"amber\"][data-theme=\"light\"],\n.aether-ball[data-aether-theme=\"amber\"][data-theme=\"light\"] {\n  --aether-shell-bg: radial-gradient(ellipse 62% 54% at 12% 6%, rgba(255, 244, 207, .26), rgba(255, 244, 207, 0) 68%), radial-gradient(ellipse 58% 50% at 88% 10%, rgba(255, 220, 157, .22), rgba(255, 220, 157, 0) 66%), radial-gradient(ellipse 54% 46% at 84% 92%, rgba(244, 172, 120, .16), rgba(244, 172, 120, 0) 70%), #faf6ef;\n  --aether-island-bg: radial-gradient(ellipse 70% 120% at 15% 0%, rgba(255, 244, 207, .24), rgba(255, 244, 207, 0) 70%), radial-gradient(ellipse 70% 120% at 85% 100%, rgba(244, 172, 120, .18), rgba(244, 172, 120, 0) 70%), rgba(250, 246, 239, .95);\n  --aether-stage-bg: #f7f0e5;\n  --aether-card-bg: #fffdf8;\n  --aether-card-surface: #fffdf8;\n  --aether-card-elevated: #ffffff;\n  --aether-surface-hover: #f1e5d2;\n  --aether-input-bg: #fffdf8;\n  --aether-glass-btn: rgba(255, 253, 248, .62);\n  --aether-glass-btn-hover: rgba(255, 253, 248, .90);\n  --aether-rail-flyout-bg: rgba(255, 253, 248, .82);\n  --aether-primary-grad: linear-gradient(135deg, #fff4cf 0%, #ffdc9d 56%, #f4ac78 100%);\n  --aether-primary-ink: #594332;\n  --aether-primary-grad-hover: linear-gradient(135deg, #ffedbd 0%, #ffd28e 56%, #efa16b 100%);\n  --aether-btn-bg: linear-gradient(180deg, #fffdf8 0%, #faf6ef 100%);\n  --aether-text: #594332;\n  --aether-muted: #635342;\n  --aether-muted-2: #7a6650;\n  --aether-hairline: rgba(120, 95, 65, .18);\n  --aether-line: rgba(120, 95, 65, .24);\n  --aether-accent: #9a6029;\n  --aether-accent-2: #dfad70;\n  --aether-accent-3: #d48a55;\n  --aether-accent-soft: rgba(166, 107, 53, .12);\n  --aether-accent-glow: rgba(255, 220, 157, .24);\n  --aether-shadow-tint: rgba(217, 197, 169, .12);\n  --aether-float-bg: linear-gradient(180deg,color-mix(in srgb,var(--aether-accent) 8%,white),color-mix(in srgb,var(--aether-accent) 15%,white));\n  --aether-float-tint: rgba(217,197,169,.22);\n  --aether-primary-shadow: 0 8px 20px -6px rgba(255, 220, 157, .46), 0 3px 8px -2px rgba(244, 172, 120, .30), inset 0 1px 1px rgba(255, 255, 255, .44);\n  --aether-ring-stop-1: #f4ac78;\n  --aether-ring-stop-2: #fff4cf;\n  --aether-ring-stop-3: #ffdc9d;\n  --aether-success: #4f8f62;\n  --aether-success-ink: #2f6b45;\n  --aether-success-soft: rgba(79, 143, 98, .14);\n  --aether-success-strong: #5aa06e;\n  --aether-success-grad: linear-gradient(135deg, #5aa06e, #4f8f62);\n  --aether-warn: #c07a12;\n  --aether-warn-ink: #8a5510;\n  --aether-warn-strong: #d59a3f;\n  --aether-warn-soft: rgba(192, 122, 18, .16);\n  --aether-danger: #c0553f;\n  --aether-danger-soft: rgba(192, 85, 63, .15);\n  --aether-danger-grad: linear-gradient(135deg, #d96a4f 0%, #c0553f 100%);\n  --aether-danger-shadow: 0 8px 18px -6px rgba(192, 85, 63, .40), inset 0 1px 1px rgba(255, 255, 255, .36);\n  --aether-log-error: #b4462f;\n  --aether-log-success: #3f7d55;\n  --aether-log-warning: #9a6a1f;\n  --aether-scroll-thumb: rgba(120, 100, 78, .34);\n  --aether-scroll-thumb-hover: rgba(100, 80, 58, .56);\n  --aether-scroll-thumb-active: rgba(80, 62, 42, .76);\n  --aether-scroll-track-hover: rgba(150, 125, 95, .10);\n  --aether-select-option-bg: linear-gradient(135deg, #5b4a38, #3f342a);\n  --aether-inset-bg: rgba(238, 226, 208, .52);\n  --aether-backdrop: rgba(36, 26, 18, .42);\n  --aether-brand-mark-shadow: 0 3px 8px -2px rgba(230, 165, 109, .38), 0 1px 2px rgba(89, 67, 50, .14), inset 0 1px 1px rgba(255, 255, 255, .52), inset 0 -2px 3px rgba(89, 67, 50, .22);\n  --aether-control-primary-shadow: 0 8px 22px -5px rgba(230, 165, 109, .44), 0 2px 8px -2px rgba(192, 120, 70, .30), inset 0 1px 1px rgba(255, 255, 255, .44), inset 0 -2px 4px rgba(120, 80, 45, .20);\n  --aether-control-input-shadow: inset 0 2px 4px rgba(90, 70, 45, .07), 0 1px 2px rgba(255, 255, 255, .05);\n  --aether-control-danger-grad: linear-gradient(135deg, #e0836a 0%, #c0553f 100%);\n  --aether-control-danger-shadow: 0 8px 20px -5px rgba(192, 85, 63, .40), 0 2px 6px -2px rgba(140, 50, 35, .24), inset 0 1px 1px rgba(255, 255, 255, .38), inset 0 -2px 4px rgba(120, 40, 25, .22);\n  --aether-log-bg: #302a24;\n  --aether-log-text: #f2e6d5;\n  color-scheme: light;\n}\n\n/* ---------- Aether Amber (琥珀暖金) — Dark ---------- */\n:host([data-aether-theme=\"amber\"][data-theme=\"dark\"]),\n.aether-console[data-aether-theme=\"amber\"][data-theme=\"dark\"],\n.aether-island-morph-shell[data-aether-theme=\"amber\"][data-theme=\"dark\"],\n.console[data-aether-theme=\"amber\"][data-theme=\"dark\"],\n.aether-ball[data-aether-theme=\"amber\"][data-theme=\"dark\"] {\n  --aether-shell-bg: radial-gradient(ellipse 62% 54% at 12% 6%, rgba(243, 205, 152, .17), rgba(243, 205, 152, 0) 66%), radial-gradient(ellipse 58% 50% at 88% 12%, rgba(230, 165, 109, .13), rgba(230, 165, 109, 0) 64%), radial-gradient(ellipse 52% 46% at 82% 92%, rgba(230, 165, 109, .14), rgba(230, 165, 109, 0) 68%), #24211d;\n  --aether-island-bg: radial-gradient(ellipse 70% 120% at 15% 0%, rgba(243, 205, 152, .20), rgba(243, 205, 152, 0) 70%), radial-gradient(ellipse 70% 120% at 85% 100%, rgba(230, 165, 109, .14), rgba(230, 165, 109, 0) 70%), rgba(36, 33, 29, .95);\n  --aether-stage-bg: #241f1a;\n  --aether-card-bg: #2f2923;\n  --aether-card-surface: #2f2923;\n  --aether-card-elevated: #3a332c;\n  --aether-surface-hover: #3f372e;\n  --aether-input-bg: #393129;\n  --aether-glass-btn: rgba(242, 230, 213, .07);\n  --aether-glass-btn-hover: rgba(242, 230, 213, .14);\n  --aether-rail-flyout-bg: rgba(36, 33, 29, .84);\n  --aether-primary-grad: linear-gradient(135deg, #65503b 0%, #a4784d 56%, #c58a56 100%);\n  --aether-primary-ink: #ffffff;\n  --aether-primary-grad-hover: linear-gradient(135deg, #735b43 0%, #af8052 56%, #d49a66 100%);\n  --aether-btn-bg: linear-gradient(180deg, #393129 0%, #302a24 100%);\n  --aether-text: #f2e6d5;\n  --aether-muted: #bfb09c;\n  --aether-muted-2: #a08f78;\n  --aether-hairline: rgba(230, 205, 170, .14);\n  --aether-line: rgba(230, 205, 170, .20);\n  --aether-accent: #f3cd98;\n  --aether-accent-2: #e6a56d;\n  --aether-accent-3: #c58a56;\n  --aether-accent-soft: rgba(243, 205, 152, .14);\n  --aether-accent-glow: rgba(243, 205, 152, .26);\n  --aether-shadow-tint: rgba(0, 0, 0, .60);\n  --aether-float-bg: linear-gradient(180deg,var(--aether-card-elevated),var(--aether-card-bg));\n  --aether-float-tint: rgba(0,0,0,.72);\n  --aether-primary-shadow: 0 10px 24px -6px rgba(243, 205, 152, .44), 0 3px 10px -2px rgba(230, 165, 109, .34), inset 0 1px 1px rgba(255, 255, 255, .26);\n  --aether-ring-stop-1: #c58a56;\n  --aether-ring-stop-2: #f3cd98;\n  --aether-ring-stop-3: #e6a56d;\n  --aether-success: #4f8f62;\n  --aether-success-ink: #8cc7a0;\n  --aether-success-soft: rgba(79, 143, 98, .14);\n  --aether-success-strong: #5aa06e;\n  --aether-success-grad: linear-gradient(135deg, #5aa06e, #4f8f62);\n  --aether-warn: #c07a12;\n  --aether-warn-ink: #e0a24a;\n  --aether-warn-strong: #d59a3f;\n  --aether-warn-soft: rgba(192, 122, 18, .16);\n  --aether-danger: #c0553f;\n  --aether-danger-soft: rgba(192, 85, 63, .15);\n  --aether-danger-grad: linear-gradient(135deg, #d96a4f 0%, #c0553f 100%);\n  --aether-danger-shadow: 0 8px 18px -6px rgba(192, 85, 63, .34), inset 0 1px 1px rgba(255, 255, 255, .36);\n  --aether-log-error: #d97a63;\n  --aether-log-success: #6fb98a;\n  --aether-log-warning: #d0a35a;\n  --aether-scroll-thumb: rgba(215, 195, 165, .28);\n  --aether-scroll-thumb-hover: rgba(230, 215, 190, .50);\n  --aether-scroll-thumb-active: rgba(240, 230, 210, .72);\n  --aether-scroll-track-hover: rgba(200, 180, 150, .09);\n  --aether-select-option-bg: linear-gradient(135deg, #5b4a38, #3f342a);\n  --aether-inset-bg: rgba(28, 23, 18, .58);\n  --aether-backdrop: rgba(16, 12, 9, .48);\n  --aether-brand-mark-shadow: 0 3px 8px -2px rgba(230, 165, 109, .38), 0 1px 2px rgba(89, 67, 50, .14), inset 0 1px 1px rgba(255, 255, 255, .52), inset 0 -2px 3px rgba(89, 67, 50, .22);\n  --aether-control-primary-shadow: 0 8px 22px -5px rgba(230, 165, 109, .44), 0 2px 8px -2px rgba(192, 120, 70, .30), inset 0 1px 1px rgba(255, 255, 255, .44), inset 0 -2px 4px rgba(120, 80, 45, .20);\n  --aether-control-input-shadow: inset 0 2px 6px rgba(0, 0, 0, .40), 0 1px 0 rgba(255, 240, 220, .05);\n  --aether-control-danger-grad: linear-gradient(135deg, #e0836a 0%, #c0553f 100%);\n  --aether-control-danger-shadow: 0 8px 20px -5px rgba(192, 85, 63, .40), 0 2px 6px -2px rgba(140, 50, 35, .24), inset 0 1px 1px rgba(255, 255, 255, .38), inset 0 -2px 4px rgba(120, 40, 25, .22);\n  --aether-log-bg: rgba(36, 33, 29, .92);\n  --aether-log-text: #f2e6d5;\n  color-scheme: dark;\n}\n\n/* ---------- Shared Structural Elevation Tokens (Mode-Aware, Theme-Neutral) ---------- */\n:host([data-theme=\"light\"]), .console[data-theme=\"light\"], .aether-console[data-theme=\"light\"], .aether-island-morph-shell[data-theme=\"light\"], .aether-ball[data-theme=\"light\"] {\n  --aether-aura-spectrum: conic-gradient(from 0deg, #ff5c93 0deg, #ff8f5c 52deg, #ffd479 105deg, #4ae3a8 160deg, #4cc3ff 215deg, #7478ff 270deg, #b86bff 318deg, #ff5c93 360deg);\n  --aether-aura-glow: linear-gradient(90deg, #ff5c93, #ffd479, #4ae3a8, #4cc3ff, #b86bff);\n}\n:host([data-theme=\"dark\"]), .console[data-theme=\"dark\"], .aether-console[data-theme=\"dark\"], .aether-island-morph-shell[data-theme=\"dark\"], .aether-ball[data-theme=\"dark\"] {\n  --aether-aura-spectrum: conic-gradient(from 0deg, #ff5c93 0deg, #ff8f5c 52deg, #ffd479 105deg, #4ae3a8 160deg, #4cc3ff 215deg, #7478ff 270deg, #b86bff 318deg, #ff5c93 360deg);\n  --aether-aura-glow: linear-gradient(90deg, #ff5c93, #ffd479, #4ae3a8, #4cc3ff, #b86bff);\n}\n:host([data-aura=\"off\"]), .console[data-aura=\"off\"], .aether-console[data-aura=\"off\"], .aether-island-morph-shell[data-aura=\"off\"], .aether-ball[data-aura=\"off\"] {\n  --aether-aura-spectrum: none;\n  --aether-aura-glow: none;\n}\n:host([data-theme=\"light\"]), .console[data-theme=\"light\"], .aether-console[data-theme=\"light\"] {\n  --aether-glass-shadow: 0 4px 12px -4px var(--aether-shadow-tint),\n    inset 0 1px 1px rgba(255, 255, 255, .92);\n  --aether-stage-shadow: 0 1px 3px rgba(15, 23, 42, .10),\n    0 14px 36px -12px var(--aether-shadow-tint),\n    0 6px 16px -6px rgba(15, 23, 42, .08), var(--aether-relief-edge);\n  --aether-card-shadow: 0 1px 3px rgba(15, 23, 42, .10),\n    0 10px 26px -8px var(--aether-shadow-tint),\n    0 3px 8px -2px rgba(15, 23, 42, .06), var(--aether-relief-edge);\n  --aether-card-shadow-hover: 0 1px 3px rgba(15, 23, 42, .12),\n    0 16px 34px -8px var(--aether-accent-glow),\n    0 4px 12px -2px rgba(15, 23, 42, .08), var(--aether-relief-edge);\n  --aether-rail-flyout-shadow: 0 1px 3px rgba(15, 23, 42, .12),\n    0 10px 26px -6px rgba(20, 34, 62, .20),\n    0 20px 46px -14px rgba(15, 28, 56, .22), var(--aether-relief-edge);\n  --aether-btn-shadow: 0 4px 10px -3px var(--aether-shadow-tint),\n    0 1px 3px rgba(15, 23, 42, .06),\n    inset 0 1px 1px rgba(255, 255, 255, .96),\n    inset 0 -1px 2px rgba(148, 163, 184, .18);\n  --aether-control-shadow: 0 5px 14px -3px rgba(30, 58, 138, .18),\n    0 1px 4px 0 rgba(15, 23, 42, .09),\n    0 0 0 1px rgba(148, 163, 184, .12),\n    inset 0 1px 1px rgba(255, 255, 255, .98),\n    inset 0 -2px 3px rgba(148, 163, 184, .22);\n  --aether-input-shadow:\n    inset 0 2px 5px rgba(15, 23, 42, .05),\n    0 1px 0 rgba(255, 255, 255, .92);\n  --aether-recessed-bg: rgba(75, 100, 147, .035);\n  --aether-recessed-shadow:\n    inset 0 2px 5px rgba(15, 23, 42, .065),\n    inset 0 6px 14px -5px rgba(30, 58, 138, .085),\n    inset 0 0 0 1px rgba(15, 23, 42, .035),\n    inset 0 -1px 1px rgba(255, 255, 255, .88),\n    0 1px 0 rgba(255, 255, 255, .92);\n  --aether-btn-disabled-bg: linear-gradient(180deg, #f4f7fa 0%, #ecf0f6 100%);\n  --aether-btn-disabled-color: rgba(86, 100, 122, .62);\n  --aether-btn-disabled-shadow:\n    0 1px 2px rgba(15, 23, 42, .07),\n    0 5px 14px -5px var(--aether-shadow-tint),\n    0 2px 5px -1px rgba(15, 23, 42, .04),\n    var(--aether-relief-edge);\n  --aether-primary-disabled-bg: linear-gradient(135deg, #c4cddf 0%, #b0bdd1 100%);\n  --aether-primary-disabled-color: rgba(255, 255, 255, .89);\n  --aether-primary-disabled-shadow:\n    0 4px 12px -4px rgba(71, 85, 105, .24),\n    0 1px 4px -1px rgba(15, 23, 42, .10),\n    inset 0 1px 1px rgba(255, 255, 255, .40),\n    inset 0 -1px 3px rgba(51, 65, 85, .15);\n  --aether-log-dock-bg: linear-gradient(180deg, #d8e0eb 0%, #cbd5e3 100%);\n  --aether-log-dock-shadow: 0 14px 34px -12px rgba(15, 23, 42, .22), 0 4px 12px -4px rgba(15, 23, 42, .10), inset 0 1px 1px rgba(255, 255, 255, .72);\n  --aether-log-dock-text: #0f172a;\n  --aether-log-dock-head: #334155;\n  --aether-dialog-backdrop: rgba(15, 23, 42, .22);\n  --aether-nav-active-shadow: 0 4px 20px 2px var(--aether-accent-soft), 0 2px 8px 0 rgba(15, 23, 42, .05), inset 0 1px 1px rgba(255, 255, 255, .95);\n}\n\n:host([data-theme=\"dark\"]), .console[data-theme=\"dark\"], .aether-console[data-theme=\"dark\"] {\n  --aether-glass-shadow: 0 4px 12px -4px rgba(0, 0, 0, .45),\n    inset 0 1px 0 rgba(255, 255, 255, .12);\n  --aether-stage-shadow: 0 1px 4px rgba(0, 0, 0, .46),\n    0 18px 44px -12px rgba(0, 0, 0, .62),\n    0 6px 16px -4px rgba(0, 0, 0, .44), var(--aether-relief-edge);\n  --aether-card-shadow: 0 1px 4px rgba(0, 0, 0, .44),\n    0 12px 28px -8px rgba(0, 0, 0, .56),\n    0 3px 10px -2px rgba(0, 0, 0, .40), var(--aether-relief-edge);\n  --aether-card-shadow-hover: 0 1px 4px rgba(0, 0, 0, .48),\n    0 18px 36px -8px var(--aether-accent-glow),\n    0 4px 14px -2px rgba(0, 0, 0, .50), var(--aether-relief-edge);\n  --aether-rail-flyout-shadow: 0 1px 4px rgba(0, 0, 0, .48),\n    0 12px 30px -6px rgba(0, 0, 0, .58),\n    0 24px 54px -14px rgba(0, 0, 0, .68), var(--aether-relief-edge);\n  --aether-btn-shadow: 0 6px 14px -4px rgba(0, 0, 0, .52),\n    0 1px 3px rgba(0, 0, 0, .36),\n    inset 0 1px 0 rgba(255, 255, 255, .12),\n    inset 0 -1px 2px rgba(0, 0, 0, .38);\n  --aether-control-shadow: 0 7px 18px -4px rgba(0, 0, 0, .64),\n    0 1px 5px 0 rgba(0, 0, 0, .44),\n    0 0 0 1px rgba(255, 255, 255, .08),\n    inset 0 1px 0 rgba(255, 255, 255, .14),\n    inset 0 -2px 3px rgba(0, 0, 0, .46);\n  --aether-input-shadow:\n    inset 0 2px 6px rgba(0, 0, 0, .42),\n    0 1px 0 rgba(255, 255, 255, .06);\n  --aether-recessed-bg: rgba(15, 23, 42, .26);\n  --aether-recessed-shadow:\n    inset 0 2px 5px rgba(0, 0, 0, .34),\n    inset 0 7px 16px -6px rgba(0, 0, 0, .40),\n    inset 0 0 0 1px rgba(0, 0, 0, .18),\n    inset 0 -1px 0 rgba(255, 255, 255, .07),\n    0 1px 0 rgba(255, 255, 255, .06);\n  --aether-btn-disabled-bg: linear-gradient(180deg, rgba(49, 61, 84, .73) 0%, rgba(37, 47, 66, .78) 100%);\n  --aether-btn-disabled-color: rgba(158, 172, 194, .57);\n  --aether-btn-disabled-shadow:\n    0 1px 3px rgba(0, 0, 0, .32),\n    0 6px 16px -6px rgba(0, 0, 0, .42),\n    0 2px 6px -2px rgba(0, 0, 0, .28),\n    var(--aether-relief-edge);\n  --aether-primary-disabled-bg: linear-gradient(135deg, #424f67 0%, #364258 100%);\n  --aether-primary-disabled-color: rgba(226, 232, 240, .65);\n  --aether-primary-disabled-shadow:\n    0 4px 14px -4px rgba(0, 0, 0, .40),\n    0 1px 4px -1px rgba(0, 0, 0, .26),\n    inset 0 1px 0 rgba(255, 255, 255, .13),\n    inset 0 -1px 3px rgba(0, 0, 0, .31);\n  --aether-log-dock-bg: linear-gradient(180deg, #1b2436 0%, #151d2e 100%);\n  --aether-log-dock-shadow: 0 16px 38px -12px rgba(0, 0, 0, .62), 0 4px 14px -4px rgba(0, 0, 0, .42), inset 0 1px 0 rgba(255, 255, 255, .09);\n  --aether-log-dock-text: #d9e4f5;\n  --aether-log-dock-head: #94a4bd;\n  --aether-dialog-backdrop: var(--aether-backdrop);\n  --aether-nav-active-shadow: 0 4px 22px 2px var(--aether-accent-glow), 0 2px 10px 0 rgba(0, 0, 0, .42), inset 0 1px 0 rgba(255, 255, 255, .14);\n}\n\n/* Aether Depth · shared geometry and material */\n:host {\n  --aether-radius-window:30px;\n  --aether-radius-stage:26px;\n  --aether-radius-card:24px;\n  --aether-radius-control:14px;\n  --aether-duration-window:320ms;\n  --aether-duration-menu-open:460ms;\n  --aether-duration-menu-close:420ms;\n  --aether-duration-conditional:240ms;\n}\n:host([data-theme=\"light\"]), .console[data-theme=\"light\"], .aether-console[data-theme=\"light\"], .aether-ball[data-theme=\"light\"], .aether-island-morph-shell[data-theme=\"light\"], .island-morph-shell[data-theme=\"light\"] {\n  --aether-island-shadow:0 1px 3px rgba(15,23,42,.12),0 10px 24px -6px rgba(20,34,62,.20),0 20px 46px -14px rgba(15,28,56,.22), var(--aether-relief-edge);\n  --aether-window-shadow:0 1px 3px rgba(15,23,42,.12),0 10px 26px -6px rgba(20,34,62,.20),0 24px 56px -16px rgba(15,28,56,.24), var(--aether-relief-edge);\n  --aether-float-shadow:0 1px 3px rgba(15,23,42,.12),0 14px 34px -10px var(--aether-float-tint,var(--aether-shadow-tint)),0 4px 12px -4px rgba(15,23,42,.08), var(--aether-relief-edge);\n  --aether-orb-bg:radial-gradient(circle at 30% 22%,color-mix(in srgb,var(--aether-accent) 42%,white),var(--aether-accent) 46%,var(--aether-accent-2) 100%);\n  --aether-orb-ink:#ffffff;\n  --aether-orb-shadow:0 14px 30px -6px var(--aether-accent-glow),0 5px 14px -2px var(--aether-shadow-tint),inset 0 3px 6px rgba(255,255,255,.64),inset 0 -5px 10px rgba(55,48,80,.42);\n  --aether-orb-rim:rgba(255,255,255,.48);\n}\n:host([data-theme=\"dark\"]), .console[data-theme=\"dark\"], .aether-console[data-theme=\"dark\"], .aether-ball[data-theme=\"dark\"], .aether-island-morph-shell[data-theme=\"dark\"], .island-morph-shell[data-theme=\"dark\"] {\n  --aether-island-shadow:0 1px 4px rgba(0,0,0,.50),0 12px 28px -6px rgba(0,0,0,.58),0 24px 54px -14px rgba(0,0,0,.68), var(--aether-relief-edge);\n  --aether-window-shadow:0 1px 4px rgba(0,0,0,.48),0 12px 30px -6px rgba(0,0,0,.58),0 28px 64px -16px rgba(0,0,0,.68), var(--aether-relief-edge);\n  --aether-float-shadow:0 1px 4px rgba(0,0,0,.48),0 18px 42px -10px rgba(0,0,0,.72),0 4px 14px -4px rgba(0,0,0,.48), var(--aether-relief-edge);\n  --aether-orb-bg:radial-gradient(circle at 30% 22%,var(--aether-ring-stop-2),var(--aether-accent) 48%,var(--aether-accent-2) 100%);\n  --aether-orb-ink:#ffffff;\n  --aether-orb-shadow:0 16px 34px -6px var(--aether-accent-glow),0 5px 14px -2px var(--aether-shadow-tint),inset 0 2px 5px rgba(255,255,255,.48),inset 0 -5px 10px rgba(15,23,42,.58);\n  --aether-orb-rim:rgba(255,255,255,.30);\n}\n\n /* Shared tactile edge: Aether-UI native window border relief applied globally. */\n:host, .console, .aether-console, .aether-ball, .aether-island-morph-shell, .island-morph-shell {\n  --aether-relief-edge: inset 0 -2px 6px rgba(28,45,82,.08), inset 0 0 12px -4px rgba(28,45,82,.09);\n  --aether-subpanel-shadow: inset 0 2px 5px rgba(30,58,138,.06), 0 2px 8px -3px rgba(30,58,138,.08), var(--aether-relief-edge);\n}\n:host([data-theme=\"dark\"]), .console[data-theme=\"dark\"], .aether-console[data-theme=\"dark\"], .aether-ball[data-theme=\"dark\"], .aether-island-morph-shell[data-theme=\"dark\"], .island-morph-shell[data-theme=\"dark\"] {\n  --aether-relief-edge: inset 0 -2px 6px rgba(0,0,0,.44), inset 0 0 14px -4px rgba(0,0,0,.46);\n  --aether-subpanel-shadow: inset 0 2px 6px rgba(0,0,0,.38), 0 2px 8px -3px rgba(0,0,0,.42), var(--aether-relief-edge);\n}\n\n\n/* ---------- Aether Amber (琥珀暖金) — Light — Structural Overrides ---------- */\n:host([data-aether-theme=\"amber\"][data-theme=\"light\"]),\n.aether-console[data-aether-theme=\"amber\"][data-theme=\"light\"],\n.aether-island-morph-shell[data-aether-theme=\"amber\"][data-theme=\"light\"],\n.console[data-aether-theme=\"amber\"][data-theme=\"light\"],\n.aether-ball[data-aether-theme=\"amber\"][data-theme=\"light\"] {\n  --aether-btn-disabled-bg: linear-gradient(180deg, #f4ebdd 0%, #eadbc8 100%);\n  --aether-btn-disabled-color: rgba(89, 67, 50, .48);\n  --aether-btn-disabled-shadow: 0 1px 2px rgba(72, 46, 20, .06), inset 0 1px 0 rgba(255, 255, 255, .4);\n  --aether-primary-disabled-bg: linear-gradient(135deg, #e9d7bd 0%, #d6bc9b 100%);\n  --aether-primary-disabled-color: rgba(89, 67, 50, .58);\n  --aether-primary-disabled-shadow: 0 4px 10px -6px rgba(120, 80, 45, .22), inset 0 1px 0 rgba(255, 255, 255, .4);\n  --aether-log-dock-bg: linear-gradient(180deg, #ede3d4 0%, #e1d3be 100%);\n  --aether-log-dock-shadow: 0 14px 34px -12px rgba(72, 46, 20, .22), 0 4px 12px -4px rgba(72, 46, 20, .10), inset 0 1px 1px rgba(255, 255, 255, .78);\n  --aether-log-dock-text: #2e241b;\n  --aether-log-dock-head: #6b5744;\n}\n\n/* ---------- Aether Amber (琥珀暖金) — Dark — Structural Overrides ---------- */\n:host([data-aether-theme=\"amber\"][data-theme=\"dark\"]),\n.aether-console[data-aether-theme=\"amber\"][data-theme=\"dark\"],\n.aether-island-morph-shell[data-aether-theme=\"amber\"][data-theme=\"dark\"],\n.console[data-aether-theme=\"amber\"][data-theme=\"dark\"],\n.aether-ball[data-aether-theme=\"amber\"][data-theme=\"dark\"] {\n  --aether-btn-disabled-bg: linear-gradient(180deg, #3a332c 0%, #302a24 100%);\n  --aether-btn-disabled-color: rgba(242, 230, 213, .42);\n  --aether-btn-disabled-shadow: 0 1px 3px rgba(0, 0, 0, .3), inset 0 1px 0 rgba(255, 255, 255, .06);\n  --aether-primary-disabled-bg: linear-gradient(135deg, #4a3e32 0%, #3a3128 100%);\n  --aether-primary-disabled-color: rgba(242, 230, 213, .52);\n  --aether-primary-disabled-shadow: 0 4px 10px -6px rgba(0, 0, 0, .4), inset 0 1px 0 rgba(255, 255, 255, .08);\n  --aether-log-dock-bg: linear-gradient(180deg, #2f2821 0%, #241e18 100%);\n  --aether-log-dock-shadow: 0 16px 38px -12px rgba(0, 0, 0, .62), 0 4px 14px -4px rgba(0, 0, 0, .42), inset 0 1px 0 rgba(255, 240, 220, .09);\n  --aether-log-dock-text: #f2e6d5;\n  --aether-log-dock-head: #b9a68e;\n}";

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
      '--aether-card-surface': '#ffffff',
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
      '--aether-float-bg': 'linear-gradient(180deg, #eef4ff 0%, #e4edff 100%)',
      '--aether-float-tint': 'rgba(30, 58, 138, .22)',
      '--aether-primary-shadow':
        '0 8px 20px -6px rgba(79, 134, 247, .48), 0 3px 8px -2px rgba(124, 108, 246, .28), inset 0 1px 1px rgba(255, 255, 255, .42)',
      '--aether-ring-stop-1': '#f472b6',
      '--aether-ring-stop-2': '#38bdf8',
      '--aether-ring-stop-3': '#a855f7',
      '--aether-success': '#10b981',
      '--aether-success-ink': '#047857',
      '--aether-success-soft': 'rgba(16, 185, 129, .14)',
      '--aether-success-strong': '#22c55e',
      '--aether-success-grad': 'linear-gradient(135deg, #22c55e, #10b981)',
      '--aether-warn': '#f59e0b',
      '--aether-warn-ink': '#b45309',
      '--aether-warn-strong': '#d97706',
      '--aether-warn-soft': 'rgba(245, 158, 11, .16)',
      '--aether-danger': '#e11d48',
      '--aether-danger-soft': 'rgba(225, 29, 72, .149)',
      '--aether-danger-grad': 'linear-gradient(135deg, #f43f5e 0%, #e11d48 100%)',
      '--aether-danger-shadow': '0 8px 18px -6px rgba(225, 29, 72, .45), inset 0 1px 1px rgba(255, 255, 255, .36)',
      '--aether-log-error': '#dc2626',
      '--aether-log-success': '#15945a',
      '--aether-log-warning': '#b7791f',
      '--aether-scroll-thumb': 'rgba(78, 100, 138, .34)',
      '--aether-scroll-thumb-hover': 'rgba(58, 80, 120, .56)',
      '--aether-scroll-thumb-active': 'rgba(42, 62, 100, .76)',
      '--aether-scroll-track-hover': 'rgba(112, 134, 170, .10)',
      '--aether-select-option-bg': 'linear-gradient(135deg, #404b61, #303b50)',
      '--aether-inset-bg': 'rgba(226, 232, 240, .52)',
      '--aether-backdrop': 'rgba(12, 20, 36, .42)',
      '--aether-brand-mark-shadow': '0 3px 8px -2px rgba(79, 134, 247, .38), 0 1px 2px rgba(15, 23, 42, .14), inset 0 1px 1px rgba(255, 255, 255, .52), inset 0 -2px 3px rgba(30, 58, 138, .22)',
      '--aether-control-primary-shadow': '0 8px 22px -5px rgba(79, 134, 247, .52), 0 2px 8px -2px rgba(124, 108, 246, .34), inset 0 1px 1px rgba(255, 255, 255, .44), inset 0 -2px 4px rgba(30, 58, 138, .22)',
      '--aether-control-input-shadow': 'inset 0 2px 4px rgba(15, 23, 42, .05), 0 1px 2px rgba(255, 255, 255, .04)',
      '--aether-control-danger-grad': 'linear-gradient(135deg, #fb7185 0%, #f43f5e 100%)',
      '--aether-control-danger-shadow': '0 8px 20px -5px rgba(244, 63, 94, .44), 0 2px 6px -2px rgba(190, 18, 60, .24), inset 0 1px 1px rgba(255, 255, 255, .38), inset 0 -2px 4px rgba(136, 19, 55, .22)',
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
      '--aether-card-surface': '#182238',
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
      '--aether-float-bg': 'linear-gradient(180deg, #1d2842 0%, #162036 100%)',
      '--aether-float-tint': 'rgba(0,0,0,.72)',
      '--aether-primary-shadow':
        '0 10px 24px -6px rgba(79, 134, 247, .46), 0 3px 10px -2px rgba(129, 107, 246, .34), inset 0 1px 1px rgba(255, 255, 255, .28)',
      '--aether-ring-stop-1': '#f472b6',
      '--aether-ring-stop-2': '#38bdf8',
      '--aether-ring-stop-3': '#b48bf8',
      '--aether-success': '#10b981',
      '--aether-success-ink': '#34d399',
      '--aether-success-soft': 'rgba(16, 185, 129, .14)',
      '--aether-success-strong': '#22c55e',
      '--aether-success-grad': 'linear-gradient(135deg, #22c55e, #10b981)',
      '--aether-warn': '#f59e0b',
      '--aether-warn-ink': '#fbbf24',
      '--aether-warn-strong': '#d97706',
      '--aether-warn-soft': 'rgba(245, 158, 11, .16)',
      '--aether-danger': '#e11d48',
      '--aether-danger-soft': 'rgba(225, 29, 72, .149)',
      '--aether-danger-grad': 'linear-gradient(135deg, #f43f5e 0%, #e11d48 100%)',
      '--aether-danger-shadow': '0 8px 18px -6px rgba(225, 29, 72, .45), inset 0 1px 1px rgba(255, 255, 255, .36)',
      '--aether-log-error': '#dc2626',
      '--aether-log-success': '#15945a',
      '--aether-log-warning': '#b7791f',
      '--aether-scroll-thumb': 'rgba(190, 210, 245, .28)',
      '--aether-scroll-thumb-hover': 'rgba(210, 226, 255, .50)',
      '--aether-scroll-thumb-active': 'rgba(228, 239, 255, .72)',
      '--aether-scroll-track-hover': 'rgba(186, 206, 242, .09)',
      '--aether-select-option-bg': 'linear-gradient(135deg, #404b61, #303b50)',
      '--aether-inset-bg': 'rgba(9, 14, 28, .58)',
      '--aether-backdrop': 'rgba(6, 10, 22, .48)',
      '--aether-brand-mark-shadow': '0 3px 8px -2px rgba(79, 134, 247, .38), 0 1px 2px rgba(15, 23, 42, .14), inset 0 1px 1px rgba(255, 255, 255, .52), inset 0 -2px 3px rgba(30, 58, 138, .22)',
      '--aether-control-primary-shadow': '0 8px 22px -5px rgba(79, 134, 247, .52), 0 2px 8px -2px rgba(124, 108, 246, .34), inset 0 1px 1px rgba(255, 255, 255, .44), inset 0 -2px 4px rgba(30, 58, 138, .22)',
      '--aether-control-input-shadow': 'inset 0 2px 6px rgba(0, 0, 0, .44), 0 1px 0 rgba(255, 255, 255, .05)',
      '--aether-control-danger-grad': 'linear-gradient(135deg, #fb7185 0%, #f43f5e 100%)',
      '--aether-control-danger-shadow': '0 8px 20px -5px rgba(244, 63, 94, .44), 0 2px 6px -2px rgba(190, 18, 60, .24), inset 0 1px 1px rgba(255, 255, 255, .38), inset 0 -2px 4px rgba(136, 19, 55, .22)',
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
      '--aether-stage-bg': '#f7f0e5',
      '--aether-card-bg': '#fffdf8',
      '--aether-card-surface': '#fffdf8',
      '--aether-card-elevated': '#ffffff',
      '--aether-surface-hover': '#f1e5d2',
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
      '--aether-muted-2': '#7a6650',
      '--aether-hairline': 'rgba(120, 95, 65, .18)',
      '--aether-line': 'rgba(120, 95, 65, .24)',
      '--aether-accent': '#9a6029',
      '--aether-accent-2': '#dfad70',
      '--aether-accent-3': '#d48a55',
      '--aether-accent-soft': 'rgba(166, 107, 53, .12)',
      '--aether-accent-glow': 'rgba(255, 220, 157, .24)',
      '--aether-shadow-tint': 'rgba(217, 197, 169, .12)',
      '--aether-float-bg': 'linear-gradient(180deg,color-mix(in srgb,var(--aether-accent) 8%,white),color-mix(in srgb,var(--aether-accent) 15%,white))',
      '--aether-float-tint': 'rgba(217,197,169,.22)',
      '--aether-primary-shadow':
        '0 8px 20px -6px rgba(255, 220, 157, .46), 0 3px 8px -2px rgba(244, 172, 120, .30), inset 0 1px 1px rgba(255, 255, 255, .44)',
      '--aether-ring-stop-1': '#f4ac78',
      '--aether-ring-stop-2': '#fff4cf',
      '--aether-ring-stop-3': '#ffdc9d',
      '--aether-success': '#4f8f62',
      '--aether-success-ink': '#2f6b45',
      '--aether-success-soft': 'rgba(79, 143, 98, .14)',
      '--aether-success-strong': '#5aa06e',
      '--aether-success-grad': 'linear-gradient(135deg, #5aa06e, #4f8f62)',
      '--aether-warn': '#c07a12',
      '--aether-warn-ink': '#8a5510',
      '--aether-warn-strong': '#d59a3f',
      '--aether-warn-soft': 'rgba(192, 122, 18, .16)',
      '--aether-danger': '#c0553f',
      '--aether-danger-soft': 'rgba(192, 85, 63, .15)',
      '--aether-danger-grad': 'linear-gradient(135deg, #d96a4f 0%, #c0553f 100%)',
      '--aether-danger-shadow': '0 8px 18px -6px rgba(192, 85, 63, .40), inset 0 1px 1px rgba(255, 255, 255, .36)',
      '--aether-log-error': '#b4462f',
      '--aether-log-success': '#3f7d55',
      '--aether-log-warning': '#9a6a1f',
      '--aether-scroll-thumb': 'rgba(120, 100, 78, .34)',
      '--aether-scroll-thumb-hover': 'rgba(100, 80, 58, .56)',
      '--aether-scroll-thumb-active': 'rgba(80, 62, 42, .76)',
      '--aether-scroll-track-hover': 'rgba(150, 125, 95, .10)',
      '--aether-select-option-bg': 'linear-gradient(135deg, #5b4a38, #3f342a)',
      '--aether-inset-bg': 'rgba(238, 226, 208, .52)',
      '--aether-backdrop': 'rgba(36, 26, 18, .42)',
      '--aether-brand-mark-shadow': '0 3px 8px -2px rgba(230, 165, 109, .38), 0 1px 2px rgba(89, 67, 50, .14), inset 0 1px 1px rgba(255, 255, 255, .52), inset 0 -2px 3px rgba(89, 67, 50, .22)',
      '--aether-control-primary-shadow': '0 8px 22px -5px rgba(230, 165, 109, .44), 0 2px 8px -2px rgba(192, 120, 70, .30), inset 0 1px 1px rgba(255, 255, 255, .44), inset 0 -2px 4px rgba(120, 80, 45, .20)',
      '--aether-control-input-shadow': 'inset 0 2px 4px rgba(90, 70, 45, .07), 0 1px 2px rgba(255, 255, 255, .05)',
      '--aether-control-danger-grad': 'linear-gradient(135deg, #e0836a 0%, #c0553f 100%)',
      '--aether-control-danger-shadow': '0 8px 20px -5px rgba(192, 85, 63, .40), 0 2px 6px -2px rgba(140, 50, 35, .24), inset 0 1px 1px rgba(255, 255, 255, .38), inset 0 -2px 4px rgba(120, 40, 25, .22)',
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
      '--aether-stage-bg': '#241f1a',
      '--aether-card-bg': '#2f2923',
      '--aether-card-surface': '#2f2923',
      '--aether-card-elevated': '#3a332c',
      '--aether-surface-hover': '#3f372e',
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
      '--aether-muted-2': '#a08f78',
      '--aether-hairline': 'rgba(230, 205, 170, .14)',
      '--aether-line': 'rgba(230, 205, 170, .20)',
      '--aether-accent': '#f3cd98',
      '--aether-accent-2': '#e6a56d',
      '--aether-accent-3': '#c58a56',
      '--aether-accent-soft': 'rgba(243, 205, 152, .14)',
      '--aether-accent-glow': 'rgba(243, 205, 152, .26)',
      '--aether-shadow-tint': 'rgba(0, 0, 0, .60)',
      '--aether-float-bg': 'linear-gradient(180deg,var(--aether-card-elevated),var(--aether-card-bg))',
      '--aether-float-tint': 'rgba(0,0,0,.72)',
      '--aether-primary-shadow':
        '0 10px 24px -6px rgba(243, 205, 152, .44), 0 3px 10px -2px rgba(230, 165, 109, .34), inset 0 1px 1px rgba(255, 255, 255, .26)',
      '--aether-ring-stop-1': '#c58a56',
      '--aether-ring-stop-2': '#f3cd98',
      '--aether-ring-stop-3': '#e6a56d',
      '--aether-success': '#4f8f62',
      '--aether-success-ink': '#8cc7a0',
      '--aether-success-soft': 'rgba(79, 143, 98, .14)',
      '--aether-success-strong': '#5aa06e',
      '--aether-success-grad': 'linear-gradient(135deg, #5aa06e, #4f8f62)',
      '--aether-warn': '#c07a12',
      '--aether-warn-ink': '#e0a24a',
      '--aether-warn-strong': '#d59a3f',
      '--aether-warn-soft': 'rgba(192, 122, 18, .16)',
      '--aether-danger': '#c0553f',
      '--aether-danger-soft': 'rgba(192, 85, 63, .15)',
      '--aether-danger-grad': 'linear-gradient(135deg, #d96a4f 0%, #c0553f 100%)',
      '--aether-danger-shadow': '0 8px 18px -6px rgba(192, 85, 63, .34), inset 0 1px 1px rgba(255, 255, 255, .36)',
      '--aether-log-error': '#d97a63',
      '--aether-log-success': '#6fb98a',
      '--aether-log-warning': '#d0a35a',
      '--aether-scroll-thumb': 'rgba(215, 195, 165, .28)',
      '--aether-scroll-thumb-hover': 'rgba(230, 215, 190, .50)',
      '--aether-scroll-thumb-active': 'rgba(240, 230, 210, .72)',
      '--aether-scroll-track-hover': 'rgba(200, 180, 150, .09)',
      '--aether-select-option-bg': 'linear-gradient(135deg, #5b4a38, #3f342a)',
      '--aether-inset-bg': 'rgba(28, 23, 18, .58)',
      '--aether-backdrop': 'rgba(16, 12, 9, .48)',
      '--aether-brand-mark-shadow': '0 3px 8px -2px rgba(230, 165, 109, .38), 0 1px 2px rgba(89, 67, 50, .14), inset 0 1px 1px rgba(255, 255, 255, .52), inset 0 -2px 3px rgba(89, 67, 50, .22)',
      '--aether-control-primary-shadow': '0 8px 22px -5px rgba(230, 165, 109, .44), 0 2px 8px -2px rgba(192, 120, 70, .30), inset 0 1px 1px rgba(255, 255, 255, .44), inset 0 -2px 4px rgba(120, 80, 45, .20)',
      '--aether-control-input-shadow': 'inset 0 2px 6px rgba(0, 0, 0, .40), 0 1px 0 rgba(255, 240, 220, .05)',
      '--aether-control-danger-grad': 'linear-gradient(135deg, #e0836a 0%, #c0553f 100%)',
      '--aether-control-danger-shadow': '0 8px 20px -5px rgba(192, 85, 63, .40), 0 2px 6px -2px rgba(140, 50, 35, .24), inset 0 1px 1px rgba(255, 255, 255, .38), inset 0 -2px 4px rgba(120, 40, 25, .22)',
      '--aether-log-bg': 'rgba(36, 33, 29, .92)',
      '--aether-log-text': '#f2e6d5'
    }
  }
};

// Theme-specific structural token overrides. Iris keeps the shared structure.css
// defaults; single-theme builds append only the matching palette's overrides so
// the generated token artifacts stay pure to their own theme.
const STRUCTURE_THEME_OVERRIDES = {
  amber: {
    light: {
      '--aether-btn-disabled-bg': 'linear-gradient(180deg, #f4ebdd 0%, #eadbc8 100%)',
      '--aether-btn-disabled-color': 'rgba(89, 67, 50, .48)',
      '--aether-btn-disabled-shadow': '0 1px 2px rgba(72, 46, 20, .06), inset 0 1px 0 rgba(255, 255, 255, .4)',
      '--aether-primary-disabled-bg': 'linear-gradient(135deg, #e9d7bd 0%, #d6bc9b 100%)',
      '--aether-primary-disabled-color': 'rgba(89, 67, 50, .58)',
      '--aether-primary-disabled-shadow': '0 4px 10px -6px rgba(120, 80, 45, .22), inset 0 1px 0 rgba(255, 255, 255, .4)',
      '--aether-log-dock-bg': 'linear-gradient(180deg, #ede3d4 0%, #e1d3be 100%)',
      '--aether-log-dock-shadow': '0 14px 34px -12px rgba(72, 46, 20, .22), 0 4px 12px -4px rgba(72, 46, 20, .10), inset 0 1px 1px rgba(255, 255, 255, .78)',
      '--aether-log-dock-text': '#2e241b',
      '--aether-log-dock-head': '#6b5744'
    },
    dark: {
      '--aether-btn-disabled-bg': 'linear-gradient(180deg, #3a332c 0%, #302a24 100%)',
      '--aether-btn-disabled-color': 'rgba(242, 230, 213, .42)',
      '--aether-btn-disabled-shadow': '0 1px 3px rgba(0, 0, 0, .3), inset 0 1px 0 rgba(255, 255, 255, .06)',
      '--aether-primary-disabled-bg': 'linear-gradient(135deg, #4a3e32 0%, #3a3128 100%)',
      '--aether-primary-disabled-color': 'rgba(242, 230, 213, .52)',
      '--aether-primary-disabled-shadow': '0 4px 10px -6px rgba(0, 0, 0, .4), inset 0 1px 0 rgba(255, 255, 255, .08)',
      '--aether-log-dock-bg': 'linear-gradient(180deg, #2f2821 0%, #241e18 100%)',
      '--aether-log-dock-shadow': '0 16px 38px -12px rgba(0, 0, 0, .62), 0 4px 14px -4px rgba(0, 0, 0, .42), inset 0 1px 0 rgba(255, 240, 220, .09)',
      '--aether-log-dock-text': '#f2e6d5',
      '--aether-log-dock-head': '#b9a68e'
    }
  }
};

const customThemes = new Map();

// Theme-restricted builds inject AETHER_BUILT_THEMES before this module. In source
// (both themes available) the identifier is absent and every built-in theme is valid.
const BUILT_THEME_IDS = typeof AETHER_BUILT_THEMES === 'undefined' ? null : AETHER_BUILT_THEMES;
const builtinAllowed = (id) => !BUILT_THEME_IDS || BUILT_THEME_IDS.includes(id);

const DEFAULT_THEME = (BUILT_THEME_IDS && BUILT_THEME_IDS[0]) || 'iris';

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

function getTheme(id = DEFAULT_THEME) {
  if (customThemes.has(id)) return customThemes.get(id);
  if (!builtinAllowed(id)) id = DEFAULT_THEME;
  return BUILTIN_THEMES[id] || BUILTIN_THEMES[DEFAULT_THEME];
}

function listThemes() {
  return [...Object.values(BUILTIN_THEMES).filter((theme) => builtinAllowed(theme.id)), ...customThemes.values()];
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

// --- src/tokens/aura.js ---
/**
 * Aether UI · Aura Effect Registry
 *
 * Lighting / aura effects are intentionally decoupled from color themes so all
 * themes share the unified Console aura style by default, while preserving a
 * clean extension point (`registerAura`) for future custom lighting effects.
 */

const BUILTIN_AURAS = {
  default: {
    id: 'default',
    name: 'Console Aura',
    label: '默认光效',
    description: 'Unified pastel blue-violet-pink thinking aura matching Console.',
    light: {
      '--aether-aura-spectrum':
        'conic-gradient(from 0deg, #ff5c93 0deg, #ff8f5c 52deg, #ffd479 105deg, #4ae3a8 160deg, #4cc3ff 215deg, #7478ff 270deg, #b86bff 318deg, #ff5c93 360deg)',
      '--aether-aura-glow':
        'linear-gradient(90deg, #ff5c93, #ffd479, #4ae3a8, #4cc3ff, #b86bff)'
    },
    dark: {
      '--aether-aura-spectrum':
        'conic-gradient(from 0deg, #ff5c93 0deg, #ff8f5c 52deg, #ffd479 105deg, #4ae3a8 160deg, #4cc3ff 215deg, #7478ff 270deg, #b86bff 318deg, #ff5c93 360deg)',
      '--aether-aura-glow':
        'linear-gradient(90deg, #ff5c93, #ffd479, #4ae3a8, #4cc3ff, #b86bff)'
    }
  },
  off: {
    id: 'off',
    name: 'Aura Off',
    label: '无光效',
    description: 'Disables rotating aura and outer glow for ultra-low-load environments.',
    light: {
      '--aether-aura-spectrum': 'none',
      '--aether-aura-glow': 'none'
    },
    dark: {
      '--aether-aura-spectrum': 'none',
      '--aether-aura-glow': 'none'
    }
  }
};

const customAuras = new Map();

function registerAura(id, definition) {
  if (!id || typeof id !== 'string') throw new TypeError('Aether UI: aura id must be a non-empty string');
  if (!definition?.light || !definition?.dark) {
    throw new TypeError(`Aether UI: aura "${id}" must provide both light and dark token maps`);
  }
  const normalized = {
    id,
    name: definition.name || `Aura ${id.charAt(0).toUpperCase()}${id.slice(1)}`,
    label: definition.label || id,
    description: definition.description || '',
    light: { ...BUILTIN_AURAS.default.light, ...definition.light },
    dark: { ...BUILTIN_AURAS.default.dark, ...definition.dark }
  };
  customAuras.set(id, normalized);
  return normalized;
}

function getAura(id = 'default') {
  return customAuras.get(id) || BUILTIN_AURAS[id] || BUILTIN_AURAS.default;
}

function listAuras() {
  return [...Object.values(BUILTIN_AURAS), ...customAuras.values()];
}

function renderAuraCSS(auraDef) {
  const def = typeof auraDef === 'string' ? getAura(auraDef) : (auraDef || BUILTIN_AURAS.default);
  const toDecls = (map) => Object.entries(map).map(([k, v]) => `  ${k}: ${v};`).join('\n');
  return [
    `:host([data-aura="${def.id}"][data-theme="light"]),`,
    `.aether-console[data-aura="${def.id}"][data-theme="light"],`,
    `.aether-island-morph-shell[data-aura="${def.id}"][data-theme="light"],`,
    `.console[data-aura="${def.id}"][data-theme="light"],`,
    `.aether-ball[data-aura="${def.id}"][data-theme="light"] {`,
    toDecls(def.light),
    '}',
    `:host([data-aura="${def.id}"][data-theme="dark"]),`,
    `.aether-console[data-aura="${def.id}"][data-theme="dark"],`,
    `.aether-island-morph-shell[data-aura="${def.id}"][data-theme="dark"],`,
    `.console[data-aura="${def.id}"][data-theme="dark"],`,
    `.aether-ball[data-aura="${def.id}"][data-theme="dark"] {`,
    toDecls(def.dark),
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

const AETHER_SPRING_PRESETS = Object.freeze({
  button: Object.freeze({ stiffness: 260, damping: 12, from: 0.94, to: 1 }),
  soft: Object.freeze({ stiffness: 240, damping: 15, from: 0.975, to: 1 }),
  subtle: Object.freeze({ stiffness: 240, damping: 16, from: 0.985, to: 1 }),
  switchKnob: Object.freeze({ stiffness: 200, damping: 14, from: 1.35, to: 1 })
});

const checkboxUncheckTimers = new WeakMap();

function triggerCheckboxUncheck(input, {
  mark = null,
  attribute = 'data-aether-checkbox-uncheck',
  duration = 300
} = {}) {
  if (!input || typeof window === 'undefined') return;
  if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return;
  const target = mark || input.closest?.('.aether-check')?.querySelector('.aether-check-mark') || input;
  clearTimeout(checkboxUncheckTimers.get(target));
  target.removeAttribute(attribute);
  void target.offsetWidth;
  target.setAttribute(attribute, '');
  checkboxUncheckTimers.set(target, setTimeout(() => target.removeAttribute(attribute), duration));
}

function installSpringControls(root, {
  attribute = 'data-aether-pressed',
  selector = 'button:not(:disabled):not(.aether-menu-backdrop):not(.aether-home-bar), .aether-btn:not(:disabled), .aether-win-btn:not(:disabled), .aether-nav-item:not(:disabled), .aether-brand:not(:disabled), .aether-to-top:not(:disabled), .aether-select:not(:disabled), .aether-select-trigger:not(:disabled), .aether-select-option:not(:disabled), .aether-calendar-trigger:not(:disabled), .aether-clock-trigger:not(:disabled), .aether-details > summary, .aether-dropzone',
  radioSelector = '',
  pressTarget = (el) => el,
  tierFor = null,
  attributeValue = null,
  scaleFrame = (scale) => String(scale),
  switchSelector = '.aether-switch input[type="checkbox"]',
  switchKnob = (input) => input.nextElementSibling?.querySelector?.('.aether-switch-knob') || null,
  switchStartScale = false,
  checkboxMark = null,
  checkboxAttribute = 'data-aether-checkbox-uncheck',
  checkboxUncheckMs = 300
} = {}) {
  if (!root || typeof window === 'undefined') return () => {};
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const pressed = new Map();
  const animations = new WeakMap();

  const btnSpring = sampleSpringFrames(260, 12, 0.94, 1);
  const btnKeyframes = btnSpring.frames.map((scale) => ({ scale: scaleFrame(scale) }));
  const softSpring = sampleSpringFrames(240, 15, 0.975, 1);
  const softKeyframes = softSpring.frames.map((scale) => ({ scale: scaleFrame(scale) }));
  const subtleSpring = sampleSpringFrames(240, 16, 0.985, 1);
  const subtleKeyframes = subtleSpring.frames.map((scale) => ({ scale: scaleFrame(scale) }));
  const switchSpring = sampleSpringFrames(200, 14, 1.35, 1);

  const findButton = (event) => {
    if (radioSelector) {
      const radio = event.target?.closest?.(radioSelector);
      if (radio && !radio.querySelector('input:disabled')) return radio;
    }
    const btn = event.target?.closest?.(selector);
    return btn && !btn.disabled && !btn.closest?.('[data-aether-no-spring]') ? btn : null;
  };

  const pressTier = (btn) => {
    if (tierFor) return tierFor(btn);
    if (btn.matches?.('.aether-dropzone')) return 'subtle';
    if (btn.matches?.('.aether-select, .aether-select-trigger, .aether-select-option, .aether-calendar-trigger, .aether-clock-trigger, .aether-details > summary')) return 'soft';
    return 'button';
  };

  const beginPress = (event, id) => {
    const btn = findButton(event);
    if (!btn || reducedMotion.matches || pressed.has(id)) return;
    animations.get(pressTarget(btn) || btn)?.cancel();
    pressed.set(id, btn);
    const tier = pressTier(btn);
    btn.setAttribute(attribute, attributeValue ? attributeValue(tier, btn) : (tier === 'button' ? '' : tier));
  };

  const endPress = (id) => {
    const btn = pressed.get(id);
    if (!btn) return;
    pressed.delete(id);
    if ([...pressed.values()].includes(btn)) return;
    btn.removeAttribute(attribute);
    const tier = pressTier(btn);
    const target = pressTarget(btn) || btn;
    if (!btn.isConnected || btn.disabled || reducedMotion.matches || typeof target.animate !== 'function') return;
    const spring = tier === 'subtle' ? subtleSpring : tier === 'soft' ? softSpring : btnSpring;
    const keyframes = tier === 'subtle' ? subtleKeyframes : tier === 'soft' ? softKeyframes : btnKeyframes;
    animations.set(target, target.animate(keyframes, spring.duration));
  };

  const onPointerDown = (e) => { if (e.button === 0) beginPress(e, e.pointerId); };
  const onPointerUp = (e) => endPress(e.pointerId);
  const onKeyDown = (e) => { if (e.key === ' ' || e.key === 'Enter') beginPress(e, e.key); };
  const onKeyUp = (e) => endPress(e.key);
  const onBlur = () => { for (const id of [...pressed.keys()]) endPress(id); };

  const onChange = (e) => {
    const input = e.target;
    if (!input?.matches?.('input[type="checkbox"]') || reducedMotion.matches) return;
    if (input.matches(switchSelector)) {
      const knob = switchKnob(input);
      if (!knob || typeof knob.animate !== 'function') return;
      const startScale = switchStartScale ? (parseFloat(getComputedStyle(knob).scale) || 1) : 1;
      animations.get(knob)?.cancel();
      const moveDuration = 160;
      const total = moveDuration + switchSpring.duration;
      const arrival = moveDuration / total;
      animations.set(knob, knob.animate([
        { scale: `${startScale} 1`, offset: 0, easing: 'ease-out' },
        { scale: '1.35 1', offset: arrival * 0.55 },
        ...switchSpring.frames.map((scale, i, arr) => ({
          scale: `${scale} 1`,
          offset: arrival + ((1 - arrival) * i) / (arr.length - 1)
        }))
      ], total));
      return;
    }
    const mark = checkboxMark ? checkboxMark(input) : (input.closest?.('.aether-check')?.querySelector('.aether-check-mark') || input);
    if (input.checked) {
      clearTimeout(checkboxUncheckTimers.get(mark));
      mark.removeAttribute(checkboxAttribute);
      return;
    }
    triggerCheckboxUncheck(input, { mark, attribute: checkboxAttribute, duration: checkboxUncheckMs });
  };

  root.addEventListener('pointerdown', onPointerDown, true);
  window.addEventListener('pointerup', onPointerUp, true);
  window.addEventListener('pointercancel', onPointerUp, true);
  root.addEventListener('keydown', onKeyDown, true);
  window.addEventListener('keyup', onKeyUp, true);
  window.addEventListener('blur', onBlur);
  root.addEventListener('change', onChange, true);

  const cleanup = () => {
    root.removeEventListener('pointerdown', onPointerDown, true);
    window.removeEventListener('pointerup', onPointerUp, true);
    window.removeEventListener('pointercancel', onPointerUp, true);
    root.removeEventListener('keydown', onKeyDown, true);
    window.removeEventListener('keyup', onKeyUp, true);
    window.removeEventListener('blur', onBlur);
    root.removeEventListener('change', onChange, true);
  };
  cleanup.uncheck = (input) => triggerCheckboxUncheck(input, { mark: checkboxMark ? checkboxMark(input) : null, attribute: checkboxAttribute, duration: checkboxUncheckMs });
  return cleanup;
}

// --- src/motion/depth.js ---
/**
 * Aether Depth · Dual-Axis Spatial Depth Page Transitions
 *
 * - Horizontal (`axis: 'x'`, default): global module paging; travel is 28% of stage width clamped to [72px, 260px].
 * - Vertical (`axis: 'y'`): in-module mode switch (e.g. batch <-> single); travel is 24% of stage height clamped to [64px, 220px].
 * Entrance scales from 0.68 -> 1.0, exit recedes to 0.59 with 47% exit duration, clipped strictly inside the rounded stage.
 */

const DEPTH_TURN_SPEEDS = Object.freeze({
  fast: 480,
  standard: 720,
  relaxed: 960,
  slow: 1320
});

function computeDepthTravel(viewportWidth = 720) {
  return Math.round(Math.min(260, Math.max(72, viewportWidth * 0.28)));
}

function computeDepthTravelY(viewportHeight = 640) {
  return Math.round(Math.min(220, Math.max(64, viewportHeight * 0.24)));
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
  stageEl.classList?.remove('aether-depth-motion', 'module-depth-motion');
  stageEl.closest?.(".aether-console, .console")?.classList.remove("aether-page-exchanging", "module-exchanging");
}

function animateDepthTransition(stageEl, nextNode, { direction = 1, duration = 480, axis = 'x' } = {}) {
  if (!stageEl) return;
  const existingHandoff = activeHandoffs.get(stageEl);
  const prevAnimated = existingHandoff?.page;
  const pose = prevAnimated && prevAnimated.isConnected ? getComputedStyle(prevAnimated) : null;
  const startTransform = pose?.transform && pose.transform !== 'none' ? pose.transform : 'translate3d(0, 0, 0) scale(1)';
  const startOpacity = pose ? Number(pose.opacity) : 1;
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

  const stageW = stageEl.clientWidth || 640;
  const stageH = stageEl.clientHeight || 520;
  const easing = 'cubic-bezier(.24, .10, .30, 1)';
  const exitEasing = 'cubic-bezier(.22,.61,.36,1)';
  const origin = `50% ${Math.round(stageH / 2)}px`;
  let arrival, exit;
  if (axis === 'y') {
    const travelY = computeDepthTravelY(stageH);
    const enterY = direction >= 0 ? travelY : -travelY;
    arrival = `translate3d(0, ${enterY}px, 0) scale(0.68)`;
    exit = `translate3d(0, ${-enterY * 0.85}px, 0) scale(0.59)`;
  } else {
    const travelX = computeDepthTravel(stageW);
    const enterX = direction >= 0 ? travelX : -travelX;
    arrival = `translate3d(${enterX}px, 0, 0) scale(0.68)`;
    exit = `translate3d(${-enterX * 0.85}px, 0, 0) scale(0.59)`;
  }

  // When stageEl is mounted in a container (e.g. .aether-stage-wrap), move the outgoing page
  // into a sibling clip layer and animate inner page layers so motion never spills outside the rounded stage.
  if (stageEl.parentElement && typeof stageEl.before === 'function') {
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
      width: `${stageW}px`,
      height: `${stageH}px`
    });
    Object.assign(body.style, {
      left: `${px('paddingLeft') - stageEl.scrollLeft}px`,
      top: `${px('paddingTop') - stageEl.scrollTop}px`,
      width: `${Math.max(0, stageW - px('paddingLeft') - px('paddingRight'))}px`
    });
    body.append(previous);
    clip.append(body);
    stageEl.before(clip);
    stageEl.replaceChildren(nextNode);

    stageEl.classList.add('aether-depth-motion', 'module-depth-motion');
    stageEl.closest?.('.aether-console, .console')?.classList.add('aether-page-exchanging', 'module-exchanging');
    const leave = body.animate([
      { transform: startTransform, opacity: startOpacity, transformOrigin: origin },
      { transform: exit, opacity: 0, transformOrigin: origin }
    ], { duration: Math.round(duration * 0.47), easing: exitEasing, fill: 'both' });

    const enter = nextNode.animate([
      { transform: arrival, opacity: 0.9, transformOrigin: origin },
      { transform: 'translate3d(0, 0, 0) scale(1)', opacity: 1, transformOrigin: origin }
    ], { duration, easing, fill: 'both' });

    const handoff = { page: nextNode, clip, enter, leave };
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
    { transform: 'translate3d(0, 0, 0) scale(1)', opacity: 1, transformOrigin: origin },
    { transform: exit, opacity: 0, transformOrigin: origin }
  ], { duration: Math.round(duration * 0.47), easing: exitEasing, fill: 'forwards' });

  activeExitAnims.set(previous, exitAnim);
  const cleanup = () => {
    activeExitAnims.delete(previous);
    previous.remove();
  };
  exitAnim.finished.then(cleanup, cleanup);

  nextNode.animate([
    { transform: arrival, opacity: 0.9, transformOrigin: origin },
    { transform: 'translate3d(0, 0, 0) scale(1)', opacity: 1, transformOrigin: origin }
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

      // Hide the detached window aura during the morph shell handoff.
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

    startMorph(opts.fromRect);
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

// --- src/motion/reorder.js ---
const activeReorderAnimations = new WeakMap();
function animateReorder(container, mutateFn, { duration = 300, easing = "cubic-bezier(.22, 1, .36, 1)", swap = null } = {}) {
  if (!container || typeof mutateFn !== 'function') return;
  const reduced = (typeof document !== 'undefined' && document.hidden) || (typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches);
  const children = [...container.children];
  const cancel = el => { const anim=activeReorderAnimations.get(el);if(anim){activeReorderAnimations.delete(el);anim.cancel();} };
  if (reduced) { children.forEach(cancel); mutateFn(); return; }
  const rects = children.map(el => el.getBoundingClientRect());
  const before = new Map(children.map((el, index) => [el, rects[index]]));
  children.forEach(cancel);
  mutateFn();
  const offsets = [...container.children].map((el, index) => {
    const prev = swap ? rects[index === swap[0] ? swap[1] : index === swap[1] ? swap[0] : index] : before.get(el);
    if (!prev || typeof el.animate !== 'function') return null;
    const next = el.getBoundingClientRect();
    const dx = prev.left - next.left;
    const dy = prev.top - next.top;
    return { el, dx, dy };
  });
  for (const offset of offsets) {
    if (!offset) continue;
    const { el, dx, dy } = offset;
    if (swap ? Math.hypot(dx, dy) < 1 : Math.abs(dx) < 1 && Math.abs(dy) < 1) continue;
    const animation=el.animate([
      { transform: `translate3d(${dx}px, ${dy}px, 0)` },
      { transform: 'translate3d(0, 0, 0)' }
    ], { duration, easing });
    if(typeof animation?.cancel==='function'){activeReorderAnimations.set(el,animation);const clear=()=>{if(activeReorderAnimations.get(el)===animation)activeReorderAnimations.delete(el);};animation.onfinish=clear;animation.oncancel=clear;}
  }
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
  '.aether-topbar .aether-pill',
  '.aether-topbar .aether-crumb',
  '.aether-topbar .aether-page-state',
  '.aether-topbar .aether-subtitle',
  '.aether-topbar .aether-shortcuts',
  '.aether-topbar .aether-top-controls',
  '.aether-page-head > *',
  '.aether-grid > *',
  '.aether-row > *',
  '.aether-field-grid > *',
  '.aether-form-row > *',
  '.aether-stat-chips > *',
  '.aether-actions > *',
  '.aether-card',
  '[data-aether-flip]'
].join(',');

const EXIT_TEXT_SELECTOR = '.aether-page-state,.aether-subtitle,[data-aether-exit-text]';

function captureResponsiveMotion(consoleEl, currentLayout, nextLayout, { open = true, minimized = false, allowSameLayout = false } = {}) {
  if (!consoleEl || !currentLayout || (!allowSameLayout && currentLayout === nextLayout) || minimized || !open) return null;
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
      height: rect.height,
      exitText: node.matches?.(EXIT_TEXT_SELECTOR) ? node.textContent : null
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
    if (!rect.width || !rect.height) {
      // Only decorative text gets an exit layer; never duplicate live controls.
      if (before.visible && before.exitText?.trim() && typeof document !== 'undefined') {
        const ghost = document.createElement('span');
        ghost.className = 'aether-responsive-exit-text';
        ghost.setAttribute('aria-hidden', 'true');
        ghost.textContent = before.exitText;
        Object.assign(ghost.style, {
          left: `${before.x}px`,
          top: `${before.y}px`,
          width: `${before.width}px`,
          height: `${before.height}px`
        });
        consoleEl.append(ghost);
        const fade = ghost.animate?.(
          [{ opacity: 0.8, translate: '0 0' }, { opacity: 0, translate: '0 -4px' }],
          { duration: 160, easing: 'ease-out' }
        );
        if (fade) fade.onfinish = fade.oncancel = () => ghost.remove();
        setTimeout(() => ghost.remove(), 200);
      }
      continue;
    }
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
        ...(before.visible ? {} : {opacity: 0})
      },
      { translate: '0 0', ...(before.visible ? {} : {opacity: Number(getComputedStyle(node).opacity)}) }
    ], { duration: 280, easing: 'cubic-bezier(.22, .8, .25, 1)' });
    responsiveAnimations.set(node, anim);
  }
}

function installDetailsMotion(root) {
  if (!root) return () => {};
  const supportsNative = typeof CSS !== 'undefined' && typeof CSS.supports === 'function' &&
    CSS.supports('interpolate-size: allow-keywords') &&
    CSS.supports('selector(details::details-content)');
  if (supportsNative) return () => {};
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
    if(previous){previous.anim.onfinish=null;previous.anim.cancel();}
    details.open=isOpen;
    const to=details.getBoundingClientRect().height;
    details.open=true;
    const timing={duration:360,easing:'cubic-bezier(.25,.65,.25,1)',fill:'both'};
    const anim=details.animate([{height:from+'px',overflow:'hidden'},{height:to+'px',overflow:'hidden'}],timing);
    const entry={anim,target:isOpen};active.set(details,entry);
    anim.onfinish=()=>{if(active.get(details)!==entry)return;details.open=isOpen;active.delete(details);anim.cancel();};


  };

  root.addEventListener('click', onClick);
  return () => {root.removeEventListener('click',onClick);for(const [details,{anim,target}] of active){anim.onfinish=null;anim.cancel();details.open=target;}active.clear();};
}

// --- src/motion/conditional.js ---
/** Aether Motion · coordinated conditional panels (UI only). */
const conditionalMotion = new WeakMap();
const conditionalContainerMotion = new WeakMap();
const conditionalShiftMotion = new WeakMap();
function getGridRowGap(parent) {
  if (!parent) return 0;
  const pStyle = getComputedStyle(parent);
  if (!(pStyle.display || '').includes('grid')) return 0;
  const rowGap = parseFloat(pStyle.rowGap);
  return Number.isFinite(rowGap) && rowGap > 0 ? rowGap : 0;
}
function isGridWithRowGap(parent) {
  return getGridRowGap(parent) > 0;
}
function animateGridContainer(parent, before, after) {
  if (!parent || !parent.isConnected || !before || !after ||
      (document.hidden || window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) || typeof parent.animate !== 'function') return;
  conditionalContainerMotion.get(parent)?.cancel();
  const effect = parent.animate(
    [
      { height: before + 'px', boxSizing: 'border-box', overflow: 'clip', overflowClipMargin: '18px' },
      { height: after + 'px', boxSizing: 'border-box', overflow: 'clip', overflowClipMargin: '18px' }
    ],
    { duration: 240, easing: 'cubic-bezier(.25,.8,.25,1)' }
  );
  conditionalContainerMotion.set(parent, effect);
  effect.onfinish = () => { if (conditionalContainerMotion.get(parent) === effect) conditionalContainerMotion.delete(parent); };
}
function animateFollowingGridSiblings(parent, closingNodes) {
  const rowGap = getGridRowGap(parent);
  if (!rowGap || !parent.children || !closingNodes.length ||
      (document.hidden || window.matchMedia?.('(prefers-reduced-motion: reduce)').matches)) return;
  const closingSet = new Set(closingNodes);
  let closedAbove = 0;
  for (const child of parent.children) {
    if (closingSet.has(child)) {
      closedAbove++;
      continue;
    }
    if (!closedAbove || child.hidden || typeof child.animate !== 'function') continue;
    const shift = -closedAbove * rowGap;
    conditionalShiftMotion.get(child)?.cancel();
    const effect = child.animate(
      [{ transform: 'translateY(0px)' }, { transform: `translateY(${shift}px)` }],
      { duration: 240, easing: 'cubic-bezier(.25,.8,.25,1)', fill: 'both' }
    );
    conditionalShiftMotion.set(child, effect);
    effect.onfinish = () => {
      if (conditionalShiftMotion.get(child) === effect) {
        conditionalShiftMotion.delete(child);
        effect.cancel();
      }
    };
  }
}
function collapsedRowGap(node, rect) {
  const parent = node.parentElement;
  if (!parent || !parent.children || parent.children.length < 2) return 0;
  const pStyle = getComputedStyle(parent);
  const display = pStyle.display || '';
  if (!display.includes('flex') || !(pStyle.flexDirection || '').startsWith('column')) return 0;
  const rowGap = parseFloat(pStyle.rowGap);
  if (!Number.isFinite(rowGap) || rowGap <= 0) return 0;
  for (const sib of parent.children) {
    if (sib === node || sib.hidden) continue;
    const sRect = sib.getBoundingClientRect?.();
    if (!sRect || (sRect.width === 0 && sRect.height === 0)) continue;
    if (sRect.bottom <= rect.top + 1 || sRect.top >= rect.bottom - 1) return rowGap;
  }
  return 0;
}
function applyConditionalVisible(node, show, immediate = false, compact = false, managedParent = false) {
  if (!node) return;
  let state = conditionalMotion.get(node);
  if (!state) {
    state = { show: !node.hidden, animation: null };
    conditionalMotion.set(node, state);
  }
  if (immediate) {
    state.animation?.cancel();
    state.animation = null;
    state.deferred = null;
    state.show = show;
    node.inert = !show;
    node.hidden = !show;
    return;
  }
  if (state.show === show) return;
  const parent = !managedParent && isGridWithRowGap(node.parentElement) ? node.parentElement : null;
  const parentBefore = parent ? parent.getBoundingClientRect().height : 0;
  state.show = show;
  state.deferred = null;
  const wasAnimating = !!state.animation;
  const old = node.getBoundingClientRect().height;
  const prevStyle = wasAnimating ? getComputedStyle(node) : null;
  state.animation?.cancel();
  state.animation = null;
  let parentAfter = 0;
  if (parent) {
    conditionalContainerMotion.get(parent)?.cancel();
    node.hidden = !show;
    parentAfter = parent.getBoundingClientRect().height;
  }
  node.inert = false;
  node.hidden = false;
  if (!node.isConnected || !node.getClientRects().length || node.closest('[hidden]') ||
      (document.hidden || window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) || typeof node.animate !== 'function') {
    node.hidden = !show;
    node.inert = !show;
    return;
  }
  const rect = node.getBoundingClientRect();
  const full = rect.height;
  const style = compact ? null : getComputedStyle(node);
  const gap = collapsedRowGap(node, rect);
  const gapMargin = gap ? -gap + 'px' : '0px';
  const expanded = compact
    ? (gap ? { height: full + 'px', marginBottom: getComputedStyle(node).marginBottom } : { height: full + 'px' })
    : { height: full + 'px', opacity: 1, paddingTop: style.paddingTop, paddingBottom: style.paddingBottom,
        marginTop: style.marginTop, marginBottom: style.marginBottom, borderTopWidth: style.borderTopWidth, borderBottomWidth: style.borderBottomWidth };
  const collapsed = compact
    ? (gap ? { height: '0px', marginBottom: gapMargin } : { height: '0px' })
    : { height: '0px', opacity: 0, paddingTop: '0px', paddingBottom: '0px', marginTop: '0px', marginBottom: gapMargin, borderTopWidth: '0px', borderBottomWidth: '0px' };
  const from = wasAnimating
    ? (compact
        ? (gap ? { height: old + 'px', marginBottom: prevStyle.marginBottom } : { height: old + 'px' })
        : { height: old + 'px', opacity: Number(prevStyle.opacity), paddingTop: prevStyle.paddingTop, paddingBottom: prevStyle.paddingBottom,
            marginTop: prevStyle.marginTop, marginBottom: prevStyle.marginBottom, borderTopWidth: prevStyle.borderTopWidth, borderBottomWidth: prevStyle.borderBottomWidth })
    : (old > 0 ? expanded : collapsed);
  const to = show ? expanded : collapsed;
  node.inert = !show;
  const effect = node.animate([from, to].map(frame => ({ ...frame, boxSizing: 'border-box', overflow: 'clip', contain: 'layout style', minHeight: '0px' })),
    { duration: 240, easing: 'cubic-bezier(.25,.8,.25,1)', fill: 'both' });
  state.animation = effect;
  if (parent) {
    animateGridContainer(parent, parentBefore, parentAfter);
    if (!show) animateFollowingGridSiblings(parent, [node]);
  }
  effect.onfinish = () => {
    if (state.animation !== effect) return;
    node.hidden = !state.show;
    node.inert = !state.show;
    state.animation = null;
    effect.cancel();
    const deferred = state.deferred;
    state.deferred = null;
    if (!state.show) deferred?.();
  };
}
// Resolve descendants first when a containing panel changes visibility, so parent
// height is measured against its final children and nested animations cannot jump.
function applyConditionalGroup(nodes, flags) {
  const changes = new Set(nodes.filter(node => conditionalMotion.has(node) &&
    conditionalMotion.get(node).show !== !!flags.get(node)));
  const gridParents = new Map();
  for (const node of changes) {
    const parent = node.parentElement;
    if (parent && !changes.has(parent) && isGridWithRowGap(parent) && !gridParents.has(parent)) {
      gridParents.set(parent, { before: parent.getBoundingClientRect().height, after: 0 });
    }
  }
  if (gridParents.size) {
    const saved = [];
    for (const parent of gridParents.keys()) conditionalContainerMotion.get(parent)?.cancel();
    for (const node of changes) {
      const st = conditionalMotion.get(node);
      saved.push([node, node.hidden, st.animation]);
      if (st.animation) st.animation.pause();
      node.hidden = !flags.get(node);
    }
    for (const [parent, info] of gridParents) info.after = parent.getBoundingClientRect().height;
    for (const [node, wasHidden, anim] of saved) {
      node.hidden = wasHidden;
      if (anim) anim.play();
    }
  }
  const deferred = new Map();
  for (const node of [...nodes].reverse()) {
    let nested = false, closing = null;
    for (let parent = node.parentElement; parent; parent = parent.parentElement) {
      const state = conditionalMotion.get(parent);
      if (changes.has(parent) || (state?.animation && !state.show)) {
        nested = true;
        if (flags.has(parent) ? !flags.get(parent) : state?.show === false) closing = parent;
      }
    }
    if (closing) {
      if (!deferred.has(closing)) deferred.set(closing, []);
      deferred.get(closing).push([node, !!flags.get(node)]);
    } else {
      applyConditionalVisible(node, !!flags.get(node), nested, false, gridParents.has(node.parentElement));
    }
  }
  for (const [parent, info] of gridParents) {
    animateGridContainer(parent, info.before, info.after);
    const closingInParent = [...changes].filter(n => n.parentElement === parent && !flags.get(n));
    if (closingInParent.length) animateFollowingGridSiblings(parent, closingInParent);
  }
  for (const [parent, children] of deferred) {
    const state = conditionalMotion.get(parent);
    const finish = () => children.forEach(([node, show]) => applyConditionalVisible(node, show, true));
    if (state?.animation && !state.show) state.deferred = finish;
    else finish();
  }
}
// Bed selection also rebuilds rows inside an already expanded field.
const conditionalResize = new WeakMap();
function resizeConditionalContent(node, mutate) {
  const before = node.getBoundingClientRect().height;
  conditionalResize.get(node)?.cancel();
  mutate();
  const after = node.getBoundingClientRect().height;
  if (!before || !after || Math.abs(before - after) < 1 || !node.isConnected ||
      (document.hidden || window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) || typeof node.animate !== 'function') return;
  const effect = node.animate([{ height: before + 'px', overflow: 'clip', overflowClipMargin: '18px' }, { height: after + 'px', overflow: 'clip', overflowClipMargin: '18px' }],
    { duration: 240, easing: 'cubic-bezier(.25,.8,.25,1)' });
  conditionalResize.set(node, effect);
  effect.onfinish = () => { if (conditionalResize.get(node) === effect) conditionalResize.delete(node); };
}



/** Public Aether conditional UI API; flags are positional, not business field names. */
function setConditionalVisible(node, visible, {immediate=false, compact=false, managedParent=false, initialImmediate=false}={}) {
  applyConditionalVisible(node, !!visible, immediate || (initialImmediate && !conditionalMotion.has(node)), compact, managedParent);
}
function setConditionalGroup(nodes, flags, {immediate=false, initialImmediate=false}={}) {
  nodes=[...nodes];
  if(initialImmediate) nodes.forEach((node,i)=>{if(!conditionalMotion.has(node))applyConditionalVisible(node,!!flags[i],true);});
  if(immediate){nodes.forEach((node,i)=>applyConditionalVisible(node,!!flags[i],true));return;}
  for(const node of nodes) if(!conditionalMotion.has(node)) conditionalMotion.set(node,{show:!node.hidden,animation:null});
  applyConditionalGroup(nodes,new Map(nodes.map((node,i)=>[node,!!flags[i]])));
}

/**
 * Smooth 0px-jump row expand/collapse primitive for flex-column lists.
 * Uses overflow:clip + 18px clip margin when expanding so 3D shadows never pop,
 * and overflow:hidden + fill:forwards when collapsing so removal has 0px jump.
 */
function animateRowFold(row, expanding, onDone) {
  const reduced = typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
  if (reduced || typeof row?.animate !== 'function' || !row.isConnected) {
    onDone?.();
    return null;
  }
  const cs = getComputedStyle(row);
  const rect = row.getBoundingClientRect();
  const h = rect.height || 36;
  const gap = collapsedRowGap(row, rect);
  const mt = parseFloat(cs.marginTop) || 0;
  const mb = parseFloat(cs.marginBottom) || 0;
  const pt = parseFloat(cs.paddingTop) || 0;
  const pb = parseFloat(cs.paddingBottom) || 0;
  const bt = parseFloat(cs.borderTopWidth) || 0;
  const bb = parseFloat(cs.borderBottomWidth) || 0;
  const overflowStyle = expanding
    ? { overflow: 'clip', overflowClipMargin: '18px' }
    : { overflow: 'hidden' };
  const collapsed = {
    height: '0px', minHeight: '0px',
    marginTop: '0px', marginBottom: gap ? (-gap + 'px') : '0px',
    paddingTop: '0px', paddingBottom: '0px',
    borderTopWidth: '0px', borderBottomWidth: '0px',
    opacity: 0, ...overflowStyle
  };
  const expanded = {
    height: h + 'px', minHeight: '0px',
    marginTop: mt + 'px', marginBottom: mb + 'px',
    paddingTop: pt + 'px', paddingBottom: pb + 'px',
    borderTopWidth: bt + 'px', borderBottomWidth: bb + 'px',
    opacity: 1, ...overflowStyle
  };
  const anim = row.animate(expanding ? [collapsed, expanded] : [expanded, collapsed], {
    duration: 240,
    easing: 'cubic-bezier(.25,.8,.25,1)',
    fill: expanding ? 'none' : 'forwards'
  });
  anim.onfinish = () => onDone?.();
  anim.oncancel = () => onDone?.();
  return anim;
}

// --- src/motion/text-selection.js ---
/**
 * Aether UI · Smooth Horizontal Drag-to-Select for Overflowing Text Inputs
 *
 * Uses Canvas text measurement and Intl.Segmenter to bound horizontal selection
 * scroll speed (8–480 px/s) independent of display refresh rate.
 */
function installSlowTextSelection(root) {
  if (!root || typeof root.addEventListener !== 'function' || typeof document === 'undefined') return () => {};
  const abort = new AbortController();
  const signal = abort.signal;
  let drag = null, frame = 0;
  const ctx = document.createElement('canvas').getContext?.('2d');
  if (!ctx) return () => {};

  function stop() {
    if (frame) cancelAnimationFrame(frame);
    frame = 0;
    drag = null;
  }

  function nearest(positions, target) {
    let lo = 0, hi = positions.length - 1;
    while (lo < hi) {
      const mid = (lo + hi) >>> 1;
      if (target > (positions[mid] + positions[mid + 1]) / 2) lo = mid + 1;
      else hi = mid;
    }
    return lo;
  }

  function update(time) {
    if (!drag) return;
    const { input, anchor, positions, offsets, left, right } = drag;
    if (!input.isConnected || input.value !== drag.value) { stop(); return; }
    const edge = drag.x > right ? drag.x - right : drag.x < left ? drag.x - left : 0;
    const elapsed = Math.min(32, Math.max(0, time - drag.time));
    drag.time = time;
    const limit = Math.max(0, input.scrollWidth - input.clientWidth);
    drag.scroll = Math.max(0, Math.min(limit, drag.scroll +
      (edge ? Math.sign(edge) * (8 + 472 * Math.pow(Math.min(1, Math.abs(edge) / 100), 1.6)) * elapsed / 1000 : 0)));
    const target = Math.max(0, Math.min(right - left, drag.x - left)) + drag.scroll;
    const end = offsets[nearest(positions, target)];
    if (input.selectionStart !== Math.min(anchor, end) || input.selectionEnd !== Math.max(anchor, end)) {
      input.setSelectionRange(Math.min(anchor, end), Math.max(anchor, end), end < anchor ? 'backward' : 'forward');
    }
    input.scrollLeft = drag.scroll;
    if (((edge > 0 && drag.scroll < limit) || (edge < 0 && drag.scroll > 0)) && !frame) {
      frame = requestAnimationFrame((t) => { frame = 0; update(t); });
    }
  }

  root.addEventListener('mousedown', (event) => {
    const input = event.target;
    if (event.button !== 0 || event.detail !== 1 || event.shiftKey || event.altKey ||
        event.metaKey || event.ctrlKey || !(input instanceof HTMLInputElement) ||
        !['text', 'search', 'url', 'tel'].includes(input.type) || input.disabled ||
        input.scrollWidth <= input.clientWidth + 1 || input.selectionStart === null) return;
    const css = getComputedStyle(input);
    if (css.direction !== 'ltr' || !['start', 'left'].includes(css.textAlign)) return;
    stop();
    const box = input.getBoundingClientRect();
    const left = box.left + input.clientLeft + (parseFloat(css.paddingLeft) || 0);
    const right = box.left + input.clientLeft + input.clientWidth - (parseFloat(css.paddingRight) || 0);
    if (right <= left) return;
    ctx.font = css.font || [css.fontStyle, css.fontWeight, css.fontSize, css.fontFamily].join(' ');
    if ('letterSpacing' in ctx) ctx.letterSpacing = css.letterSpacing === 'normal' ? '0px' : css.letterSpacing;
    const value = input.value;
    const offsets = [0];
    if (typeof Intl.Segmenter === 'function') {
      for (const part of new Intl.Segmenter(undefined, { granularity: 'grapheme' }).segment(value)) {
        offsets.push(part.index + part.segment.length);
      }
    } else {
      for (const char of value) offsets.push(offsets[offsets.length - 1] + char.length);
    }
    const positions = offsets.map((offset) => ctx.measureText(value.slice(0, offset)).width);
    const scroll = input.scrollLeft, x = event.clientX;
    const anchor = offsets[nearest(positions, Math.max(0, Math.min(right - left, x - left)) + scroll)];
    event.preventDefault();
    input.focus({ preventScroll: true });
    input.setSelectionRange(anchor, anchor);
    input.scrollLeft = scroll;
    drag = { input, value, anchor, positions, offsets, left, right, x, scroll, time: performance.now() };
  }, { capture: true, signal });

  window.addEventListener('mousemove', (event) => {
    if (!drag) return;
    if (!(event.buttons & 1)) { stop(); return; }
    if (frame) { cancelAnimationFrame(frame); frame = 0; }
    drag.x = event.clientX;
    update(performance.now());
  }, { capture: true, signal });

  window.addEventListener('mouseup', stop, { capture: true, signal });
  window.addEventListener('blur', stop, { signal });
  root.addEventListener('focusout', stop, { signal });

  return () => { stop(); abort.abort(); };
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
  monitor: '<rect x="3.5" y="4.5" width="17" height="12.5" rx="2"/><path d="M12 17v3M8 20h8"/>',
  minus: '<path d="M5 12h14"/>',
  close: '<path d="m6 6 12 12M18 6 6 18"/>',
  menu: '<path d="M4 7h16M4 12h16M4 17h16"/>',
  play: '<path d="m8.4 5.6 9.4 6.4-9.4 6.4Z"/>',
  pause: '<path d="M8 5v14M16 5v14"/>',
  check: '<path d="m5 12.4 4.4 4.4L19 6.8"/>',
  chevron: '<path d="m9 6 6 6-6 6"/>',
  arrowUp: '<path d="M12 19V5"/><path d="m6.5 10.5 5.5-5.5 5.5 5.5"/>',
  trash: '<path d="M4 7h16"/><path d="M9.5 7V4.6h5V7"/><path d="M6.4 7l1 13.4h9.2L17.6 7"/><path d="M10 11.2v5.8M14 11.2v5.8"/>',
  clock: '<circle cx="12" cy="12" r="8.4"/><path d="M12 7.4V12l3.2 2"/>',
  search: '<circle cx="11" cy="11" r="6.4"/><path d="m16 16 4.2 4.2"/>',
  download: '<path d="M12 4v11"/><path d="m7.6 10.8 4.4 4.4 4.4-4.4"/><path d="M5 19.4h14"/>',
  shield: '<path d="M12 3 5 6v5.4c0 4.3 2.9 7.4 7 9.6 4.1-2.2 7-5.3 7-9.6V6Z"/><path d="m9 12 2.1 2.1L15.4 9.8"/>',
  filter: '<path d="M4 5.6h16l-6.2 7.2v6l-3.6 1.6v-7.6Z"/>',
  copy: '<rect x="8.2" y="8.2" width="11.6" height="11.6" rx="2.4"/><path d="M15.8 8.2V4.2H4.2v11.6h4"/>',
  alert: '<path d="M12 4 3.2 20h17.6Z"/><path d="M12 9.6v4.6M12 17.2v.2"/>',
  rotate: '<path d="M20 11.4a8 8 0 1 0-2.3 6.2"/><path d="M20 5.4v6h-6"/>',
  maximize: '<rect x="5" y="5" width="14" height="14" rx="2"/>',
  restore: '<rect x="7" y="7" width="12" height="12" rx="2"/><path d="M5 16H4V4h12v1"/>',
  drag: '<circle cx="9" cy="7" r="1"/><circle cx="15" cy="7" r="1"/><circle cx="9" cy="12" r="1"/><circle cx="15" cy="12" r="1"/><circle cx="9" cy="17" r="1"/><circle cx="15" cy="17" r="1"/>',
  bolt: '<path d="M13 2.5 4.8 13h6.4L10.5 21.5 19.2 11h-6.4Z"/>',
  calendar: '<rect x="3.5" y="5.5" width="17" height="15" rx="3"/><path d="M7.5 3.5v4M16.5 3.5v4M3.5 10h17"/>',
  calendarCheck: '<rect x="3.5" y="5.5" width="17" height="15" rx="3"/><path d="M7.5 3.5v4M16.5 3.5v4M3.5 10h17M7 14h4m-4 3h3m3-2 1.8 1.8 3-3"/>',
  logo: '<rect x="2.75" y="3.75" width="18.5" height="16.5" rx="4.2"/><path d="M3.2 8.8h17.6"/><circle cx="6.4" cy="6.3" r=".8" fill="currentColor" stroke="none"/><circle cx="9.2" cy="6.3" r=".8" fill="currentColor" stroke="none"/><path d="M7.5 12v5M12 11.4v5.6M16.5 12.8v4.2"/><circle cx="7.5" cy="14" r="1.35" fill="currentColor" stroke="none"/><circle cx="12" cy="15.2" r="1.35" fill="currentColor" stroke="none"/><circle cx="16.5" cy="13.3" r="1.35" fill="currentColor" stroke="none"/>',
  text: '<path d="M5 6.4h14"/><path d="M12 6.4v13"/><path d="M8.4 19.4h7.2"/>',
  image: '<rect x="3.2" y="4.4" width="17.6" height="15.2" rx="3.2"/><circle cx="8.6" cy="9.6" r="1.5"/><path d="m4.6 17 4.5-4.6 3.3 3.2 2.7-2.8 4.3 4.2"/>',
  note: '<path d="M6 3.6h9.2L19 7.4v13H6Z"/><path d="M15 3.8v4h4"/><path d="M9 11.4h6M9 15h6M9 18.2h4"/>',
  plus: '<path d="M12 5v14M5 12h14"/>',
  stop: '<rect x="6.4" y="6.4" width="11.2" height="11.2" rx="2"/>',
  arrow: '<path d="M5 12h13"/><path d="m13.4 6.6 5.4 5.4-5.4 5.4"/>',
  user: '<circle cx="12" cy="8.5" r="3.6"/><path d="M5.2 19.4c1.3-3.4 4-5.1 6.8-5.1s5.5 1.7 6.8 5.1"/>',
  eye: '<path d="M2.6 12s3.5-6 9.4-6 9.4 6 9.4 6-3.5 6-9.4 6-9.4-6-9.4-6Z"/><circle cx="12" cy="12" r="2.6"/>',
  eyeOff: '<path d="M3 3l18 18"/><path d="M10.6 6.2A9.8 9.8 0 0 1 12 6c5.9 0 9.4 6 9.4 6a16.8 16.8 0 0 1-3.1 3.8"/><path d="M6.4 6.6A16.5 16.5 0 0 0 2.6 12s3.5 6 9.4 6c1.5 0 2.9-.3 4.1-.9"/>'
};

/** Register host-specific or domain icons into the shared icon registry. */
function registerIcons(map) {
  if (!map || typeof map !== 'object') return AETHER_ICONS;
  for (const [name, svgBody] of Object.entries(map)) {
    if (name && typeof svgBody === 'string') AETHER_ICONS[name] = svgBody;
  }
  return AETHER_ICONS;
}

let scopedSvgSeq = 0;

/** Rewrite SVG <defs> ids and url(#...) / href="#..." references to prevent multi-instance collisions. */
function scopeSvgIds(svg, prefix = 'aether-svg') {
  if (typeof svg !== 'string' || !svg.includes('id=')) return String(svg ?? '');
  const seq = ++scopedSvgSeq;
  const ids = new Map();
  const tagged = svg.replace(/\bid="([^"]+)"/g, (match, id) => {
    const next = `${prefix}-${seq}-${id}`;
    ids.set(id, next);
    return `id="${next}"`;
  });
  if (!ids.size) return tagged;
  return tagged
    .replace(/url\(#([^)]+)\)/g, (match, id) => (ids.has(id) ? `url(#${ids.get(id)})` : match))
    .replace(/(\b(?:xlink:)?href=")#([^"]+)"/g, (match, attr, id) => (ids.has(id) ? `${attr}#${ids.get(id)}"` : match));
}

function icon(name, cls = '') {
  const body = AETHER_ICONS[name] || AETHER_ICONS.spark;
  return `<svg class="aether-ico ${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${body}</svg>`;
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
    item.innerHTML = `<span class="aether-toast-glyph">${glyph}</span><span class="aether-toast-msg">${escapeHTML(message)}</span>`;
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

// --- src/shell/confirm.js ---
/**
 * Aether UI · In-Console Confirmation Dialog
 *
 * Sculpted confirmation modal with flowing Aether Aura, keyboard Escape support,
 * backdrop dismissal, focus management, and single-active instance cleanup.
 */

function escapeConfirmHTML(value) {
  return String(value ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function createConfirmDialog(mount) {
  let activeCleanup = null;

  function confirm(message, options = {}) {
    const {
      title = '二次确认',
      eyebrow = '等待确认',
      confirmText = '确认',
      cancelText = '取消',
      tone = 'danger'
    } = options;
    if (activeCleanup) activeCleanup(false);
    const target = typeof mount === 'function' ? mount() : mount;
    if (!target) return Promise.resolve(false);

    return new Promise((resolve) => {
      const backdrop = document.createElement('div');
      backdrop.className = 'aether-confirm-backdrop';
      backdrop.setAttribute('role', 'dialog');
      backdrop.setAttribute('aria-modal', 'true');
      backdrop.setAttribute('aria-label', title);

      const confirmCls = tone === 'primary' ? 'aether-btn primary' : 'aether-btn danger';
      backdrop.innerHTML = `
        <div class="aether-confirm-dialog">
          <div class="aether-confirm-aura" aria-hidden="true">
            <div class="aether-confirm-aura-halo"><div class="aether-confirm-aura-spinner"></div></div>
            <div class="aether-confirm-aura-glow"></div>
          </div>
          <div class="aether-confirm-surface">
            <div class="aether-confirm-head">
              <span class="aether-confirm-eyebrow"><span class="aether-confirm-dot"></span>${escapeConfirmHTML(eyebrow)}</span>
              <h3 class="aether-confirm-title">${escapeConfirmHTML(title)}</h3>
            </div>
            <p class="aether-confirm-msg">${escapeConfirmHTML(message)}</p>
            <div class="aether-confirm-actions">
              <button class="aether-btn" type="button" data-aether-confirm="cancel">${escapeConfirmHTML(cancelText)}</button>
              <button class="${confirmCls}" type="button" data-aether-confirm="ok">${escapeConfirmHTML(confirmText)}</button>
            </div>
          </div>
        </div>
      `;

      const cancelBtn = backdrop.querySelector('[data-aether-confirm="cancel"]');
      const okBtn = backdrop.querySelector('[data-aether-confirm="ok"]');
      let settled = false;

      const done = (result) => {
        if (settled) return;
        settled = true;
        if (activeCleanup === done) activeCleanup = null;
        document.removeEventListener('keydown', onKey, true);
        backdrop.classList.remove('in');
        setTimeout(() => backdrop.remove(), 220);
        resolve(result);
      };

      const onKey = (e) => {
        if (e.key === 'Escape') {
          e.preventDefault();
          e.stopPropagation();
          done(false);
        }
      };

      activeCleanup = done;
      backdrop.addEventListener('click', (e) => {
        if (e.target === backdrop) done(false);
      });
      cancelBtn.onclick = () => done(false);
      okBtn.onclick = () => done(true);
      document.addEventListener('keydown', onKey, true);
      target.append(backdrop);
      requestAnimationFrame(() => {
        backdrop.classList.add('in');
        cancelBtn.focus?.();
      });
    });
  }

  confirm.destroy = () => {
    if (activeCleanup) activeCleanup(false);
  };

  return confirm;
}

// --- src/shell/scrollbar.js ---
/**
 * Aether Overlay Scrollbar
 *
 * Floating draggable scrollbar thumb with track-click jump and wheel passthrough.
 */

function installOverlayScrollbar({ consoleEl, contentEl, trackEl, thumbEl, isVisible = () => true, thumbSelector = '.aether-scrollbar-thumb', dragClass = 'is-dragging' }) {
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
    const onThumb = e.target === thumbEl || Boolean(e.target.closest?.(thumbSelector));
    let startThumbTop = thumbTop >= 0 ? thumbTop : 0;
    if (!onThumb && maxThumbTop > 0) {
      const rect = trackEl.getBoundingClientRect();
      startThumbTop = Math.max(0, Math.min(maxThumbTop, e.clientY - rect.top - th / 2));
      contentEl.scrollTop = (startThumbTop / maxThumbTop) * maxScroll;
      setThumbOffset(startThumbTop);
    }
    drag = { id: e.pointerId, startY: e.clientY, startThumbTop, maxThumbTop };
    trackEl.classList.add('dragging');
    consoleEl.classList.add(dragClass);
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
    consoleEl.classList.remove(dragClass);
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
    render: (scrollTop) => renderThumb(scrollTop),
    hide,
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

// --- src/shell/scroll-ratio.js ---
/** Synchronize relative scroll position without feedback writes below one pixel. */
function syncScrollRatio(from,to){
  if(!from||!to)return;
  const max=from.scrollHeight-from.clientHeight;
  const ratio=max>0?Math.max(0,Math.min(1,from.scrollTop/max)):1;
  const top=ratio*Math.max(0,to.scrollHeight-to.clientHeight);
  if(Math.abs(to.scrollTop-top)>1)to.scrollTop=top;
}

// --- src/shell/geometry.js ---
/**
 * Aether UI · Window geometry
 *
 * Pure resize/placement math shared by the shell and by applications that keep
 * their own window chrome (e.g. Console during its migration). Keeping this
 * function pure makes the resize contract testable without a DOM.
 */

const AETHER_WINDOW_SIZES = Object.freeze({
  large: [1180, 800],
  medium: [780, 720],
  small: [460, 760]
});

/**
 * Compute the next window box.
 *
 * @param {object} input
 * @param {'large'|'medium'|'small'} [input.layout]
 * @param {Record<string, number>} [input.layoutHeights]
 * @param {number|null} [input.left]
 * @param {number|null} [input.top]
 * @param {number|null} [input.previewWidth] live resize preview width
 * @param {number|null} [input.settledWidth] last committed resize width
 * @param {object|null} [input.resize] active drag state: edge/axis/left/right/top/bottom/centered/centerX
 * @param {{width:number,height:number}} input.viewport
 */
function computeResizeGeometry({
  layout = 'large',
  layoutHeights = {},
  left = null,
  top = null,
  previewWidth = null,
  settledWidth = null,
  resize = null,
  viewport
} = {}) {
  const vw = viewport.width;
  const vh = viewport.height;
  const [width, defaultHeight] = AETHER_WINDOW_SIZES[layout] || AETHER_WINDOW_SIZES.large;
  const height = Number(layoutHeights?.[layout]) || defaultHeight;

  let nextWidth = Math.min(previewWidth ?? settledWidth ?? width, Math.max(280, vw - 16));
  let nextHeight = Math.min(height, Math.max(160, vh - 16));
  let nextLeft = left;
  let nextTop = top;

  if (resize) {
    const maxHeight = Math.max(1, resize.edge.includes('top') ? resize.bottom - 8 : vh - resize.top - 8);
    if (resize.centered && resize.axis !== 'height') {
      const maxWidth = Math.max(1, Math.min(resize.centerX - 8, vw - resize.centerX - 8) * 2);
      nextWidth = Math.min(nextWidth, maxWidth);
      nextLeft = Math.round(resize.centerX - nextWidth / 2);
    } else {
      const maxWidth = Math.max(1, resize.edge.includes('left') ? resize.right - 8 : vw - resize.left - 8);
      nextWidth = Math.min(nextWidth, maxWidth);
      nextLeft = resize.edge.includes('left') ? resize.right - nextWidth : resize.left;
    }
    nextHeight = Math.min(nextHeight, maxHeight);
    nextTop = resize.edge.includes('top') ? resize.bottom - nextHeight : resize.top;
  }

  if (nextLeft == null) nextLeft = Math.round(Math.max(16, (vw - nextWidth) / 2));
  if (nextTop == null) nextTop = Math.round(Math.max(16, (vh - nextHeight) / 2 - 8));
  nextLeft = Math.min(Math.max(-nextWidth + 160, nextLeft), vw - 160);
  nextTop = Math.min(Math.max(0, nextTop), Math.max(8, vh - nextHeight - 8));

  return { width: nextWidth, height: nextHeight, left: nextLeft, top: nextTop };
}

/**
 * Clamp a dragged window position so at least 160px of the window stays visible
 * horizontally and the titlebar never leaves the viewport.
 */
function computeDragPosition({ left, top, width, viewport }) {
  const vw = viewport.width;
  const vh = viewport.height;
  return {
    left: Math.min(Math.max(-width + 160, left), vw - 120),
    top: Math.min(Math.max(0, top), vh - 64)
  };
}

/**
 * Keyframes for the window <-> floating-ball flight.
 * Pure math from the two rects, so hosts can reuse the exact Console motion.
 */
function computeBallTransitionFrames({ frame, ball, minimized = false, borderRadius = '24px' }) {
  const x = ball.left + ball.width / 2 - (frame.left + frame.width / 2);
  const y = ball.top + ball.height / 2 - (frame.top + frame.height / 2);
  const scale = ball.width / Math.max(frame.width, frame.height);
  const base = minimized ? 'translateX(-50%) ' : '';
  return [
    { transformOrigin: 'center', transform: `${base}translate(0, 0) scale(1)`, borderRadius, opacity: 1 },
    { transformOrigin: 'center', transform: `${base}translate(${x}px, ${y}px) scale(${scale})`, borderRadius: '50%', opacity: 0 }
  ];
}

const RESIZE_LAYOUT_THRESHOLDS = Object.freeze({
  largeToMedium: 930,
  mediumToSmall: 550,
  smallToMedium: 650,
  mediumToLarge: 1030
});

/** Hysteresis-based layout tier for a live resize width. */
function resolveResizeLayout(layout, width, thresholds = RESIZE_LAYOUT_THRESHOLDS) {
  let next = layout;
  if (next === 'large' && width < thresholds.largeToMedium) next = 'medium';
  if (next === 'medium' && width < thresholds.mediumToSmall) next = 'small';
  if (next === 'small' && width > thresholds.smallToMedium) next = 'medium';
  if (next === 'medium' && width > thresholds.mediumToLarge) next = 'large';
  return next;
}

/** Maximum width a resize may reach without losing the anchored edge. */
function computeResizeMaxWidth({ centered, edgeLeft, bounds }) {
  const { left, right, centerX, viewportWidth } = bounds;
  return centered
    ? Math.max(1, Math.min(centerX - 8, viewportWidth - centerX - 8) * 2)
    : Math.max(1, edgeLeft ? right - 8 : viewportWidth - left - 8);
}

/** Maximum height a resize may reach without losing the anchored edge. */
function computeResizeMaxHeight({ edgeTop, top, bottom, viewportHeight }) {
  return Math.max(1, edgeTop ? bottom - 8 : viewportHeight - top - 8);
}

/** Aura rectangle/radius/size for the window (or minimized island). */
function computeWindowAuraGeometry(rect, { minimized = false, portrait = false, spread = 16, scale = 1 } = {}) {
  return {
    left: rect.left,
    top: rect.top,
    width: rect.width,
    height: rect.height,
    borderRadius: minimized ? 27 : portrait ? 24 : 32,
    size: Math.ceil(Math.hypot(rect.width + spread, rect.height + spread) * scale)
  };
}

/** Whether the running aura should be visible for the given host state. */
function isWindowAuraVisible(state = {}) {
  return Boolean(
    !state.documentHidden && state.open && !state.closing &&
    state.working && !state.morphing && !state.hidden
  );
}

// --- src/components/widgets.js ---
/** Generic Aether widgets; no merchant or storage dependencies. */
/** Prefix height index: logarithmic offset lookup and row resize. */
class QueueHeightIndex {
  constructor(values){this.values=values;this.tree=new Float64Array(values.length+1);for(let i=1;i<=values.length;i++){this.tree[i]+=values[i-1];const parent=i+(i&-i);if(parent<=values.length)this.tree[parent]+=this.tree[i];}}
  prefix(count){let sum=0;for(let i=count;i>0;i-=i&-i)sum+=this.tree[i];return sum;}
  set(index,value){const delta=value-this.values[index];if(!delta)return;this.values[index]=value;for(let i=index+1;i<this.tree.length;i+=i&-i)this.tree[i]+=delta;}
  at(offset){let i=0,sum=0,step=1;while(step*2<this.tree.length)step*=2;for(;step;step=Math.floor(step/2)){const next=i+step;if(next<this.tree.length&&sum+this.tree[next]<=offset){i=next;sum+=this.tree[next];}}return Math.min(i,Math.max(0,this.values.length-1));}
}
function createVirtualQueue(container, {
  rowHeight=36, estimatedRowHeight=48, threshold=100, overscan=6,
  key=item=>item.id, render=(row,item)=>{row.textContent=String(item.label??item.id);}
}={}) {
  let items=[], rows=new Map(), indices=new Map(), frame=0, disposed=false;
  const auto=rowHeight==='auto',variable=auto||typeof rowHeight==='function';
  const validHeight=value=>Number.isFinite(value)&&value>0?value:48;
  const fixed=validHeight(rowHeight),estimate=validHeight(estimatedRowHeight);
  const heightOf=(item)=>auto?estimate:validHeight(typeof rowHeight==='function'?rowHeight(item):rowHeight);
  let heights=new QueueHeightIndex([]);
  const top=document.createElement('div'), bottom=document.createElement('div');
  top.setAttribute('aria-hidden','true'); bottom.setAttribute('aria-hidden','true');
  container.classList.add('aether-virtual-queue');container.replaceChildren(top,bottom);
  const offset=index=>variable?heights.prefix(index):index*fixed;
  const indexAt=value=>variable?heights.at(value):Math.min(Math.max(0,items.length-1),Math.floor(value/fixed));
  const rowIds=new WeakMap();
  const schedule=()=>{if(!frame&&!disposed)frame=requestAnimationFrame(sync);};
  const measure=auto&&typeof ResizeObserver==='function'?new ResizeObserver(entries=>{
    if(disposed||!items.length)return;
    const anchor=indexAt(container.scrollTop),inset=container.scrollTop-offset(anchor);
    let changed=false;
    for(const entry of entries){
      const id=rowIds.get(entry.target),index=indices.get(id);
      if(index===undefined||rows.get(id)?.row!==entry.target)continue;
      const actual=entry.borderBoxSize?.[0]?.blockSize??entry.target.getBoundingClientRect().height;
      if(actual>0&&Math.abs(actual-heights.values[index])>.5){heights.set(index,actual);changed=true;}
    }
    if(changed){const next=offset(anchor)+Math.min(inset,Math.max(0,heights.values[anchor]-1));sync();container.scrollTop=next;schedule();}
  }):null;
  function sync(){
    if(frame){cancelAnimationFrame(frame);frame=0;}if(disposed)return;
    const virtual=items.length>threshold;
    const start=virtual?Math.max(0,indexAt(container.scrollTop)-overscan):0;
    const end=virtual?Math.min(items.length,indexAt(container.scrollTop+(container.clientHeight||180))+1+overscan):items.length;
    const keep=new Set();let cursor=top;
    for(let i=start;i<end;i++){
      const item=items[i],id=key(item);keep.add(id);let entry=rows.get(id);
      if(!entry){const row=document.createElement('div');row.className='aether-queue-row';entry={row};rows.set(id,entry);rowIds.set(row,id);if(auto){row.style.height='auto';row.style.minHeight='1px';row.classList.add('aether-queue-row-auto');measure?.observe(row);}}
      if(!auto)entry.row.style.height=(variable?heights.values[i]:fixed)+'px';
      if(entry.item!==item){render(entry.row,item);entry.item=item;}
      if(cursor.nextSibling!==entry.row)cursor.after(entry.row);cursor=entry.row;
    }
    for(const [id,entry] of rows)if(!keep.has(id)){measure?.unobserve(entry.row);entry.row.remove();rows.delete(id);}
    top.style.height=offset(start)+'px';bottom.style.height=(offset(items.length)-offset(end))+'px';
  }
  container.addEventListener('scroll',schedule,{passive:true});
  const observer=typeof ResizeObserver!=='undefined'?new ResizeObserver(schedule):null;observer?.observe(container);
  return {
    setItems(next){if(disposed)return;const oldIndices=indices,oldHeights=heights;items=[...next];indices=new Map(items.map((item,index)=>[key(item),index]));if(variable)heights=new QueueHeightIndex(items.map(item=>auto?(oldHeights.values[oldIndices.get(key(item))]??estimate):heightOf(item)));const wanted=Math.min(container.scrollTop,Math.max(0,offset(items.length)-container.clientHeight));sync();if(Math.abs(container.scrollTop-wanted)>.5){container.scrollTop=wanted;sync();}},
    update(id,patch){const index=indices.get(id);if(index===undefined||disposed)return;const item={...items[index],...patch},nextId=key(item);if(nextId!==id){indices.delete(id);indices.set(nextId,index);}items[index]=item;const anchor=indexAt(container.scrollTop),inset=container.scrollTop-offset(anchor);const before=offset(items.length);if(variable&&!auto)heights.set(index,heightOf(item));if(before!==offset(items.length)){sync();container.scrollTop=offset(anchor)+Math.max(0,Math.min(inset,heights.values[anchor]-1));schedule();}else if(rows.has(id)||rows.has(nextId))sync();},
    sync,get size(){return items.length;},get mounted(){return rows.size;},get totalHeight(){return offset(items.length);},
    destroy(){disposed=true;cancelAnimationFrame(frame);observer?.disconnect();measure?.disconnect();container.removeEventListener('scroll',schedule);rows.clear();indices.clear();items=[];heights=new QueueHeightIndex([]);container.replaceChildren();}
  };
}

function createIncrementalLog(container,{limit=500}={}){
  container.classList.add('aether-incremental-log');container.setAttribute('role','log');
  const follow=()=>container.scrollHeight-container.clientHeight-container.scrollTop<24;
  return {append(message,type='info'){const atBottom=follow();const row=document.createElement('div');row.className='aether-log-row';row.dataset.level=type;row.textContent=String(message);container.append(row);while(container.children.length>limit)container.firstElementChild.remove();if(atBottom)container.scrollTop=container.scrollHeight;},bottom(){container.scrollTop=container.scrollHeight;},clear(){container.replaceChildren();},destroy(){container.replaceChildren();}};
}

/** Fixed popup geometry, shared by date, time and fused date-time pickers. */
function computePopupPosition(anchor,{width,height,viewportWidth,viewportHeight,gutter=8,gap=6}){
  const w=Math.min(width,Math.max(1,viewportWidth-gutter*2));
  const below=viewportHeight-anchor.bottom-gap-gutter;
  const above=anchor.top-gap-gutter;
  const preferred=below<height&&above>below?anchor.top-gap-height:anchor.bottom+gap;
  return {width:w,left:Math.max(gutter,Math.min(anchor.left,viewportWidth-w-gutter)),top:Math.max(gutter,Math.min(preferred,viewportHeight-height-gutter))};
}
const popupRootBindings=new WeakMap();
function previewPopupPlacement(trigger,panel,estimatedHeight){
  if(!trigger.isConnected)return;
  const anchor=trigger.getBoundingClientRect();
  const below=window.innerHeight-anchor.bottom-14,above=anchor.top-14;
  panel.dataset.placement=below<estimatedHeight&&above>below?'top':'bottom';
}
function positionAnchoredPopup(trigger,panel,width){
  if(panel.hidden||!trigger.isConnected)return;
  popupRootBindings.get(panel)?.();
  const vw=window.innerWidth,vh=window.innerHeight;
  panel.style.width=Math.min(width,Math.max(1,vw-16))+'px';
  const anchor=trigger.getBoundingClientRect();
  const result=computePopupPosition(anchor,{width,height:panel.offsetHeight,viewportWidth:vw,viewportHeight:vh});
  panel.dataset.placement=result.top<anchor.top?'top':'bottom';
  panel.style.left=result.left+'px';panel.style.top=result.top+'px';
}
function trackAnchoredPopup(container,trigger,panel,position,close,signal){
  let frame=0;
  const schedule=event=>{
    if(panel.hidden||event?.composedPath?.().includes(panel)||frame)return;
    frame=requestAnimationFrame(()=>{
      frame=0;if(panel.hidden)return;
      if(!trigger.isConnected){close();return;}
      const rect=trigger.getBoundingClientRect();
      const stage=trigger.closest('.aether-content, .content');
      const bounds=stage?.getBoundingClientRect()||{top:0,left:0,right:window.innerWidth,bottom:window.innerHeight};
      if(rect.bottom<=Math.max(0,bounds.top)||rect.top>=Math.min(window.innerHeight,bounds.bottom)||rect.right<=Math.max(0,bounds.left)||rect.left>=Math.min(window.innerWidth,bounds.right)){close();return;}
      position();
    });
  };
  let root=null;
  const bindRoot=()=>{const next=container.getRootNode();if(next===root)return;root?.removeEventListener('scroll',schedule,true);root=next;root.addEventListener('scroll',schedule,{capture:true,passive:true,signal});};
  popupRootBindings.set(panel,bindRoot);bindRoot();
  window.addEventListener('scroll',schedule,{capture:true,passive:true,signal});
  window.addEventListener('resize',schedule,{signal});
  window.visualViewport?.addEventListener('resize',schedule,{signal});
  signal.addEventListener('abort',()=>{cancelAnimationFrame(frame);popupRootBindings.delete(panel);},{once:true});
}
function todayInTimeZone(timeZone){
  const opts={year:'numeric',month:'2-digit',day:'2-digit'};
  if(timeZone)opts.timeZone=timeZone;
  try{return new Intl.DateTimeFormat('sv-SE',opts).format(new Date());}
  catch{return new Intl.DateTimeFormat('sv-SE',{year:'numeric',month:'2-digit',day:'2-digit'}).format(new Date());}
}
/** Aether calendar: Monday-first single-month and two-month range picker (inline or popup). */
function createDateRangePicker(container,{start='',end='',single=false,popup=false,min='',max='',timeZone='',onChange=()=>{}}={}){
  const abort=new AbortController(),signal=abort.signal;
  const panel=document.createElement('div'),header=document.createElement('div'),body=document.createElement('div'),result=document.createElement('div');
  const trigger=document.createElement('button');
  container.classList.add('aether-calendar');
  panel.className='aether-calendar-panel';panel.dataset.aetherNoSpring='1';header.className='aether-calendar-head';body.className='aether-calendar-body';result.className='aether-calendar-result';
  trigger.type='button';trigger.className='aether-input aether-calendar-trigger';trigger.dataset.aetherNoSpring='1';trigger.setAttribute('aria-haspopup','dialog');trigger.setAttribute('aria-expanded','false');
  panel.append(header,body,result);
  const parse=day=>new Date(day+'T00:00:00Z'),iso=d=>d.toISOString().slice(0,10);
  const shift=(day,n)=>iso(new Date(parse(day).getTime()+n*86400000));
  const monthAt=(day,n=0)=>{const d=parse(day);return iso(new Date(Date.UTC(d.getUTCFullYear(),d.getUTCMonth()+n,1)));};
  const today=todayInTimeZone(timeZone);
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
  function position(){
    if(!popup)return;
    const width=Math.min(single?300:530,Math.max(1,window.innerWidth-16));
    panel.dataset.layout=!single&&width<420?'stack':'dual';
    positionAnchoredPopup(trigger,panel,single?300:530);
  }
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
  function open(){if(!popup||!panel.hidden)return;cursor=monthAt(start||min||today);previewPopupPlacement(trigger,panel,330);panel.hidden=false;if(topLayer)panel.showPopover();trigger.setAttribute('aria-expanded','true');draw();}
  function scheduleClose(){clearTimeout(closeTimer);closeTimer=setTimeout(()=>{if(!first&&!panel.matches(':hover')&&!trigger.matches(':hover')&&!panel.contains(container.getRootNode().activeElement))close();},320);}
  if(popup){
    trigger.onclick=()=>{if(panel.hidden){open();panel.querySelector('button:not(:disabled)')?.focus();}else close();};
    trigger.onpointerenter=()=>clearTimeout(closeTimer);
    trigger.onpointerleave=scheduleClose;
    panel.onpointerenter=()=>clearTimeout(closeTimer);
    panel.onpointerleave=scheduleClose;
    document.addEventListener('pointerdown',e=>{if(!e.composedPath().includes(container))close();},{capture:true,signal});
    container.getRootNode().addEventListener('keydown',e=>{if(e.key==='Escape'&&!panel.hidden){close();trigger.focus();}},{signal});
    trackAnchoredPopup(container,trigger,panel,position,close,signal);
    document.addEventListener('visibilitychange',()=>{if(document.hidden)close();},{signal});
  }else body.onpointerleave=()=>paint();
  display();draw();
  return {get value(){return {start,end};},get pending(){return !!first;},setSideContent,open,close,restore(value){start=value.start||'';end=value.end||'';first='';cursor=monthAt(start||min||today);display();draw();},destroy(){close();abort.abort();container.replaceChildren();}};
}
/** Shared clock: one trigger and 2/3-column panel with optional minuteStep and min/max bounds. */
function createTimePicker(container,{value='00:00',seconds=value.split(':').length===3,inline=false,minuteStep=1,minTime='',maxTime='',onChange=()=>{}}={}){
  const abort=new AbortController(), signal=abort.signal;
  const step=Number.isInteger(minuteStep)&&minuteStep>=1&&minuteStep<=60?minuteStep:1;
  const toSecs=t=>{if(!t)return null;const p=String(t).split(':').map(n=>Number(n));if(p.some(n=>!Number.isFinite(n)))return null;return Math.max(0,Math.min(86399,(p[0]||0)*3600+(p[1]||0)*60+(p[2]||0)));};
  const normalize=v=>[23,59,59].slice(0,seconds?3:2).map((max,i)=>{
    let n=Math.max(0,Math.min(max,Math.trunc(Number(String(v).split(':')[i]))||0));
    if(i===1&&step>1)n=Math.floor(n/step)*step;
    return String(n).padStart(2,'0');
  }).join(':');
  value=normalize(value);
  let minS=toSecs(minTime),maxS=toSecs(maxTime);
  container.classList.add('aether-clock');
  const trigger=document.createElement('button'),panel=document.createElement('div');
  trigger.type='button';trigger.className='aether-input aether-clock-trigger';trigger.dataset.aetherNoSpring='1';trigger.setAttribute('aria-haspopup','dialog');
  panel.className='aether-calendar-panel aether-clock-panel'+(inline?'':' is-popup');panel.dataset.aetherNoSpring='1';panel.hidden=true;panel.setAttribute('role','dialog');panel.setAttribute('aria-label','选择时间');
  const topLayer=!inline&&typeof panel.showPopover==='function';if(topLayer)panel.popover='manual';
  const columns=document.createElement('div');columns.className='aether-clock-columns';
  const lists=[];
  for(const [i,max] of [23,59,59].slice(0,seconds?3:2).entries()){
    const col=document.createElement('div'),label=document.createElement('span'),list=document.createElement('div');
    label.textContent=['时','分','秒'][i];list.className='aether-clock-list';list.setAttribute('aria-label',label.textContent);
    const inc=i===1?step:1;
    for(let n=0;n<=max;n+=inc){const b=document.createElement('button');b.type='button';b.textContent=String(n).padStart(2,'0');b.dataset.unit=String(n);b.onclick=()=>{if(b.disabled)return;const parts=value.split(':');parts[i]=b.textContent;value=parts.join(':');paint();onChange(value);};list.append(b);}
    col.append(label,list);columns.append(col);lists.push(list);
  }
  const done=document.createElement('button');done.type='button';done.className='aether-btn sm primary';done.textContent='确定';done.onclick=()=>{close();trigger.focus();};
  panel.append(columns,done);container.replaceChildren(trigger,panel);
  if(inline){panel.classList.add("is-inline");container.replaceChildren(panel);panel.hidden=false;done.hidden=true;}
  function paint(){
    const parts=value.split(':').map(n=>Number(n)||0);
    const [curH,curM]=parts;
    trigger.textContent=value;
    lists.forEach((list,i)=>Array.from(list.children).forEach(b=>{
      const n=Number(b.dataset.unit);
      b.setAttribute('aria-pressed',String(b.textContent===value.split(':')[i]));
      let blocked=false;
      if(minS!==null||maxS!==null){
        if(i===0)blocked=(minS!==null&&n*3600+3599<minS)||(maxS!==null&&n*3600>maxS);
        else if(i===1)blocked=(minS!==null&&curH*3600+n*60+59<minS)||(maxS!==null&&curH*3600+n*60>maxS);
        else blocked=(minS!==null&&curH*3600+curM*60+n<minS)||(maxS!==null&&curH*3600+curM*60+n>maxS);
      }
      b.disabled=blocked;
    }));
  }
  function setBounds(next={}){
    if('minTime' in next)minS=toSecs(next.minTime);
    if('maxTime' in next)maxS=toSecs(next.maxTime);
    paint();
  }
  function position(){if(!inline)positionAnchoredPopup(trigger,panel,seconds?288:230);}
  let closeTimer;
  function open(){clearTimeout(closeTimer);if(!panel.hidden)return;if(!inline)previewPopupPlacement(trigger,panel,290);panel.hidden=false;if(topLayer)panel.showPopover();trigger.setAttribute('aria-expanded','true');position();lists.forEach(list=>{const active=list.querySelector('[aria-pressed="true"]');if(active)list.scrollTop=active.offsetTop-list.clientHeight/2+active.offsetHeight/2;});}
  function close(){clearTimeout(closeTimer);if(inline)return;if(topLayer&&panel.matches(':popover-open'))panel.hidePopover();panel.hidden=true;trigger.setAttribute('aria-expanded','false');}
  function scheduleClose(){clearTimeout(closeTimer);closeTimer=setTimeout(()=>{if(!panel.hidden&&!panel.matches(':hover')&&!trigger.matches(':hover'))close();},260);}
  trigger.onclick=()=>panel.hidden?open():close();
  if(!inline){
    trigger.onpointerenter=()=>clearTimeout(closeTimer);
    trigger.onpointerleave=scheduleClose;
    panel.onpointerenter=()=>clearTimeout(closeTimer);
    panel.onpointerleave=scheduleClose;
  }
  document.addEventListener('pointerdown',e=>{if(!e.composedPath().includes(container))close();},{capture:true,signal});
  container.getRootNode().addEventListener('keydown',e=>{if(e.key==='Escape'&&!panel.hidden){close();trigger.focus();}},{signal});
  if(!inline)trackAnchoredPopup(container,trigger,panel,position,close,signal);
  document.addEventListener('visibilitychange',()=>{if(document.hidden)close();},{signal});
  if(!inline)close();paint();
  return {get value(){return value;},open,close,setBounds,restore(v){value=normalize(v);paint();},destroy(){close();abort.abort();container.replaceChildren();}};
}
/** Date and clock share one outer frame, reusing the individual pickers. */
function createDateTimePicker(container,{date='',time='00:00:00',seconds=true,minuteStep=1,min='',max='',minTime='',maxTime='',timeZone='',onChange=()=>{}}={}){
  container.classList.add('aether-datetime');
  const day=document.createElement('div'),clock=document.createElement('div');container.replaceChildren(day,clock);
  const emit=()=>onChange({date:calendar.value.start,time:picker.value});
  const calendar=createDateRangePicker(day,{start:date,end:date,single:true,popup:true,min,max,timeZone,onChange:emit});
  const picker=createTimePicker(clock,{value:time,seconds,minuteStep,minTime,maxTime,onChange:emit});
  return {get value(){return {date:calendar.value.start,time:picker.value};},restore(v){calendar.restore({start:v.date,end:v.date});picker.restore(v.time);},destroy(){calendar.destroy();picker.destroy();container.replaceChildren();}};
}
/** One fused range popup, with a shared calendar and start/end clock panes. */
function createDateTimeRangePicker(container,{startDate='',endDate='',startTime='',endTime='',seconds=true,minuteStep=1,min='',max='',timeZone='',onChange=()=>{}}={}){
  const abort=new AbortController(),signal=abort.signal;
  const fallbackStart=seconds?'00:00:00':'00:00';
  const fallbackEnd=seconds?'23:59:59':'23:59';
  const normalizeTime=(t,fallback)=>{
    const raw=String(t||fallback);
    const parts=raw.split(':').map(n=>String(Math.max(0,Math.trunc(Number(n))||0)).padStart(2,'0'));
    return seconds?[parts[0]||'00',parts[1]||'00',parts[2]||'00'].join(':'):[parts[0]||'00',parts[1]||'00'].join(':');
  };
  let committed={startDate,endDate,startTime:normalizeTime(startTime,fallbackStart),endTime:normalizeTime(endTime,fallbackEnd)},draft={...committed},side='';
  const trigger=document.createElement('button'),panel=document.createElement('div'),dateHost=document.createElement('div'),timeHost=document.createElement('div'),foot=document.createElement('div'),error=document.createElement('div');
  container.classList.add('aether-calendar','aether-datetime-range');
  trigger.type='button';trigger.className='aether-input aether-calendar-trigger';trigger.dataset.aetherNoSpring='1';trigger.setAttribute('aria-haspopup','dialog');
  panel.className='aether-calendar-panel aether-fused-panel is-popup';panel.dataset.aetherNoSpring='1';panel.hidden=true;panel.setAttribute('role','dialog');panel.setAttribute('aria-label','选择日期时间范围');
  const topLayer=typeof panel.showPopover==='function';if(topLayer)panel.popover='manual';
  foot.className='aether-fused-preview';error.className='aether-fused-error';error.setAttribute('role','alert');
  const calendar=createDateRangePicker(dateHost,{start:startDate,end:endDate,min,max,timeZone,onChange:({start,end})=>{draft.startDate=start;draft.endDate=end;paint();}});
  timeHost.classList.add('aether-fused-clock-side');
  const clock=createTimePicker(timeHost,{value:committed.startTime,seconds,minuteStep,inline:true,onChange:v=>{draft[side+'Time']=v;paint();}});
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
  function paint(){trigger.textContent=committed.startDate?committed.startDate+' '+committed.startTime+' ～ '+committed.endDate+' '+committed.endTime:'开始日期时间 —— 结束日期时间';for(const {key,type,b} of buttons){b.textContent=draft[key+type]||(type==='Date'?'选择日期':fallbackStart);b.setAttribute('aria-pressed',String(type==='Time'?side===key:side!==key));}error.textContent='';}
  function position(){positionAnchoredPopup(trigger,panel,550);}
  function open(){if(!panel.hidden)return;draft={...committed};side='';calendar.setSideContent(0,null);calendar.restore({start:draft.startDate,end:draft.endDate});previewPopupPlacement(trigger,panel,430);panel.hidden=false;if(topLayer)panel.showPopover();trigger.setAttribute('aria-expanded','true');paint();position();}
  function close(){if(topLayer&&panel.matches(':popover-open'))panel.hidePopover();panel.hidden=true;trigger.setAttribute('aria-expanded','false');paint();}
  trigger.onclick=()=>panel.hidden?open():close();
  document.addEventListener('pointerdown',e=>{if(!e.composedPath().includes(container))close();},{capture:true,signal});
  container.getRootNode().addEventListener('keydown',e=>{if(e.key==='Escape'&&!panel.hidden){close();trigger.focus();}},{signal});
  trackAnchoredPopup(container,trigger,panel,position,close,signal);
  document.addEventListener('visibilitychange',()=>{if(document.hidden)close();},{signal});
  close();
  return {get value(){return {...committed};},open,close,restore(v){committed={...committed,...v,startTime:normalizeTime(v?.startTime??committed.startTime,fallbackStart),endTime:normalizeTime(v?.endTime??committed.endTime,fallbackEnd)};draft={...committed};close();},destroy(){close();abort.abort();calendar.destroy();clock.destroy();container.replaceChildren();}};
}
/** One continuous physical thumb, including unequal option widths and rapid retargeting. */
function createSegmentedControl(container,options,{value=options[0]?.value,onChange=()=>{},hoverPreview=true}={}){
  container.classList.add('aether-segment','has-slider');const buttons=[];
  const slider=document.createElement('span');slider.className='aether-segment-slider';slider.setAttribute('aria-hidden','true');
  const preview=document.createElement('span');preview.className='aether-segment-preview';preview.setAttribute('aria-hidden','true');
  let initialized=false,disposed=false,hovered=null;
  function position(el,b){el.style.width=b.offsetWidth+'px';el.style.height=b.offsetHeight+'px';el.style.transform='translate3d('+b.offsetLeft+'px,'+b.offsetTop+'px,0)';}
  function syncPreview(){const b=hovered;preview.classList.toggle('visible',!!b&&!b.classList.contains('active'));if(b)position(preview,b);}
  function sync(){
    const b=buttons.find(([,o])=>o.value===value)?.[0];
    if(!b||!b.offsetWidth)return;
    slider.style.width=b.offsetWidth+'px';slider.style.height=b.offsetHeight+'px';
    slider.style.transform='translate3d('+b.offsetLeft+'px,'+b.offsetTop+'px,0)';
    if(!initialized){initialized=true;slider.getBoundingClientRect();container.classList.add('slider-ready');}syncPreview();
  }
  function select(next){if(disposed||!options.some(o=>o.value===next))return;value=next;buttons.forEach(([b,o])=>{b.classList.toggle('active',o.value===value);b.setAttribute('aria-pressed',String(o.value===value));});sync();}
  container.replaceChildren(preview,slider);
  for(const option of options){const b=document.createElement('button');b.type='button';b.className='aether-segment-btn';b.textContent=option.label;b.addEventListener('click',()=>{select(option.value);onChange(value);});if(hoverPreview){b.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse'&&matchMedia('(hover: hover) and (pointer: fine)').matches){hovered=b;syncPreview();}});b.addEventListener('pointerleave',()=>{if(hovered===b){hovered=null;syncPreview();}});}buttons.push([b,option]);container.append(b);}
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
  for(const [k,label] of actions){const b=document.createElement('button');b.type='button';b.className='aether-btn'+(k==='start'?' primary':'');b.textContent=label;b.dataset.action=k;b.addEventListener('click',()=>onAction(k));buttons.set(k,b);container.append(b);}
  setState(state);return {setState,get state(){return state;},destroy(){container.replaceChildren();}};
}

// --- src/components/primitives.js ---
/** Aether UI primitives. Values and callbacks belong to the application. */
function createRadioCards(container, options, {value, onChange=()=>{}}={}) {
  const name='aether-radio-'+Math.random().toString(36).slice(2);
  const inputs=options.map(option=>{
    const label=document.createElement('label');label.className='aether-radio-card';
    const input=document.createElement('input');input.type='radio';input.name=name;input.disabled=!!option.disabled;
    const text=document.createElement('span');text.textContent=option.label;
    input.onchange=()=>{if(input.checked){value=option.value;onChange(value);}};
    label.append(input,text);return {input,label,option};
  });
  function select(next){value=next;inputs.forEach(({input,option})=>input.checked=Object.is(option.value,next));}
  container.replaceChildren(...inputs.map(x=>x.label));select(value);
  return {select,get value(){return value;},destroy(){container.replaceChildren();}};
}

function createStepper(container,{value=0,min=0,max=Infinity,step=1,onChange=()=>{}}={}){
  const input=document.createElement('input');input.type='number';input.className='aether-input';input.min=min;if(Number.isFinite(max))input.max=max;input.step=step;input.setAttribute('aria-label','数值');
  const button=(label,delta)=>{const el=document.createElement('button');el.type='button';el.className='aether-btn';el.textContent=label;el.onclick=()=>commit(value+delta);return el;};
  function select(next){value=Math.max(min,Math.min(max,Number.isFinite(next)?next:min));input.value=String(value);}
  function commit(next){select(next);onChange(value);}
  input.onchange=()=>commit(input.valueAsNumber);container.classList.add('aether-stepper');container.replaceChildren(button('−',-step),input,button('+',step));select(value);
  return {select,get value(){return value;},destroy(){container.replaceChildren();}};
}

function createTagEditor(container,{values=[],onChange=()=>{}}={}){
  let tags=[...values];const input=document.createElement('input');input.className='aether-input';input.placeholder='添加标签';
  const add=document.createElement('button');add.type='button';add.className='aether-btn';add.textContent='添加';
  const list=document.createElement('div');list.className='aether-tag-editor';
  function render(){list.replaceChildren(...tags.map((tag)=>{const el=document.createElement('span');el.className='aether-tag';el.textContent=tag;const remove=document.createElement('button');remove.type='button';remove.className='aether-btn tiny';remove.textContent='×';remove.setAttribute('aria-label','移除 '+tag);remove.onclick=()=>{if(el.dataset.removing==='1')return;el.dataset.removing='1';const finish=()=>{const idx=Array.from(list.children).indexOf(el);if(idx<0)return;resizeConditionalContent(list,()=>{tags.splice(idx,1);render();});onChange([...tags]);};animateRowFold(el,false,finish);};el.append(remove);return el;}));}
  function append(){const tag=input.value.trim();if(!tag||tags.includes(tag))return;input.value='';resizeConditionalContent(list,()=>{tags.push(tag);render();});const added=list.lastElementChild;if(added)animateRowFold(added,true);onChange([...tags]);}
  input.onkeydown=e=>{if(e.key==='Enter'){e.preventDefault();append();}};add.onclick=append;container.replaceChildren(list,input,add);render();
  return {get value(){return [...tags];},restore(next){tags=[...next];render();},destroy(){container.replaceChildren();}};
}

function createSearchBox(container,{value='',placeholder='搜索',onChange=()=>{}}={}){
  const input=document.createElement('input');input.type='search';input.className='aether-input';input.placeholder=placeholder;input.setAttribute('aria-label',placeholder);input.value=value;
  const clear=document.createElement('button');clear.type='button';clear.className='aether-btn';clear.textContent='清空';input.oninput=()=>onChange(input.value);clear.onclick=()=>{input.value='';onChange('');input.focus();};
  container.classList.add('aether-search-box');container.replaceChildren(input,clear);return {get value(){return input.value;},restore(next){input.value=next;},destroy(){container.replaceChildren();}};
}

/** Shared pointer and keyboard reorder behavior; drag anywhere except interactive controls, commit on release. */
const REORDER_INTERACTIVE_SELECTOR = 'input, textarea, select, button:not(:disabled):not([data-aether-drag-handle]), a[href], [contenteditable="true"], [contenteditable=""]';
function installReorderHandles(container,move){
  const abort=new AbortController(),signal=abort.signal;
  let drag=null;
  const children=()=>[...container.children];
  const clearIndicator=()=>{
    if(!drag?.target)return;
    drag.target.classList.remove('aether-sort-target','aether-sort-before','aether-sort-after');
  };
  const clear=()=>{if(!drag)return;drag.row.classList.remove('aether-sort-dragging');clearIndicator();drag=null;};
  const targetAt=(x,y)=>{
    let nearest=null,distance=Infinity;
    for(const row of children()){
      const r=row.getBoundingClientRect();
      if(x<r.left||x>r.right||y<r.top||y>r.bottom)continue;
      const d=Math.hypot(x-(r.left+r.right)/2,y-(r.top+r.bottom)/2);
      if(d<distance){nearest=row;distance=d;}
    }
    return nearest;
  };
  container.addEventListener('pointerdown',e=>{
    if(e.button!==0||drag)return;
    const row=children().find(node=>node.contains(e.target));if(!row)return;
    const interactive=e.target.closest?.(REORDER_INTERACTIVE_SELECTOR);
    if(interactive&&row.contains(interactive))return;
    const captureTarget=e.target.closest?.('[data-aether-drag-handle]')||row;
    drag={row,captureTarget,id:e.pointerId,x:e.clientX,y:e.clientY,target:null,before:true,moved:false};
    captureTarget.setPointerCapture?.(e.pointerId);
  },{signal});
  container.addEventListener('pointermove',e=>{
    if(!drag||drag.id!==e.pointerId)return;
    if(!drag.moved&&Math.hypot(e.clientX-drag.x,e.clientY-drag.y)<5)return;
    drag.moved=true;drag.row.classList.add('aether-sort-dragging');
    const target=targetAt(e.clientX,e.clientY);
    if(!target||target===drag.row){clearIndicator();drag.target=null;return;}
    const r=target.getBoundingClientRect();
    const before=e.clientY<r.top+r.height/2;
    if(target!==drag.target||before!==drag.before){
      clearIndicator();
      drag.target=target;drag.before=before;
      target.classList.add('aether-sort-target',before?'aether-sort-before':'aether-sort-after');
    }
  },{signal});
  container.addEventListener('pointerup',e=>{
    if(!drag||drag.id!==e.pointerId)return;
    const rows=children(),from=rows.indexOf(drag.row),targetIdx=rows.indexOf(drag.target),before=drag.before,moved=drag.moved;
    clear();
    if(moved&&from>=0&&targetIdx>=0&&from!==targetIdx){
      let to=before?targetIdx:targetIdx+1;
      if(from<to)to--;
      if(from!==to)move(from,to);
    }
  },{signal});
  for(const type of ['pointercancel','lostpointercapture'])container.addEventListener(type,clear,{signal});
  container.addEventListener('keydown',e=>{
    const handle=e.target.closest?.('[data-aether-drag-handle]');if(!handle)return;
    const delta={ArrowUp:-1,ArrowLeft:-1,ArrowDown:1,ArrowRight:1}[e.key];if(!delta)return;
    const rows=children(),from=rows.findIndex(node=>node.contains(handle));if(from<0)return;
    e.preventDefault();move(from,from+delta);handle.focus();
  },{signal});
  return ()=>{clear();abort.abort();};
}
function makeReorderHandle(){
  const handle=document.createElement('button');handle.type='button';handle.className='aether-btn tiny aether-sort-handle';handle.dataset.aetherDragHandle='';handle.textContent='⋮⋮';handle.setAttribute('aria-label','拖动排序，或使用方向键');return handle;
}
function moveReorderRows(container,values,from,to,after=()=>{}){
  if(!Number.isInteger(from)||!Number.isInteger(to)||from===to||from<0||to<0||from>=values.length||to>=values.length)return false;
  const [item]=values.splice(from,1);values.splice(to,0,item);
  animateReorder(container,()=>{
    const rows=[...container.children],row=rows[from];
    if(from<to)rows[to].after(row);else rows[to].before(row);
    after();
  });
  return true;
}
function createSortableList(container,{items=[],render=(el,item)=>{el.textContent=String(item);},onChange=()=>{},draggable=true}={}){
  container.classList.add('aether-sortable-list');
  let values=[...items];
  const refresh=()=>[...container.children].forEach((node,index)=>node.querySelectorAll('button[data-aether-sort]').forEach(b=>{const d=Number(b.dataset.aetherSort);b.disabled=index+d<0||index+d>=values.length;b.onclick=()=>move(index,index+d);}));
  function move(from,to){if(moveReorderRows(container,values,from,to,refresh))onChange([...values]);}
  function paint(){container.replaceChildren(...values.map((item)=>{const row=document.createElement('div');row.className='aether-row';const body=document.createElement('div');body.style.flex='1';render(body,item);if(draggable)row.append(makeReorderHandle());row.append(body);for(const d of [-1,1]){const b=document.createElement('button');b.type='button';b.className='aether-btn tiny';b.textContent=d<0?'↑':'↓';b.dataset.aetherSort=String(d);b.setAttribute('aria-label',d<0?'上移':'下移');row.append(b);}return row;}));refresh();}
  const cleanup=draggable?installReorderHandles(container,move):()=>{};
  paint();return {move,get value(){return [...values];},restore(next){values=[...next];paint();},destroy(){cleanup();container.replaceChildren();}};
}

function createFloatingActions(container,{actions=[],onAction=()=>{}}={}){
  const panel=document.createElement('div');panel.className='aether-floating-actions';
  const handle=document.createElement('button');handle.type='button';handle.className='aether-btn tiny aether-float-handle';handle.textContent='⋮⋮';handle.setAttribute('aria-label','移动操作区（方向键或拖动）');
  const buttons=new Map();const abort=new AbortController(),signal=abort.signal;
  panel.append(handle);container.append(panel);
  for(const action of actions){const b=document.createElement('button');b.type='button';b.className='aether-btn '+(action.variant||'');b.textContent=action.label;b.onclick=()=>onAction(action.id);buttons.set(action.id,b);panel.append(b);}
  function position(x,y){panel.style.right='auto';panel.style.bottom='auto';panel.style.left=Math.max(0,Math.min(x,container.clientWidth-panel.offsetWidth))+'px';panel.style.top=Math.max(0,Math.min(y,container.clientHeight-panel.offsetHeight))+'px';}
  let drag;
  handle.addEventListener('pointerdown',e=>{if(e.button!==0)return;drag={x:e.clientX,y:e.clientY,left:panel.offsetLeft,top:panel.offsetTop};handle.setPointerCapture(e.pointerId);},{signal});
  handle.addEventListener('pointermove',e=>{if(!drag)return;const dx=e.clientX-drag.x,dy=e.clientY-drag.y;if(Math.hypot(dx,dy)>=5||drag.moved){drag.moved=true;position(drag.left+dx,drag.top+dy);}},{signal});
  for(const type of ['pointerup','pointercancel','lostpointercapture'])handle.addEventListener(type,()=>drag=null,{signal});
  handle.addEventListener('keydown',e=>{const d={ArrowLeft:[-10,0],ArrowRight:[10,0],ArrowUp:[0,-10],ArrowDown:[0,10]}[e.key];if(d){e.preventDefault();position(panel.offsetLeft+d[0],panel.offsetTop+d[1]);}},{signal});
  const observer=typeof ResizeObserver==='function'?new ResizeObserver(()=>{if(panel.style.left)position(panel.offsetLeft,panel.offsetTop);}):null;observer?.observe(container);
  return {element:panel,setState(id,{hidden=false,disabled=false}={}){const b=buttons.get(id);if(b){if(b.hidden!==hidden)b.hidden=hidden;if(b.disabled!==disabled)b.disabled=disabled;}},setVisible(visible){if(panel.hidden===!visible)return;panel.hidden=!visible;if(visible&&panel.style.left)position(panel.offsetLeft,panel.offsetTop);},destroy(){abort.abort();observer?.disconnect();panel.remove();}};
}

function createPageOverlays(container,viewport,{source=null,actions=[],onAction=()=>{},getState=()=>({}),title}={}){
  const dock=source?createLogDock(container,source,{title,initialVisible:false}):null;
  const controls=actions.length?createFloatingActions(container,{actions,onAction}):null;
  if(dock)dock.element.classList.add('aether-auto-dock');
  if(controls)controls.setVisible(false);
  let frame=0,disposed=false;
  const refresh=()=>{
    frame=0;if(disposed)return;
    const {visible=true,running=false,paused=false}=getState();
    const enabled=visible&&!document.hidden;
    let showDock=false;
    if(enabled&&running&&source?.isConnected&&!source.hidden){
      const r=source.getBoundingClientRect(),v=viewport.getBoundingClientRect();
      showDock=r.width>0&&r.height>0&&(r.bottom>v.bottom+24||r.top<v.top-24);
    }
    dock?.setVisible(showDock);
    if(controls){
      controls.setVisible(enabled&&(showDock||running||paused||viewport.scrollTop>160));
      for(const action of actions){
        controls.setState(action.id,{hidden:action.when==='running'?!running:action.when==='paused'?!paused:false,disabled:!!action.disabled});
      }
    }
  };
  const schedule=()=>{if(!disposed&&!frame)frame=requestAnimationFrame(refresh);};
  const observer=typeof ResizeObserver==='function'?new ResizeObserver(schedule):null;
  observer?.observe(viewport);if(source){observer?.observe(source);if(source.closest('.aether-page-stage'))observer?.observe(source.closest('.aether-page-stage'));}
  viewport.addEventListener('scroll',schedule,{passive:true});
  const visibility=()=>{if(document.hidden){cancelAnimationFrame(frame);frame=0;dock?.setVisible(false);controls?.setVisible(false);}else schedule();};
  document.addEventListener('visibilitychange',visibility);
  schedule();
  return {refresh:schedule,dock,controls,destroy(){disposed=true;cancelAnimationFrame(frame);observer?.disconnect();viewport.removeEventListener('scroll',schedule);document.removeEventListener('visibilitychange',visibility);dock?.destroy();controls?.destroy();}};
}

/** Count Unicode code points, never truncate a surrogate pair. */
function limitText(value,maxLength){
  return Array.from(String(value??'')).slice(0,maxLength).join('');
}

/**
 * Decouples <select> trigger bounce from a Top-Layer waterfall popover list,
 * matching trigger offsetWidth (unscaled) and dismissing cleanly on hover-leave.
 */

// --- src/storage/autosave.js ---
/** Aether AutoSave: app-owned snapshots, coalesced writes and explicit verification.
 * write/readBack may return promises; synchronous adapters flush immediately.
 */
function createAutoSaveManager({onError=()=>{},windowTarget=globalThis.window,documentTarget=globalThis.document}={}){
  const pending=new Set(),writers=new Set();
  let destroyed=false;
  function create({read,write,readBack,equals=(a,b)=>JSON.stringify(a)===JSON.stringify(b),interval=120}){
    if(destroyed)throw Error('AutoSave manager disposed');
    let timer=null,revision=0,saved=0,inFlight=null,disposed=false;
    const clear=()=>{if(timer!==null)clearTimeout(timer);timer=null;};
    const report=error=>{try{onError(error);}catch{}};
    function flush(){
      clear();
      if(disposed)return;
      if(inFlight)return inFlight;
      if(saved===revision)return;
      const version=revision;
      const finish=()=>{saved=version;if(saved===revision)pending.delete(writer);};
      const fail=error=>{pending.add(writer);throw error;};
      try{
        const snapshot=structuredClone(read());
        const check=()=>{if(!readBack)return;const actual=readBack();const validate=value=>{if(!equals(value,snapshot))throw Error('AutoSave read-back mismatch');};return actual?.then?Promise.resolve(actual).then(validate):validate(actual);};
        const result=write(snapshot);
        const outcome=result?.then?Promise.resolve(result).then(check):check();
        if(outcome?.then){
          inFlight=Promise.resolve(outcome).then(finish,fail).finally(()=>{inFlight=null;if(saved===version&&saved!==revision&&!disposed)safeFlush();});
          return inFlight;
        }
        finish();
      }catch(error){return fail(error);}
    }
    function safeFlush(){try{const result=flush();result?.catch(report);}catch(error){report(error);}}
    function save(){if(disposed)return;revision++;pending.add(writer);if(timer===null)timer=setTimeout(()=>{timer=null;safeFlush();},interval);}
    async function verify(){
      if(disposed)throw Error('AutoSave writer disposed');
      if(saved===revision)save();
      while(saved!==revision||inFlight){await flush();}
    }
    function dispose(){clear();disposed=true;pending.delete(writer);writers.delete(writer);}
    const writer={save,flush,safeFlush,verify,dispose,get dirty(){return saved!==revision;}};
    writers.add(writer);return writer;
  }
  function flushPending(){for(const writer of [...pending])writer.safeFlush();}
  async function verifyPending(){for(const writer of [...pending])await writer.verify();}
  const hidden=()=>{if(documentTarget?.hidden)flushPending();};
  windowTarget?.addEventListener?.('pagehide',flushPending);
  documentTarget?.addEventListener?.('visibilitychange',hidden);
  function bind(root){const handler=()=>queueMicrotask(flushPending);for(const event of ['change','focusout'])root.addEventListener?.(event,handler);return ()=>{for(const event of ['change','focusout'])root.removeEventListener?.(event,handler);};}
  return {create,flushPending,verifyPending,bind,destroy(){destroyed=true;windowTarget?.removeEventListener?.('pagehide',flushPending);documentTarget?.removeEventListener?.('visibilitychange',hidden);for(const writer of [...writers])writer.dispose();}};
}

// --- src/shell/decoupled-selects.js ---
/**
 * Aether UI · Decoupled select enhancement
 *
 * Hides native selects inside a console scope and renders an accessible
 * trigger + popover list. Shared by createAetherConsole and docked hosts.
 */

function installDecoupledSelects(root, { scopeSelector = '.aether-console, .console' } = {}) {
  if (!root || typeof root.querySelectorAll !== 'function') return { scan() {}, destroy() {} };
  const enhanceSelect = (select) => {
    if (!select || select.dataset.aetherEnhanced || !select.closest(scopeSelector)) return;
    select.dataset.aetherEnhanced = '1';
    select.style.display = 'none';
    const trigger = document.createElement('button');
    trigger.type = 'button';
    trigger.className = 'aether-select-trigger';
    trigger.setAttribute('aria-haspopup', 'listbox');
    trigger.setAttribute('aria-expanded', 'false');
    const labelSpan = document.createElement('span');
    labelSpan.className = 'aether-select-label';
    const caret = document.createElement('span');
    caret.className = 'aether-select-caret';
    caret.setAttribute('aria-hidden', 'true');
    trigger.append(labelSpan, caret);
    const popover = document.createElement('div');
    popover.className = 'aether-select-popover';
    popover.setAttribute('role', 'listbox');
    popover.hidden = true;
    if (typeof popover.showPopover === 'function') popover.popover = 'manual';
    select.after(trigger, popover);

    let closeTimer = null;
    const syncLabel = () => {
      const opt = select.selectedOptions?.[0] || select.options?.[select.selectedIndex] || select.options?.[0];
      labelSpan.textContent = opt ? opt.textContent : '';
      trigger.disabled = select.disabled;
      trigger.hidden = select.hidden;
    };
    const positionPopover = () => {
      if (popover.hidden) return;
      const r = trigger.getBoundingClientRect();
      const rawWidth = trigger.offsetWidth || r.width;
      const width = Math.min(Math.round(rawWidth), window.innerWidth - 16);
      const unscaledLeft = r.left - (rawWidth - r.width) / 2;
      popover.style.boxSizing = 'border-box';
      popover.style.width = width + 'px';
      popover.style.minWidth = width + 'px';
      popover.style.maxWidth = Math.max(width, Math.min(360, window.innerWidth - 16)) + 'px';
      const h = Math.min(popover.scrollHeight + 12, 260);
      const left = Math.max(8, Math.min(Math.round(unscaledLeft), window.innerWidth - width - 8));
      let top = r.bottom + 5;
      if (top + h > window.innerHeight - 8) {
        const above = r.top - h - 5;
        top = above >= 8 ? above : Math.max(8, window.innerHeight - h - 8);
      }
      popover.style.left = left + 'px';
      popover.style.top = top + 'px';
    };
    const close = () => {
      clearTimeout(closeTimer);
      if (popover.hidden) return;
      popover.hidden = true;
      if (typeof popover.hidePopover === 'function') { try { popover.hidePopover(); } catch {} }
      trigger.setAttribute('aria-expanded', 'false');
    };
    const scheduleClose = () => { clearTimeout(closeTimer); closeTimer = setTimeout(close, 180); };
    const open = () => {
      if (trigger.disabled) return;
      clearTimeout(closeTimer);
      for (const other of root.querySelectorAll('.aether-select-popover:not([hidden])')) {
        if (other !== popover) other._aetherClose?.();
      }
      popover.replaceChildren();
      Array.from(select.options).forEach((opt) => {
        const item = document.createElement('button');
        item.type = 'button';
        item.className = 'aether-select-option';
        item.setAttribute('role', 'option');
        item.disabled = opt.disabled;
        const selected = opt.value === select.value;
        item.setAttribute('aria-selected', String(selected));
        item.innerHTML = `<span></span><span class="aether-select-check" aria-hidden="true">${selected ? '✓' : ''}</span>`;
        item.firstElementChild.textContent = opt.textContent;
        item.onclick = () => {
          if (opt.disabled) return;
          if (select.value !== opt.value) {
            select.value = opt.value;
            select.dispatchEvent(new Event('input', { bubbles: true }));
            select.dispatchEvent(new Event('change', { bubbles: true }));
          }
          syncLabel();
          close();
        };
        popover.append(item);
      });
      popover.hidden = false;
      if (typeof popover.showPopover === 'function') { try { popover.showPopover(); } catch {} }
      trigger.setAttribute('aria-expanded', 'true');
      positionPopover();
      const active = popover.querySelector('[aria-selected="true"]');
      if (active) active.scrollIntoView({ block: 'nearest' });
    };
    popover._aetherClose = close;
    trigger.onclick = () => { if (popover.hidden) open(); else close(); };
    trigger.onpointerenter = () => clearTimeout(closeTimer);
    trigger.onpointerleave = scheduleClose;
    popover.onpointerenter = () => clearTimeout(closeTimer);
    popover.onpointerleave = scheduleClose;
    select.addEventListener('change', syncLabel);
    new MutationObserver(syncLabel).observe(select, { childList: true, subtree: true, attributes: true, attributeFilter: ['disabled', 'hidden'] });
    syncLabel();
  };
  const scan = (node = root) => {
    node.querySelectorAll?.('select:not([data-aether-enhanced])').forEach(enhanceSelect);
  };
  scan();
  const observer = new MutationObserver(() => scan());
  observer.observe(root, { childList: true, subtree: true });
  return { scan, destroy() { observer.disconnect(); } };
}

// --- src/shell/nav-slider.js ---
/**
 * Aether UI · Rail navigation slider
 *
 * Slides a single pill between active nav rows, using layout coordinates so a
 * dragged/resized host window or its open effect cannot shift it.
 */
function createNavSlider({ navEl, getAnchor, isPaused = () => false }) {
  const motionPreference = window.matchMedia('(prefers-reduced-motion: reduce)');
  let sliderMotion;
  let sliderTarget;
  let sliderAnchor;
  let sliderUntil = 0;

  const slider = document.createElement('span');
  slider.className = 'module-nav-slider';
  slider.hidden = true;
  slider.setAttribute('aria-hidden', 'true');
  navEl.prepend(slider);

  const rectOf = (el) => {
    if (!el?.offsetWidth || !el?.offsetHeight) return;
    let x = 0, y = 0, node = el;
    for (; node && node !== navEl; node = node.offsetParent) {
      x += node.offsetLeft;
      y += node.offsetTop;
    }
    if (node !== navEl) return;
    return { x, y, w: el.offsetWidth, h: el.offsetHeight };
  };
  const pose = () => {
    if (!sliderTarget || slider.hidden) return;
    if (!sliderMotion) return sliderTarget;
    const box = slider.getBoundingClientRect();
    const navBox = navEl.getBoundingClientRect();
    const sx = navBox.width / navEl.offsetWidth || 1;
    const sy = navBox.height / navEl.offsetHeight || 1;
    return {
      x: (box.left - navBox.left) / sx + navEl.scrollLeft - navEl.clientLeft,
      y: (box.top - navBox.top) / sy + navEl.scrollTop - navEl.clientTop,
      w: box.width / sx, h: box.height / sy
    };
  };
  const visibleAnchor = (row) => {
    let anchor = row;
    for (let group = row?.parentElement?.closest('details'); group && navEl.contains(group);
         group = group.parentElement?.closest('details')) {
      if (!group.open) anchor = group.querySelector(':scope > summary') || anchor;
    }
    return anchor;
  };
  const activeAnchor = () => getAnchor
    ? getAnchor()
    : navEl.querySelector('[data-tool][aria-current="page"]');

  const sync = () => {
    if (isPaused()) return;
    const anchor = visibleAnchor(activeAnchor());
    const target = rectOf(anchor);
    if (sliderAnchor !== anchor) {
      if (sliderAnchor && anchor && !slider.hidden) sliderUntil = Math.max(sliderUntil, performance.now() + 275);
      sliderAnchor = anchor;
    }
    if (!target) {
      navEl.classList.remove('module-nav');
      slider.hidden = true;
      sliderMotion?.cancel();
      sliderMotion = sliderTarget = undefined;
      return;
    }
    const from = pose();
    const same = sliderTarget && ['x', 'y', 'w', 'h'].every((key) => sliderTarget[key] === target[key]);
    if (same && !slider.hidden) return;
    sliderMotion?.cancel();
    sliderMotion = undefined;
    sliderTarget = target;
    slider.hidden = false;
    const move = (r) => `translate3d(${r.x}px,${r.y}px,0) scale(${r.w / target.w},${r.h / target.h})`;
    Object.assign(slider.style, { width: target.w + 'px', height: target.h + 'px', transform: move(target) });
    navEl.classList.add('module-nav');
    const remaining = sliderUntil - performance.now();
    if (from && remaining > 20 && !motionPreference.matches && slider.animate) {
      const effect = slider.animate([{ transform: move(from) }, { transform: move(target) }], {
        duration: remaining, easing: 'cubic-bezier(.22,.79,.20,1)'
      });
      sliderMotion = effect;
      effect.onfinish = () => { if (sliderMotion === effect) sliderMotion = undefined; };
    }
  };

  navEl.style.position = 'relative';
  const observer = new ResizeObserver(sync);
  observer.observe(navEl);
  navEl.querySelectorAll('details, summary, [data-tool]').forEach((row) => observer.observe(row));
  navEl.addEventListener('toggle', sync, true);
  sync();

  return {
    sync,
    expectMove(ms) { sliderUntil = performance.now() + (Number(ms) || 0); },
    cancel() { sliderMotion?.cancel(); sliderMotion = undefined; },
    destroy() { observer.disconnect(); slider.remove(); }
  };
}

// --- src/shell/log-dock.js ---
/**
 * Aether UI · Log dock
 *
 * Compact live-log panel: title + hint header, timestamp-trimmed lines and
 * relative scroll sync. Hosts can override the class names/ids so existing
 * markup keeps its own skin.
 */

function createLogDock(container, source, {
  title = '运行日志',
  hint = '实时同步',
  initialVisible = true,
  stripTimestamps = true,
  id = '',
  linesId = '',
  classes = { panel: 'aether-log-dock', head: 'aether-log-dock-head', lines: 'aether-log-dock-lines' }
} = {}) {
  const section = document.createElement('section');
  section.className = classes.panel;
  if (id) section.id = id;
  section.hidden = !initialVisible;
  section.setAttribute('aria-label', title);
  const head = document.createElement('div');
  head.className = classes.head;
  const titleEl = document.createElement('span');
  titleEl.textContent = title;
  const hintEl = document.createElement('span');
  hintEl.textContent = hint;
  head.append(titleEl, hintEl);
  const log = document.createElement('pre');
  log.className = classes.lines;
  if (linesId) log.id = linesId;
  log.tabIndex = 0;
  log.setAttribute('aria-label', title);
  section.append(head, log);
  container.append(section);

  let frame = 0, disposed = false, lastText = null, currentSource = null;
  const clean = (text) => stripTimestamps
    ? String(text || '').replace(/^\s*\[?\d{1,2}:\d{2}:\d{2}\]?\s*/gm, '')
    : String(text || '');
  const sync = () => {
    frame = 0;
    if (disposed || section.hidden || !currentSource) return;
    const next = clean(currentSource.textContent);
    const atBottom = currentSource.scrollHeight - currentSource.clientHeight - currentSource.scrollTop <= 16;
    if (next !== lastText) { log.textContent = next; lastText = next; }
    if (atBottom) log.scrollTop = log.scrollHeight;
    else syncScrollRatio(currentSource, log);
  };
  const schedule = () => { if (!frame && !section.hidden) frame = requestAnimationFrame(sync); };
  let observer = null;
  const fromSource = () => { if (!section.hidden && currentSource) syncScrollRatio(currentSource, log); };
  const fromDock = () => { if (!section.hidden && currentSource) syncScrollRatio(log, currentSource); };
  log.addEventListener('scroll', fromDock);

  const setSource = (nextSource) => {
    if (currentSource === nextSource) return;
    if (currentSource) { currentSource.removeEventListener('scroll', fromSource); observer?.disconnect(); }
    currentSource = nextSource || null;
    lastText = null;
    if (currentSource) {
      currentSource.addEventListener('scroll', fromSource);
      observer = new MutationObserver(schedule);
      observer.observe(currentSource, { childList: true, subtree: true, characterData: true });
      sync();
    }
  };
  setSource(source);

  return {
    element: section,
    setVisible(visible) {
      if (section.hidden === !visible) return;
      section.hidden = !visible;
      if (visible) schedule();
      else { cancelAnimationFrame(frame); frame = 0; }
    },
    setSource,
    destroy() {
      disposed = true;
      cancelAnimationFrame(frame);
      observer?.disconnect();
      currentSource?.removeEventListener('scroll', fromSource);
      log.removeEventListener('scroll', fromDock);
      section.remove();
    }
  };
}

/** Page-scoped overlay lifecycle. No observers or animation frames survive disposal. */

// --- src/shell/aura-dialog.js ---
/**
 * Aether UI · Aura dialog
 *
 * Upgrades any native <dialog> opened inside a host with the shared modal
 * treatment matching Aether's confirmation dialog: blurred host window
 * backdrop, rotating 4-side flowing aura halo + bottom glow, host-centred
 * positioning, and smooth enter/exit transitions.
 */
function installAuraDialogs(root, {
  selector = 'dialog',
  getAnchor = null,
  className = 'aether-aura-dialog',
  inset = 16
} = {}) {
  if (!root) return () => {};

  let observedAnchor = null;
  const syncOpenDialogs = () => {
    for (const dialog of root.querySelectorAll?.(`${selector}[open].${className}`) || []) centre(dialog);
  };
  let anchorResizeObserver = null;
  if (typeof ResizeObserver === 'function') {
    anchorResizeObserver = new ResizeObserver(syncOpenDialogs);
  }

  const centre = (dialog) => {
    const anchor = getAnchor?.();
    if (!anchor || typeof anchor.getBoundingClientRect !== 'function') return;
    if (anchorResizeObserver && anchor !== observedAnchor) {
      if (observedAnchor) anchorResizeObserver.unobserve(observedAnchor);
      observedAnchor = anchor;
      anchorResizeObserver.observe(anchor);
    }
    const rect = anchor.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    const radius = window.getComputedStyle?.(anchor)?.borderRadius || '24px';
    const pad = Math.max(0, Number(inset) || 0);
    const maxWidth = Math.max(0, Math.floor(rect.width - pad * 2));
    const maxHeight = Math.max(0, Math.floor(rect.height - pad * 2));
    dialog.style.left = `${rect.left + rect.width / 2}px`;
    dialog.style.top = `${rect.top + rect.height / 2}px`;
    dialog.style.setProperty('--aether-aura-max-width', `${maxWidth}px`);
    dialog.style.setProperty('--aether-aura-max-height', `${maxHeight}px`);
    dialog.style.setProperty('--aether-aura-mask',
      `inset(${rect.top}px ${window.innerWidth - rect.right}px ${window.innerHeight - rect.bottom}px ${rect.left}px round ${radius})`);
  };

  const enhance = (dialog) => {
    if (!(dialog instanceof HTMLElement) || !dialog.matches?.(selector)) return;
    if (dialog.dataset.aetherAura === '1') { centre(dialog); return; }
    dialog.dataset.aetherAura = '1';
    dialog.classList.add(className);
    const aura = document.createElement('div');
    aura.className = 'aether-aura-dialog-aura';
    aura.setAttribute('aria-hidden', 'true');
    aura.innerHTML = '<div class="aether-aura-dialog-halo"><div class="aether-aura-dialog-spinner"></div></div><div class="aether-aura-dialog-glow"></div>';
    const surface = document.createElement('div');
    surface.className = 'aether-aura-dialog-surface';
    surface.setAttribute('aria-hidden', 'true');
    dialog.prepend(aura, surface);
    centre(dialog);
  };

  const onToggle = (event) => {
    const dialog = event.target;
    if (dialog?.open) enhance(dialog);
  };
  const onResize = syncOpenDialogs;

  root.addEventListener?.('toggle', onToggle, true);
  window.addEventListener('resize', onResize);

  let observer = null;
  if (typeof MutationObserver === 'function' && root instanceof Node) {
    observer = new MutationObserver((records) => {
      for (const rec of records) {
        if (rec.type === 'attributes' && rec.attributeName === 'open' && rec.target?.open) {
          enhance(rec.target);
        }
      }
    });
    observer.observe(root, { attributes: true, attributeFilter: ['open'], subtree: true });
  }

  for (const dialog of root.querySelectorAll?.(`${selector}[open]`) || []) enhance(dialog);

  return () => {
    root.removeEventListener?.('toggle', onToggle, true);
    window.removeEventListener('resize', onResize);
    observer?.disconnect();
    anchorResizeObserver?.disconnect();
  };
}

// --- src/shell/home-bar.js ---
/**
 * Aether UI · Bottom home-bar gesture (iOS style)
 *
 * Tap collapses, dragging follows the finger but never above the content
 * stage's bottom edge; reaching that edge collapses immediately.
 */
function installHomeBarGesture({
  barEl,
  getContentBottom,
  onDismiss,
  isDisabled = () => false
}) {
  let drag = null;
  let moved = false;

  const reset = () => {
    barEl.classList.remove('is-dragging');
    barEl.style.translate = '';
    barEl.style.opacity = '';
    barEl.style.transition = '';
  };
  const dismiss = () => {
    reset();
    if (!isDisabled()) onDismiss?.();
  };

  barEl.addEventListener('click', () => {
    if (moved) { moved = false; return; }
    dismiss();
  });
  barEl.addEventListener('pointerdown', (event) => {
    if (event.button !== 0 || isDisabled()) return;
    const limit = Math.max(0, Math.round(barEl.getBoundingClientRect().top - getContentBottom()));
    drag = { y: event.clientY, pointerId: event.pointerId, limit };
    moved = false;
    barEl.classList.add('is-dragging');
    barEl.setPointerCapture?.(event.pointerId);
    event.preventDefault();
  });
  barEl.addEventListener('pointermove', (event) => {
    if (!drag || event.pointerId !== drag.pointerId) return;
    const dy = Math.max(-drag.limit, Math.min(0, event.clientY - drag.y));
    if (Math.abs(dy) > 4) moved = true;
    barEl.style.translate = `-50% ${dy}px`;
    barEl.style.opacity = String(1 - Math.min(.55, Math.abs(dy) / Math.max(40, drag.limit * 2)));
    if (drag.limit > 0 && dy <= -drag.limit + 1) {
      drag = null;
      dismiss();
    }
  });
  const end = (event) => {
    if (!drag) return;
    drag = null;
    barEl.classList.remove('is-dragging');
    if (event && barEl.hasPointerCapture?.(event.pointerId)) barEl.releasePointerCapture(event.pointerId);
    barEl.style.transition = 'translate 220ms cubic-bezier(.22,.72,.28,1), opacity 220ms ease';
    barEl.style.translate = '-50% 0';
    barEl.style.opacity = '1';
    setTimeout(() => { barEl.style.transition = ''; }, 240);
  };
  barEl.addEventListener('pointerup', end);
  barEl.addEventListener('pointercancel', end);

  return { destroy() { reset(); } };
}

/** Ping-pong layout order: small → medium → large → medium → small. */
function createLayoutCycler({ getLayout, setLayout, order = ['small', 'medium', 'large'] }) {
  let direction = 1;
  return {
    next() {
      const current = getLayout();
      const index = order.indexOf(current);
      if (index < 0) { direction = 1; setLayout(order[Math.min(1, order.length - 1)]); return; }
      if (index === 0) direction = 1;
      if (index === order.length - 1) direction = -1;
      const nextIndex = Math.max(0, Math.min(order.length - 1, index + direction));
      setLayout(order[nextIndex]);
    }
  };
}

/** Double-click the title bar to cycle layouts (ping-pong). */
function installTitleLayoutCycle({ element, cycler, shouldIgnore = () => false }) {
  const onDoubleClick = (event) => {
    if (event.button !== 0 || event.target.closest?.('button') || shouldIgnore()) return;
    event.preventDefault();
    cycler.next();
  };
  element.addEventListener('dblclick', onDoubleClick);
  return { destroy() { element.removeEventListener('dblclick', onDoubleClick); } };
}

// --- src/shell/docked-island.js ---
/**
 * Aether UI · Docked island morph (window ↔ Dynamic Island)
 *
 * The exact two-stage tuck/bloom Console uses. Hosts pass their element,
 * state accessor and side-effect callbacks; the controller owns the morph
 * shell, its keyframes and the cancel/finish bookkeeping.
 */

function createDockedIslandMorph({
  consoleEl,
  shadow,
  getState,
  setMinimized,
  applyGeometry = () => {},
  syncResponsiveLayout = () => {},
  syncWindowAura = () => {},
  scheduleDockSync = () => {}
}) {
  let islandMorphState = null;

  function cancel() {
    if (!islandMorphState) return;
    const state = islandMorphState;
    islandMorphState = null;
    state.pressAnim?.cancel();
    state.shellAnim?.cancel();
    state.fadeAnim?.cancel();
    state.shell?.remove();
    consoleEl.classList.remove('island-morphing', 'island-breathing');
    consoleEl.style.removeProperty('opacity');
    consoleEl.style.removeProperty('scale');
    syncWindowAura();
  }

  function animateMinimized(minimized, opts) {
    const target = !!minimized;
    const state = getState();
    cancel();
    if (target === !!state.minimized) return;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced || !state.open || !consoleEl.animate) {
      setMinimized(target);
      if (!target) { applyGeometry(); syncResponsiveLayout(); }
      syncWindowAura();
      return;
    }
    const startMorph = (overrideFromRect) => {
      const fromRect = overrideFromRect || consoleEl.getBoundingClientRect();
      const fromR = parseFloat(getComputedStyle(consoleEl).borderRadius) || (state.minimized ? 27 : 24);
      setMinimized(target);
      if (!target) {
        applyGeometry();
        syncResponsiveLayout();
      }
      const toRect = consoleEl.getBoundingClientRect();
      const toR = parseFloat(getComputedStyle(consoleEl).borderRadius) || (target ? 27 : 24);
      if (!fromRect.width || !fromRect.height || !toRect.width || !toRect.height) {
        syncWindowAura();
        scheduleDockSync();
        return;
      }
      const shell = document.createElement('div');
      shell.className = 'island-morph-shell';
      shell.setAttribute('data-aura', consoleEl.getAttribute('data-aura') || 'default');
      shell.dataset.theme = consoleEl.dataset.theme || state.theme || 'light';
      shadow.append(shell);
      consoleEl.classList.add('island-morphing');
      syncWindowAura();
      consoleEl.style.opacity = '0';
      let frames, totalDuration, handoffAt;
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
            left: (fromRect.left + (compactRect.left - fromRect.left) * e).toFixed(2) + 'px',
            top: (fromRect.top + (compactRect.top - fromRect.top) * e).toFixed(2) + 'px',
            width: Math.max(48, fromRect.width + (compactRect.width - fromRect.width) * e).toFixed(2) + 'px',
            height: Math.max(40, fromRect.height + (compactRect.height - fromRect.height) * e).toFixed(2) + 'px',
            borderRadius: Math.max(0, fromR + (compactRect.r - fromR) * e).toFixed(2) + 'px',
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
            left: l.toFixed(2) + 'px',
            top: top.toFixed(2) + 'px',
            width: w.toFixed(2) + 'px',
            height: h.toFixed(2) + 'px',
            borderRadius: r.toFixed(2) + 'px',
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
            left: l.toFixed(2) + 'px',
            top: top.toFixed(2) + 'px',
            width: w.toFixed(2) + 'px',
            height: h.toFixed(2) + 'px',
            borderRadius: r.toFixed(2) + 'px',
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
        cancel();
        if (!getState().minimized) syncResponsiveLayout();
        scheduleDockSync();
      };
      shellAnim.onfinish = finish;
      shellAnim.oncancel = finish;
    };
    if (!target && opts && opts.pressFeedback) {
      const press = {};
      islandMorphState = press;
      consoleEl.classList.add('island-morphing');
      const pressAnim = consoleEl.animate(
        [{ scale: '1' }, { scale: '0.955' }],
        { duration: 90, easing: 'cubic-bezier(0.25, 0.8, 0.25, 1)', fill: 'forwards' }
      );
      press.pressAnim = pressAnim;
      pressAnim.onfinish = () => {
        if (islandMorphState !== press) return;
        const pressedRect = consoleEl.getBoundingClientRect();
        pressAnim.cancel();
        consoleEl.classList.remove('island-morphing');
        islandMorphState = null;
        startMorph(pressedRect);
      };
      return;
    }
    startMorph(opts && opts.fromRect);
  }

  return { animateMinimized, cancel };
}

const ISLAND_INTERACTIVE_SELECTOR = 'button, [role="button"], input, select, textarea, a';

/**
 * Shared Dynamic Island press-in & release-to-restore gesture.
 * Pressing on the blank (non-button) area of the minimized island depresses it
 * immediately; releasing while inside seamlessly hands the depressed rect off
 * to the window-restore spring morph.
 */
function installIslandRestoreGesture({
  consoleEl,
  topbarEl = null,
  isMinimized = () => consoleEl.classList.contains('minimized'),
  onRestore = () => {},
  interactiveSelector = ISLAND_INTERACTIVE_SELECTOR,
  pressScale = 0.955
} = {}) {
  if (!consoleEl) return () => {};
  const abort = new AbortController();
  const { signal } = abort;
  let active = null;
  let pressAnim = null;
  let suppressClickUntil = 0;

  const isBlankIslandTarget = (event) => {
    const path = typeof event.composedPath === 'function' ? event.composedPath() : [event.target];
    if (topbarEl && !path.includes(topbarEl)) return false;
    return !path.some(node => node && typeof node.matches === 'function' && node.matches(interactiveSelector));
  };

  const clearPressAnim = () => {
    if (!pressAnim) return;
    pressAnim.onfinish = null;
    pressAnim.oncancel = null;
    pressAnim.cancel();
    pressAnim = null;
  };

  const springBack = () => {
    const reduced = typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (reduced || typeof consoleEl.animate !== 'function') {
      clearPressAnim();
      consoleEl.style.removeProperty('scale');
      return;
    }
    const currentScale = getComputedStyle(consoleEl).scale;
    const fromScale = currentScale && currentScale !== 'none' ? currentScale : String(pressScale);
    clearPressAnim();
    const anim = consoleEl.animate(
      [{ scale: fromScale }, { scale: '1' }],
      { duration: 180, easing: 'cubic-bezier(0.22, 1, 0.36, 1)' }
    );
    pressAnim = anim;
    const done = () => {
      if (pressAnim === anim) pressAnim = null;
    };
    anim.onfinish = done;
    anim.oncancel = done;
  };

  const pointInside = (clientX, clientY) => {
    const r = consoleEl.getBoundingClientRect();
    return clientX >= r.left && clientX <= r.right && clientY >= r.top && clientY <= r.bottom;
  };

  const releaseToIdle = () => {
    if (!active) return;
    active = null;
    springBack();
  };

  consoleEl.addEventListener('pointerdown', (e) => {
    if (e.button !== 0 || e.isPrimary === false) return;
    if (!isMinimized() || consoleEl.classList.contains('island-morphing')) return;
    if (!isBlankIslandTarget(e)) return;
    clearPressAnim();
    active = { pointerId: e.pointerId, inside: true };
    const reduced = typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (!reduced && typeof consoleEl.animate === 'function') {
      pressAnim = consoleEl.animate(
        [{ scale: '1' }, { scale: String(pressScale) }],
        { duration: 90, easing: 'cubic-bezier(0.25, 0.8, 0.25, 1)', fill: 'forwards' }
      );
    }
  }, { signal });

  window.addEventListener('pointermove', (e) => {
    if (!active || e.pointerId !== active.pointerId) return;
    if (!isMinimized() || consoleEl.classList.contains('island-morphing')) {
      releaseToIdle();
      return;
    }
    const inside = pointInside(e.clientX, e.clientY);
    if (inside !== active.inside) {
      active.inside = inside;
      const reduced = typeof window !== 'undefined' &&
        window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
      if (!inside) {
        springBack();
      } else if (!reduced && typeof consoleEl.animate === 'function') {
        const currentScale = getComputedStyle(consoleEl).scale;
        const fromScale = currentScale && currentScale !== 'none' ? currentScale : '1';
        clearPressAnim();
        pressAnim = consoleEl.animate(
          [{ scale: fromScale }, { scale: String(pressScale) }],
          { duration: 90, easing: 'cubic-bezier(0.25, 0.8, 0.25, 1)', fill: 'forwards' }
        );
      }
    }
  }, { signal, passive: true });

  window.addEventListener('pointerup', (e) => {
    if (!active || e.pointerId !== active.pointerId) return;
    const shouldRestore = active.inside && isMinimized() && !consoleEl.classList.contains('island-morphing');
    active = null;
    if (!shouldRestore) {
      springBack();
      return;
    }
    const fromRect = consoleEl.getBoundingClientRect();
    clearPressAnim();
    consoleEl.style.removeProperty('scale');
    suppressClickUntil = performance.now() + 400;
    onRestore({ fromRect });
  }, { signal });

  window.addEventListener('pointercancel', (e) => {
    if (active && e.pointerId === active.pointerId) releaseToIdle();
  }, { signal });

  window.addEventListener('blur', releaseToIdle, { signal });

  consoleEl.addEventListener('click', (e) => {
    if (performance.now() < suppressClickUntil) return;
    if (!isMinimized() || consoleEl.classList.contains('island-morphing')) return;
    if (!isBlankIslandTarget(e)) return;
    e.preventDefault();
    onRestore({ pressFeedback: true });
  }, { signal });

  return () => {
    clearPressAnim();
    active = null;
    abort.abort();
  };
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
const DEFAULT_HOTKEY = Object.freeze({ alt: true, shift: true, ctrl: false, meta: false, code: 'KeyL', key: 'l', label: 'Alt+Shift+L' });
function normalizeHotkey(option) {
  if (!option) return null;
  if (option === true) return DEFAULT_HOTKEY;
  if (typeof option === 'object') {
    const code = typeof option.code === 'string' ? option.code : '';
    const key = typeof option.key === 'string' ? option.key.toLowerCase() : (code.startsWith('Key') && code.length === 4 ? code[3].toLowerCase() : '');
    if (!code && !key) return null;
    const alt = Boolean(option.alt), shift = Boolean(option.shift), ctrl = Boolean(option.ctrl), meta = Boolean(option.meta);
    const keyLabel = option.key ? option.key.toUpperCase() : (code.startsWith('Key') ? code.slice(3) : code);
    const label = typeof option.label === 'string' && option.label ? option.label : [ctrl && 'Ctrl', alt && 'Alt', shift && 'Shift', meta && 'Meta', keyLabel].filter(Boolean).join('+');
    return Object.freeze({ alt, shift, ctrl, meta, code, key, label });
  }
  return null;
}
const AETHER_GEOMETRY = Object.freeze({ widths: Object.freeze({ large: 1180, medium: 780, small: 460 }), heights: Object.freeze({ large: 800, medium: 720, small: 760 }), minWidth: 280, minHeight: 160, centerThreshold: 24 });

function createAetherConsole(options = {}) {
  const {
    id = 'aether-ui-host',
    theme: initialTheme = DEFAULT_THEME,
    aura: initialAura = 'default',
    mode: initialMode = 'light',
    brand = { eyebrow: 'Aether UI', name: 'Aether Console', version: '2.3.6', author: 'Danny Liang', icon: 'console' },
    statusText = 'Ready',
    railFooter = '',
    toastPlacement = 'top',
    ballLabel = 'Aether',
    ballPos: initialBallPos = null,
    layout: initialLayout = 'large',
    height,
    geometry = {},
    restoreHost = false,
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
  let currentAura = getAura(saved.aura || initialAura).id;
  let currentPageId = (pages.some(p => p.id === saved.activePage) ? saved.activePage : initialPage) || pages[0]?.id || null;
  let pageOverlays = null;
  let minimized = false;
  let open = true;
  let thinking = false;
  let layout = ['large', 'medium', 'small'].includes(saved.layout || initialLayout) ? (saved.layout || initialLayout) : 'large';
  const widths = {...AETHER_GEOMETRY.widths, ...geometry.widths};
  const minWidth = geometry.minWidth ?? AETHER_GEOMETRY.minWidth, minHeight = geometry.minHeight ?? AETHER_GEOMETRY.minHeight;
  let layoutHeights = {...AETHER_GEOMETRY.heights, ...geometry.heights};
  for (const tier of Object.keys(layoutHeights)) if(Number.isFinite(saved.layoutHeights?.[tier])) layoutHeights[tier]=saved.layoutHeights[tier];
  if(Number.isFinite(height)) layoutHeights[layout]=height;
  let resizePreviewWidth = null;
  let layoutTimer = null;

  const targetWidthFor = (tier) => Math.min(widths[tier] || 960, Math.max(1, window.innerWidth - 16));
  const initW = targetWidthFor(layout);
  const initH = Math.min(layoutHeights[layout], Math.max(1, window.innerHeight - 16));

  let rect = {
    width: initW,
    height: initH,
    left: Math.max(16, Math.round((window.innerWidth - initW) / 2)),
    top: Math.max(8, Math.round((window.innerHeight - initH) / 2)-8)
  };
  let ballPos = { right: 26, bottom: 26, ...(initialBallPos && typeof initialBallPos === 'object' ? initialBallPos : {}), ...saved.ballPos };
  const resolvedHotkey = normalizeHotkey(hotkey);
  const closeTitle = resolvedHotkey ? `收起至 3D 悬浮球 (${resolvedHotkey.label})` : '收起至 3D 悬浮球';
  if(Number.isFinite(saved.left))rect.left=saved.left;
  if(Number.isFinite(saved.top))rect.top=saved.top;
  if(Number.isFinite(saved.height))layoutHeights[layout]=saved.height;
  const autoSave=createAutoSaveManager({onError:error=>console.error('[Aether AutoSave]',error)});
  const stateWriter=autoSave.create({interval:160,read:()=>({theme:currentTheme,mode:modeController.getMode(),layout,left:rect.left,top:rect.top,width:rect.width,height:rect.height,layoutHeights:{...layoutHeights},activePage:currentPageId,open,minimized,ballPos:{...ballPos}}),write:value=>persistence?.save?.(value),readBack:persistence?.load?()=>persistence.load():undefined});
  const saveState=()=>stateWriter.save();
  const unbindAutoSave=autoSave.bind(shadow);

  const ringGradId = `aetherRingGrad-${Math.random().toString(36).slice(2, 8)}`;
  // Accept a consumer-owned logo (SVG/HTML) while keeping the built-in icon fallback.
  const hasCustomBrandMark = typeof brand.mark === 'string' && Boolean(brand.mark.trim());
  const brandMark = hasCustomBrandMark ? brand.mark : icon(brand.icon || 'console');
  const railExtra = typeof railFooter === 'string' && railFooter.trim() ? `<div class="aether-rail-extra">${railFooter}</div>` : '';
  const toastInside = toastPlacement !== 'bottom';

  const initPortrait = layout === 'small' || initW < 560;

  shadow.innerHTML = `
    <style id="aetherBaseStyle">${css}</style>
    <style id="aetherCustomThemeStyle"></style>
    <div class="aether-island-aura" id="islandAura" hidden aria-hidden="true">
      <div class="aether-island-aura-halo"><div class="aether-island-aura-rotor"><div class="aether-island-aura-spinner"></div></div></div>
      <div class="aether-island-aura-glow"></div>
    </div>
    <div class="aether-console is-booting${initPortrait ? ' portrait' : ''}" id="console" data-aether-theme="${currentTheme}" data-theme="light" data-layout="${layout}">
      <button class="aether-menu-backdrop" id="menuBackdrop" type="button" aria-label="Close navigation"></button>
      <aside class="aether-rail" id="rail" aria-label="Navigation">
        <button class="aether-brand" id="brandBtn" type="button">
          <span class="aether-brand-mark${hasCustomBrandMark ? ' is-custom' : ''}">${brandMark}</span>
          <span class="aether-brand-text">
            <span class="aether-brand-eyebrow">${brand.eyebrow || 'Aether UI'}</span>
            <span class="aether-brand-name">${brand.name || 'Aether Console'}</span>
          </span>
        </button>
        <div class="aether-nav-stack">
          <div class="aether-nav-collapsed-rail" id="navCollapsed" aria-hidden="true"></div>
          <nav class="aether-nav" id="nav">
            <div class="aether-nav-slider" id="navSlider" aria-hidden="true"></div>
          </nav>
        </div>
        <div class="aether-rail-foot">
          <div class="aether-rail-status"><span class="aether-dot-live"></span><span id="railStatus">${statusText}</span></div>
          <div>${brand.author ? `Built by <b>${brand.author}</b><br>` : ''}<span id="themeCredit"></span> · v${brand.version || '1.5.8'}</div>
          ${railExtra}
        </div>
      </aside>
      <header class="aether-topbar" id="topbar" title="拖动移动窗口 · 双击切换灵动岛">
        <div class="aether-top-left">
          <button class="aether-menu-toggle" id="menuToggle" type="button" aria-label="Menu">${icon('menu')}</button>
          <div class="aether-status-slot" id="statusSlot">
            <span class="aether-pill" id="statusPill" role="status" aria-live="polite"><span class="aether-pill-dot"></span><span id="statusPillText">空闲</span></span>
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
              <svg class="aether-island-check" viewBox="0 0 28 28" aria-hidden="true">
                <path class="aether-island-check-path" pathLength="1" d="M8.4 14.4 12.2 18.1 19.8 10.3"></path>
              </svg>
            </div>
          </div>
          <span class="aether-crumb" id="crumb">${brand.name || 'Overview'}</span>
          <span class="aether-page-state" id="pageState" hidden></span>
        </div>
        <div class="aether-top-right">
          <div class="aether-shortcuts" id="shortcuts"></div>
          <div class="aether-top-controls">
            <button class="aether-win-btn" id="modeBtn" type="button" title="切换外观模式 (light / dark / system)">${icon('sun')}</button>
            <button class="aether-win-btn" id="minBtn" type="button" title="收起至灵动岛">${icon('minus')}</button>
            <button class="aether-win-btn" id="layoutBtn" type="button" title="切换大/小布局">${icon(layout === 'small' ? 'maximize' : 'restore')}</button>
            <button class="aether-win-btn close" id="closeBtn" type="button" title="${closeTitle}">${icon('close')}</button>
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
      <button class="aether-home-bar" id="aetherHomeBar" type="button" aria-label="回到灵动岛"><span></span></button>
      ${toastInside ? '<div class="aether-toasts" id="toasts" data-toast-placement="top"></div>' : ''}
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
    ${toastInside ? '' : '<div class="aether-toasts" id="toasts" data-toast-placement="bottom"></div>'}
  `;

  const consoleEl = shadow.getElementById('console');
  const customThemeStyle = shadow.getElementById('aetherCustomThemeStyle');
  const islandAuraEl = shadow.getElementById('islandAura');
  const railEl = shadow.getElementById('rail');
  const navCollapsedEl = shadow.getElementById('navCollapsed');
  const navEl = shadow.getElementById('nav');
  const navSliderEl = shadow.getElementById('navSlider');
  const contentEl = shadow.getElementById('content');
  const topbarEl = shadow.getElementById('topbar');
  const crumbEl = shadow.getElementById('crumb');
  const statusSlotEl = shadow.getElementById('statusSlot');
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
  const confirm = createConfirmDialog(consoleEl);

  const isHorizontallyCentered = (l, w) => Math.abs((l + w / 2) - window.innerWidth / 2) <= (geometry.centerThreshold ?? AETHER_GEOMETRY.centerThreshold);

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
    // Match Console: always keep aura spinner diameter covering the live window during resize/layout transitions.
    const size = Math.ceil(Math.hypot(r.width + 48, r.height + 48) * 1.06) + 'px';
    if (islandAuraEl.style.getPropertyValue('--aether-aura-size') !== size) islandAuraEl.style.setProperty('--aether-aura-size', size);
    if ((consoleEl.classList.contains('layout-transition') || consoleEl.classList.contains('is-resizing')) && !auraFrame) {
      auraFrame = requestAnimationFrame(() => { auraFrame = 0; syncAuraPosition(); });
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
    if (!active.offsetParent || !active.offsetHeight) return;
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
  const nativeBranchTransition = typeof CSS !== 'undefined' && typeof CSS.supports === 'function' && CSS.supports('interpolate-size', 'allow-keywords') && CSS.supports('selector(details::details-content)');
  const setBranch = (branch, target, animate = true) => {
    const old = branchAnimations.get(branch);
    if ((old?.target ?? branch.open) === target && (animate || !old)) return;
    old?.animation.cancel();
    branchAnimations.delete(branch);
    if (nativeBranchTransition) {
      branch.open = target;
      syncNavSlider();
      if (animate) trackNav();
      return;
    }
    const body = branch.lastElementChild;
    const from = body.getBoundingClientRect().height;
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
  const openActivePath = (animate = false) => {
    const activeItem = navEl.querySelector('.aether-nav-item.active');
    if (!activeItem) return;
    for (let branch = activeItem.parentElement?.closest('details.aether-nav-branch'); branch; branch = branch.parentElement?.closest('details.aether-nav-branch')) {
      setBranch(branch, true, animate);
    }
    syncNavSlider();
  };
  const setMenuOpen = (nextOpen, restoreFocus = false) => {
    const expanded = Boolean(nextOpen) && consoleEl.classList.contains('portrait') && !minimized &&
      !consoleEl.classList.contains('is-resizing') && !consoleEl.classList.contains('layout-transition');
    if (!expanded && (consoleEl.classList.contains('menu-open') || minimized || consoleEl.classList.contains('is-resizing') || consoleEl.classList.contains('layout-transition'))) collapseBranches();
    consoleEl.classList.toggle('menu-open', expanded);
    if (expanded) openActivePath(false);
    menuToggle.setAttribute('aria-expanded', String(expanded));
    menuToggle.setAttribute('aria-label', expanded ? '关闭任务菜单' : '打开任务菜单');
    railEl.inert = consoleEl.classList.contains('portrait') && !expanded;
    contentEl.inert = expanded;
    if (expanded) syncNavSlider();
    if (restoreFocus) menuToggle.focus();
    pageOverlays?.refresh();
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
      rect.width = clamp(displayW, Math.min(minWidth,window.innerWidth-16), Math.max(1,window.innerWidth - 16));
      rect.height = clamp(displayH, Math.min(minHeight,window.innerHeight-16), Math.max(1,window.innerHeight - 16));
      rect.left = clamp(rect.left, -rect.width + 160, Math.max(12, window.innerWidth - 160));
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
        if (!nextPortrait) {
          consoleEl.classList.remove('menu-open');
          contentEl.inert = false;
        }
        if (!nextPortrait && !consoleEl.classList.contains('island-morphing') && typeof railEl.animate === 'function' &&
            !window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) {
          railRevealAnim = railEl.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 240, easing: 'cubic-bezier(.22, .8, .25, 1)' });
        }
      }
      railEl.inert = nextPortrait && !consoleEl.classList.contains('menu-open');
      layoutBtn.title = layout === 'small' ? '切换大布局' : '切换小布局';
      layoutBtn.setAttribute('aria-label', layoutBtn.title);
      layoutBtn.innerHTML = icon(layout === 'small' ? 'maximize' : 'restore');
      if (layoutChanged) host.dispatchEvent(new CustomEvent('aether-layout-change', { detail: { layout } }));
      syncNavSlider();
    }
    syncAuraPosition();
    scrollbar.sync();
    pageOverlays?.refresh();
  };

  const setLayout = (nextLayout) => {
    const target = ['large', 'medium', 'small'].includes(nextLayout) ? nextLayout : 'large';
    if (target === layout && !minimized) return;
    if (minimized) { setMinimized(false); return; }

    const prevRect = consoleEl.getBoundingClientRect();
    const centered = isHorizontallyCentered(prevRect.left, prevRect.width);
    const centerX = prevRect.left + prevRect.width / 2;
    const flipSnapshot = captureResponsiveMotion(consoleEl, layout, target, { open, minimized });
    // Carry the current height across width tiers.
    if (prevRect.height > 0) layoutHeights[target] = prevRect.height;

    layout = target;
    const nextW = targetWidthFor(layout);
    rect.width = nextW;
    if (centered) rect.left = clamp(Math.round(centerX - nextW / 2), 12, Math.max(12, window.innerWidth - nextW - 12));
    else rect.left = clamp(rect.left, 12, Math.max(12, window.innerWidth - nextW - 12));

    delete consoleEl.dataset.resizeAxis;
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

  const homeBarEl = shadow.getElementById('aetherHomeBar');
  installHomeBarGesture({
    barEl: homeBarEl,
    getContentBottom: () => contentEl.getBoundingClientRect().bottom,
    onDismiss: () => setMinimized(true),
    isDisabled: () => minimized
  });
  const layoutCycler = createLayoutCycler({ getLayout: () => layout, setLayout });
  installTitleLayoutCycle({
    element: topbarEl,
    cycler: layoutCycler,
    shouldIgnore: () => !!dragState || !!resizeState || minimized
  });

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
    host.setAttribute('data-aura', currentAura);
    consoleEl.setAttribute('data-aether-theme', themeId);
    consoleEl.setAttribute('data-theme', resolvedMode);
    consoleEl.setAttribute('data-aura', currentAura);
    ballEl.setAttribute('data-aether-theme', themeId);
    ballEl.setAttribute('data-theme', resolvedMode);
    ballEl.setAttribute('data-aura', currentAura);
    islandAuraEl.setAttribute('data-theme', resolvedMode);
    islandAuraEl.setAttribute('data-aether-theme', themeId);
    islandAuraEl.setAttribute('data-aura', currentAura);
    const themeObj = getTheme(themeId);
    const auraObj = getAura(currentAura);
    shadow.getElementById("themeCredit").textContent = themeObj.name.replace("Aether ", "Aether / ");
    if (brand.followTheme) shadow.querySelector(".aether-brand-name").textContent = themeObj.name;
    const builtThemes = typeof AETHER_BUILT_THEMES !== 'undefined' ? AETHER_BUILT_THEMES : ['iris', 'amber'];
    const customThemeCSS = !builtThemes.includes(themeId) ? renderThemeCSS(themeObj) : '';
    const customAuraCSS = (currentAura !== 'default' && currentAura !== 'off') ? renderAuraCSS(auraObj) : '';
    customThemeStyle.textContent = [customThemeCSS, customAuraCSS].filter(Boolean).join('\n');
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

  const setAura = (auraId = 'default') => {
    const resolvedAura = getAura(auraId);
    currentAura = resolvedAura.id;
    applyResolvedAttributes(currentTheme, modeController.getResolved());
    saveState();
    return resolvedAura;
  };

  const setMode = (nextMode) => {const result=modeController.setMode(nextMode);saveState();return result;};

  let completeTimer = null, lastProgress = 0, statusMode = 'pill', slotAnims = [];
  const cancelStatusMorph = () => {
    for (const anim of slotAnims) { anim.onfinish = anim.oncancel = null; anim.cancel(); }
    slotAnims = [];
    statusSlotEl.classList.remove('is-morphing');
    statusSlotEl.style.width = '';
  };
  const clearCompleteTransition = () => {
    clearTimeout(completeTimer); completeTimer = null;
    cancelStatusMorph();
    islandProgressEl.classList.remove('is-complete');
  };
  const morphStatusSlot = (targetMode, onDone = null) => {
    const prevMode = statusMode;
    statusMode = targetMode;
    cancelStatusMorph();
    const reduced = document.hidden || !statusSlotEl.isConnected || typeof statusSlotEl.animate !== 'function' ||
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (reduced || prevMode === targetMode) {
      statusPillEl.hidden = targetMode === 'ring';
      islandProgressEl.hidden = targetMode === 'pill';
      onDone?.();
      return;
    }
    const fromW = statusSlotEl.getBoundingClientRect().width || (prevMode === 'ring' ? 28 : 62);
    let toW = 28;
    if (targetMode === 'pill') {
      const wasHidden = statusPillEl.hidden;
      statusPillEl.hidden = false;
      toW = Math.ceil(statusPillEl.getBoundingClientRect().width) || 62;
      statusPillEl.hidden = wasHidden;
    }
    statusPillEl.hidden = false;
    islandProgressEl.hidden = false;
    statusSlotEl.classList.add('is-morphing');
    statusSlotEl.style.width = `${fromW}px`;

    const isToRing = targetMode === 'ring';
    const dur = isToRing ? 380 : 420;
    const widthAnim = statusSlotEl.animate(
      [{ width: `${fromW}px` }, { width: `${toW}px` }],
      { duration: dur, easing: 'cubic-bezier(.22, 1.06, .36, 1)', fill: 'forwards' }
    );
    const pillAnim = statusPillEl.animate(
      isToRing
        ? [
            { transform: 'translateY(-50%) scaleX(1) scaleY(1)', opacity: 1, filter: 'blur(0px)', transformOrigin: 'left center' },
            { transform: 'translateY(-50%) scaleX(.46) scaleY(.86)', opacity: 0, filter: 'blur(2px)', transformOrigin: 'left center' }
          ]
        : [
            { transform: 'translateY(-50%) scaleX(.48) scaleY(.88)', opacity: 0, filter: 'blur(2px)', transformOrigin: 'left center', offset: 0 },
            { transform: 'translateY(-50%) scaleX(1.03) scaleY(1.01)', opacity: 1, filter: 'blur(0px)', transformOrigin: 'left center', offset: 0.72 },
            { transform: 'translateY(-50%) scaleX(1) scaleY(1)', opacity: 1, filter: 'blur(0px)', transformOrigin: 'left center', offset: 1 }
          ],
      isToRing
        ? { duration: 210, easing: 'cubic-bezier(.4, 0, .2, 1)', fill: 'both' }
        : { duration: 380, delay: 55, easing: 'cubic-bezier(.22, 1, .36, 1)', fill: 'both' }
    );
    const ringAnim = islandProgressEl.animate(
      isToRing
        ? [
            { transform: 'translateY(-50%) scale(.54)', opacity: 0, filter: 'blur(2px)', transformOrigin: 'center center', offset: 0 },
            { transform: 'translateY(-50%) scale(1.08)', opacity: 1, filter: 'blur(0px)', transformOrigin: 'center center', offset: 0.68 },
            { transform: 'translateY(-50%) scale(1)', opacity: 1, filter: 'blur(0px)', transformOrigin: 'center center', offset: 1 }
          ]
        : [
            { transform: 'translateY(-50%) scale(1)', opacity: 1, filter: 'blur(0px)', transformOrigin: 'center center' },
            { transform: 'translateY(-50%) scale(.6)', opacity: 0, filter: 'blur(2px)', transformOrigin: 'center center' }
          ],
      isToRing
        ? { duration: 360, delay: 45, easing: 'cubic-bezier(.22, 1, .36, 1)', fill: 'both' }
        : { duration: 210, easing: 'cubic-bezier(.4, 0, .2, 1)', fill: 'both' }
    );
    slotAnims = [widthAnim, pillAnim, ringAnim];
    widthAnim.onfinish = () => {
      if (!slotAnims.includes(widthAnim)) return;
      cancelStatusMorph();
      statusPillEl.hidden = isToRing;
      islandProgressEl.hidden = !isToRing;
      onDone?.();
    };
  };

  const setThinking = (active, { progress = null, label = null, completed = false } = {}) => {
    const wasThinking = thinking;
    thinking = Boolean(active);
    ballEl.classList.toggle('is-thinking', thinking);
    const indeterminate = thinking && (progress === null || progress < 0 || !Number.isFinite(progress));
    const ballPct = thinking ? (indeterminate ? 12 : Math.max(2,clamp(progress, 0, 100))) : 0;
    ballEl.classList.toggle('indeterminate', indeterminate);
    ballArcEl.style.strokeDashoffset = String(2 * Math.PI * 28 * (1 - ballPct / 100));
    ballEl.setAttribute('aria-label', thinking ? (indeterminate ? '打开控制台 · 任务运行中' : `打开控制台 · 任务进度 ${Math.round(ballPct)}%`) : '打开控制台');

    if (thinking) {
      clearCompleteTransition();
      statusPillTextEl.textContent = label || '运行中';
      const pct = indeterminate ? 28 : clamp(Math.round(progress), 0, 100);
      lastProgress = indeterminate ? 0 : pct;
      islandArcEl.style.strokeDashoffset = String(69.115 * (1 - Math.max(6,pct) / 100));
      islandPctEl.textContent = indeterminate ? '…' : `${pct}%`;
      islandProgressEl.classList.toggle('indeterminate', indeterminate);
      morphStatusSlot('ring');
    } else if (completed || (wasThinking && lastProgress >= 100)) {
      lastProgress = 0;
      clearCompleteTransition();
      islandProgressEl.classList.remove('indeterminate');
      islandArcEl.style.strokeDashoffset = '0';
      islandPctEl.textContent = '100%';
      morphStatusSlot('ring');
      void islandProgressEl.offsetWidth;
      islandProgressEl.classList.add('is-complete');
      const idleLabel = label || '空闲';
      completeTimer = setTimeout(() => {
        completeTimer = null;
        statusPillTextEl.textContent = idleLabel;
        morphStatusSlot('pill', () => islandProgressEl.classList.remove('is-complete'));
      }, 1350);
    } else {
      lastProgress = 0;
      clearCompleteTransition();
      statusPillTextEl.textContent = label || '空闲';
      morphStatusSlot('pill');
    }
    syncAuraPosition();
  };

  let taskState = {status:"idle"};
  const setTaskState = (next = {}) => {
    taskState = {...next};
    const running = next.status === "running", paused = next.status === "paused";
    const done = next.status === "completed" || next.status === "done";
    const known = Number.isFinite(next.total) && next.total > 0 && Number.isFinite(next.completed);
    const pct = known ? clamp(next.completed / next.total * 100,0,100) : null;
    const label = [next.name || (paused ? "已暂停" : running ? "运行中" : "空闲"), known ? next.completed+"/"+next.total : running ? "…" : ""].filter(Boolean).join(" ");
    setThinking(running,{progress:pct,label:done ? "空闲" : label,completed:done});
    consoleEl.dataset.taskState = done ? "idle" : (next.status || "idle");
    if(paused && known){ ballArcEl.style.strokeDashoffset=String(2*Math.PI*28*(1-pct/100)); statusPillEl.hidden=true; islandProgressEl.hidden=false; islandPctEl.textContent=Math.round(pct)+"%"; islandArcEl.style.strokeDashoffset=String(69.115*(1-pct/100)); }
    for(const item of navEl.querySelectorAll("[data-page]")) item.classList.toggle("task-running",running && item.dataset.page===next.moduleId);
    const runningRoot = running && next.moduleId ? topBranchForPage.get(next.moduleId) : null;
    for(const item of navCollapsedEl.querySelectorAll(".aether-nav-collapsed-item")) item.classList.toggle("task-running", Boolean(runningRoot && item.dataset.branchKey === runningRoot));
    pageOverlays?.refresh();
  };
  const setPageState = (label, tone="muted") => {const el=shadow.getElementById("pageState");el.textContent=label||"";el.hidden=!label;el.dataset.tone=tone;};

  const applyMinimizedState = (next) => {
    minimized = Boolean(next);
    consoleEl.classList.toggle('minimized', minimized);
    minBtn.innerHTML = icon(minimized ? 'chevron' : 'minus');
    minBtn.title = minimized ? '展开操作台' : '收起至灵动岛';
    setMenuOpen(false);
    saveState();
  };

  const applyOpenState = (next) => {
    open = Boolean(next);
    consoleEl.classList.toggle('is-hidden', !open);
    ballEl.hidden = open;
    if (open) applyGeometry();
    else syncAuraPosition();
    pageOverlays?.refresh();
    saveState();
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

  const setMinimized = (next, opts) => { delete consoleEl.dataset.resizeAxis; clearTimeout(layoutTimer); consoleEl.classList.remove('layout-transition'); cancelAnimationFrame(auraFrame); auraFrame=0; morphController.animateMinimized(next, opts); };
  const setOpen = (next) => {if (!next) collapseBranches(false); clearDepthHandoff(contentEl);morphController.animateWindowToBall(next);};

  let currentDepthDuration = depthDuration;
  let pageCleanup = null;
  const navigate = (pageId, { force = false, axis = 'x' } = {}) => {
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
    saveState();

    crumbEl.textContent = page.label || page.title || page.id;
    for (const btn of navEl.querySelectorAll('.aether-nav-item')) {
      const active = btn.dataset.page === page.id;
      btn.classList.toggle('active', active);
      if (active) btn.setAttribute('aria-current','page'); else btn.removeAttribute('aria-current');
    }
    const activeRoot = topBranchForPage.get(page.id);
    for (const item of navCollapsedEl.querySelectorAll('.aether-nav-collapsed-item')) {
      item.classList.toggle('active', Boolean(activeRoot && item.dataset.branchKey === activeRoot));
    }
    setMenuOpen(false);
    requestAnimationFrame(syncNavSlider);

    autoSave.flushPending();
    pageOverlays?.destroy(); pageOverlays=null;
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

    const direction = axis === 'x' ? -1 : (prevIndex < 0 || targetIndex >= prevIndex ? 1 : -1);
    animateDepthTransition(contentEl, stage, { direction, duration: currentDepthDuration, axis });
    contentEl.scrollTop = 0;
    if(page.logDock || page.floatingActions?.length){
      const source=page.logDock?.selector?stage.querySelector(page.logDock.selector):null;
      pageOverlays=createPageOverlays(contentEl.parentElement,contentEl,{
        source, title:page.logDock?.title,actions:page.floatingActions||[],
        getState:()=>({visible:open&&!minimized&&!consoleEl.classList.contains('menu-open')&&!consoleEl.classList.contains('is-resizing'),running:taskState.status==='running'&&(!taskState.moduleId||taskState.moduleId===page.id),paused:taskState.status==='paused'&&(!taskState.moduleId||taskState.moduleId===page.id)}),
        onAction:id=>{if(id==='top')contentEl.scrollTo({top:0,behavior:'smooth'});else page.onFloatingAction?.(id,api);}
      });
      const overlays=pageOverlays;
      for(const animation of contentEl.getAnimations?.()||[])animation.finished.then(()=>overlays.refresh(),()=>overlays.refresh());
    }
    toTopEl.classList.remove('visible');
    requestAnimationFrame(() => scrollbar.sync());
  };

  const renderNavIcon = (page) => (typeof page.iconSvg === 'string' && page.iconSvg.trim() ? page.iconSvg : icon(page.icon || 'layers'));
  const topBranchForPage = new Map();
  const indexTopBranch = (node, rootKey) => {
    if (Array.isArray(node.children)) {
      for (const child of node.children) indexTopBranch(child, rootKey);
    } else if (node?.id) {
      topBranchForPage.set(node.id, rootKey);
    }
  };
  for (const topDef of pageDefinitions) {
    const key = topDef.id || topDef.label || '';
    indexTopBranch(topDef, key);
    const item = document.createElement('div');
    item.className = 'aether-nav-item aether-nav-collapsed-item';
    item.dataset.branchKey = key;
    item.innerHTML = renderNavIcon(topDef);
    navCollapsedEl.append(item);
  }
  const addNav = (page,parent) => {
    const btn=document.createElement('button');btn.type='button';btn.className='aether-nav-item';btn.dataset.page=page.id;
    btn.insertAdjacentHTML('afterbegin',renderNavIcon(page));
    const label=document.createElement('span');label.className='aether-nav-label';label.textContent=page.label||page.title||page.id;
    btn.append(label);
    btn.addEventListener('click',()=>navigate(page.id));parent.append(btn);
  };
  const buildNav = (definitions, parent) => {
    for (const page of definitions) {
      if (!Array.isArray(page.children)) { addNav(page,parent); continue; }
      const branch=document.createElement('details');branch.className='aether-nav-branch';
      const summary=document.createElement('summary');summary.className='aether-nav-item';
      summary.insertAdjacentHTML('afterbegin',renderNavIcon(page));
      const label=document.createElement('span');label.className='aether-nav-label';label.textContent=page.label||page.id;summary.append(label);
      summary.insertAdjacentHTML('beforeend', icon('chevron', 'aether-nav-branch-chevron'));
      branch.append(summary);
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
          ? Math.max(minWidth, Math.min(s.centerX - 8, window.innerWidth - s.centerX - 8) * 2)
          : Math.max(minWidth, s.edge.includes('left') ? s.right - 8 : window.innerWidth - s.left - 8);
        const dx = (e.clientX - s.x) * (s.edge.includes('left') ? -1 : 1);
        resizePreviewWidth = clamp(s.w + (s.centered ? dx * 2 : dx), Math.min(minWidth, maxW), maxW);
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
        const maxH = Math.max(minHeight, s.edge.includes('top') ? s.bottom - 8 : window.innerHeight - s.top - 8);
        const dy = (e.clientY - s.y) * (s.edge.includes('top') ? -1 : 1);
        const nextH = clamp(s.h + dy, Math.min(minHeight, maxH), maxH);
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
      const snapMotion = s.axis !== 'height'
        ? captureResponsiveMotion(consoleEl, layout, layout, { open, minimized, allowSameLayout: true })
        : null;
      resizeState = null;
      resizePreviewWidth = null;
      consoleEl.classList.remove('is-resizing');
      consoleEl.style.removeProperty('--aether-resize-cursor');
      if (s.axis !== 'height') {
        const settledW = targetWidthFor(layout);
        if (s.centered) rect.left = clamp(Math.round(s.centerX - settledW / 2), 12, Math.max(12, window.innerWidth - settledW - 12));
        else if (s.edge.includes('left')) rect.left = clamp(Math.round(s.right - settledW), 12, Math.max(12, window.innerWidth - settledW - 12));
      }
      consoleEl.dataset.resizeAxis = s.axis;
      consoleEl.classList.add('layout-transition');
      applyGeometry();
      if (snapMotion) finishResponsiveMotion(consoleEl, snapMotion);
      clearTimeout(layoutTimer);
      layoutTimer = setTimeout(() => {
        consoleEl.classList.remove('layout-transition');
        delete consoleEl.dataset.resizeAxis;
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
      delete consoleEl.dataset.resizeAxis;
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
        const heightSnap = captureResponsiveMotion(consoleEl, layout, layout, { open, minimized, allowSameLayout: true });
        const maxH = Math.min(820, Math.max(minWidth, window.innerHeight - 24));
        const minH = Math.min(540, maxH);
        layoutHeights[layout] = before.height >= maxH - 16 ? minH : maxH;
        if (edge.includes('top')) rect.top = clamp(before.bottom-layoutHeights[layout],8,Math.max(8,window.innerHeight-layoutHeights[layout]-8));
        consoleEl.dataset.resizeAxis = axis;
        consoleEl.classList.add('layout-transition');
        applyGeometry();
        if (heightSnap) finishResponsiveMotion(consoleEl, heightSnap);
        clearTimeout(layoutTimer);
        layoutTimer = setTimeout(() => {consoleEl.classList.remove('layout-transition');delete consoleEl.dataset.resizeAxis;syncAuraPosition();}, 360);
      }
      applyGeometry(); saveState();
    });
  }

  /* ---------- Draggable 3D Floating Ball (5px Drag Threshold) ---------- */
  const applyBallPos = () => {
    const bw = ballEl.offsetWidth || 64;
    const bh = ballEl.offsetHeight || 64;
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
  menuBackdrop.addEventListener('click', () => setMenuOpen(false, true));
  railEl.addEventListener('mouseenter', () => { openActivePath(false); syncNavSlider(); });
  railEl.addEventListener('mouseleave', () => {
    collapseBranches();
    if (consoleEl.classList.contains('portrait') && consoleEl.classList.contains('menu-open')) setMenuOpen(false);
  });
  consoleEl.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && consoleEl.classList.contains('menu-open')) {
      e.preventDefault();
      setMenuOpen(false, true);
    }
  });
  const stopIslandRestore = installIslandRestoreGesture({
    consoleEl,
    topbarEl,
    isMinimized: () => minimized,
    onRestore: (opts) => setMinimized(false, opts)
  });
  shadow.getElementById('brandBtn').addEventListener('click', () => {
    if (pages[0]) navigate(pages[0].id);
  });

  let scrollTimer;
  contentEl.addEventListener('scroll', () => {
    consoleEl.classList.add('content-scrolling');
    clearTimeout(scrollTimer);
    scrollTimer=setTimeout(()=>consoleEl.classList.remove('content-scrolling'),140);
    toTopEl.classList.toggle('visible', contentEl.scrollTop > 160&&!pageOverlays?.controls);
  }, { passive: true });
  toTopEl.addEventListener('click', () => {
    contentEl.scrollTo({ top: 0, behavior: 'smooth' });
  });

  const onHotkey = (e) => {
    if (!resolvedHotkey) return;
    if (Boolean(e.altKey) !== resolvedHotkey.alt || Boolean(e.shiftKey) !== resolvedHotkey.shift ||
        Boolean(e.ctrlKey) !== resolvedHotkey.ctrl || Boolean(e.metaKey) !== resolvedHotkey.meta) return;
    const keyMatch = (resolvedHotkey.code && e.code === resolvedHotkey.code) ||
      (resolvedHotkey.key && e.key?.toLowerCase() === resolvedHotkey.key);
    if (keyMatch) {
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
  const onWinResize = () => { clearDepthHandoff(contentEl); applyBallPos(); applyGeometry(); };
  const hostObserver = restoreHost && typeof MutationObserver !== "undefined" ? new MutationObserver(()=>{if(!host.isConnected && container.isConnected)container.append(host);}) : null;
  hostObserver?.observe(container,{childList:true});
  window.visualViewport?.addEventListener("resize",onWinResize);
  window.addEventListener("pageshow",onWinResize);
  window.addEventListener('resize', onWinResize);

  const cleanupSprings = installSpringControls(shadow);
  const cleanupDetails = installDetailsMotion(shadow);
  const cleanupSelects = installDecoupledSelects(shadow);
  const cleanupAuraDialogs = installAuraDialogs(shadow, { getAnchor: () => consoleEl });
  const cleanupTextSelection = installSlowTextSelection(shadow);

  const api = {
    host,
    shadow,
    consoleEl,
    contentEl,
    setTheme,
    setAura,
    getTheme: () => getTheme(currentTheme),
    setMode,
    getMode: () => modeController.getMode(),
    getResolvedMode: () => modeController.getResolved(),
    setLayout,
    getLayout: () => layout,
    setThinking,
    setTaskState,
    setPageState,
    getTaskState:()=>({...taskState}),
    shortcutsEl:shadow.getElementById("shortcuts"),
    setMinimized,
    setOpen,
    navigate,
    setDepthDuration(value) { if ([480,720,960,1320].includes(value)) currentDepthDuration=value; },
    getDepthDuration: () => currentDepthDuration,
    getDiagnostics: () => ({open,minimized,thinking,layout,hidden:document.hidden,domNodes:shadow.querySelectorAll('*').length,activeAnimations:shadow.getAnimations?.().filter(a=>a.playState==='running').length ?? Array.from(shadow.querySelectorAll('*')).reduce((n,e)=>n+(e.getAnimations?.().filter(a=>a.playState==='running').length||0),0)}),
    toast,
    confirm,
    autoSave,
    destroy() {
      if (!aetherInstances.has(host)) return;
      autoSave.flushPending();
      pageOverlays?.destroy();pageOverlays=null;
      pageCleanup?.(); pageCleanup=null;
      stateWriter.safeFlush(); unbindAutoSave(); autoSave.destroy(); hostObserver?.disconnect();
      window.visualViewport?.removeEventListener("resize",onWinResize);window.removeEventListener("pageshow",onWinResize);
      clearTimeout(layoutTimer); clearTimeout(scrollTimer); clearCompleteTransition(); cancelAnimationFrame(auraFrame);
      clearDepthHandoff(contentEl); railRevealAnim?.cancel();
      setAuraVisible(false,true); toast.destroy(); confirm.destroy();
      morphController.cancel();
      shadow.querySelectorAll("*").forEach(el=>el.getAnimations?.().forEach(a=>a.cancel()));
      aetherInstances.delete(host);
      scrollbar.destroy();
      cleanupSprings();
      cleanupDetails();
      cleanupSelects.destroy?.();
      cleanupAuraDialogs();
      cleanupTextSelection();
      stopIslandRestore();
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
  if(saved.minimized===true) applyMinimizedState(true);
  if(saved.open===false) applyOpenState(false);
  applyGeometry();
  const clearBooting = () => consoleEl.classList.remove('is-booting');
  if (typeof requestAnimationFrame === 'function') {
    requestAnimationFrame(() => requestAnimationFrame(clearBooting));
  } else {
    clearBooting();
  }
  onVisibility();
  if (currentPageId) navigate(currentPageId);

  return api;
}

  const api = {
    AETHER_VERSION,
    AETHER_BUILT_THEMES,
    AETHER_CSS,
    AETHER_TOKENS_CSS,
    BUILTIN_THEMES,
    DEFAULT_THEME,
    registerTheme,
    getTheme,
    listThemes,
    renderThemeCSS,
    BUILTIN_AURAS,
    registerAura,
    getAura,
    listAuras,
    renderAuraCSS,
    VALID_MODES,
    normalizeMode,
    resolveMode,
    createModeController,
    AETHER_SPRING_PRESETS,
    triggerCheckboxUncheck,
    sampleIslandSpring,
    sampleSpringFrames,
    installSpringControls,
    DEPTH_TURN_SPEEDS,
    computeDepthTravel,
    computeDepthTravelY,
    clearDepthHandoff,
    animateDepthTransition,
    createWindowMorphController,
    captureResponsiveMotion,
    finishResponsiveMotion,
    animateReorder,
    installDetailsMotion,
    installSlowTextSelection,
    installOverlayScrollbar,
    syncScrollRatio,
    AETHER_ICONS,
    registerIcons,
    scopeSvgIds,
    icon,
    createToastManager,
    createConfirmDialog,
    createVirtualQueue,
    createIncrementalLog,
    setConditionalVisible,
    setConditionalGroup,
    resizeConditionalContent,
    animateRowFold,
    computePopupPosition,
    createDateRangePicker,
    createTimePicker,
    createDateTimePicker,
    createDateTimeRangePicker,
    createSegmentedControl,
    createTaskToolbar,
    AETHER_GEOMETRY,
    AETHER_WINDOW_SIZES,
    computeResizeGeometry,
    computeDragPosition,
    computeBallTransitionFrames,
    resolveResizeLayout,
    computeResizeMaxWidth,
    computeResizeMaxHeight,
    RESIZE_LAYOUT_THRESHOLDS,
    computeWindowAuraGeometry,
    isWindowAuraVisible,
    createRadioCards,
    createStepper,
    createTagEditor,
    createSearchBox,
    createSortableList,
    createFloatingActions,
    createLogDock,
    createPageOverlays,
    limitText,
    installDecoupledSelects,
    createNavSlider,
    installAuraDialogs,
    installHomeBarGesture,
    createLayoutCycler,
    installTitleLayoutCycle,
    installIslandRestoreGesture,
    createAutoSaveManager,
    createAetherConsole
  };
  globalScope.AetherUI = api;
})(typeof unsafeWindow !== 'undefined' ? unsafeWindow : globalThis);
