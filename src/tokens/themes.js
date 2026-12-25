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

export const BUILTIN_THEMES = {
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
export const STRUCTURE_THEME_OVERRIDES = {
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

export const DEFAULT_THEME = (BUILT_THEME_IDS && BUILT_THEME_IDS[0]) || 'iris';

export function registerTheme(id, definition) {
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

export function getTheme(id = DEFAULT_THEME) {
  if (customThemes.has(id)) return customThemes.get(id);
  if (!builtinAllowed(id)) id = DEFAULT_THEME;
  return BUILTIN_THEMES[id] || BUILTIN_THEMES[DEFAULT_THEME];
}

export function listThemes() {
  return [...Object.values(BUILTIN_THEMES).filter((theme) => builtinAllowed(theme.id)), ...customThemes.values()];
}

export function renderThemeCSS(themeDef) {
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
