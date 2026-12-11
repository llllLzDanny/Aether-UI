// ==UserScript==
// @name         Aether Amber · Printer 示例
// @namespace    https://github.com/llllLzDanny/Aether-UI
// @version      2.0.2
// @description  Amber 单主题产物示例：结构、组件与动效与 Iris 完全一致，仅颜色不同。
// @match        *://*/*
// @require      https://cdn.jsdelivr.net/gh/llllLzDanny/Aether-UI@v2.0.2/dist/amber/aether-ui.iife.js
// @grant        none
// ==/UserScript==

(function () {
  'use strict';

  const ui = AetherUI.createAetherConsole({
    // Amber 产物默认就是 amber；显式写出便于阅读。
    theme: 'amber',
    mode: 'system',
    layout: 'large',
    brand: {
      eyebrow: 'Aether Amber',
      name: '打印工作台',
      version: '1.0.0',
      author: 'Danny Liang',
      icon: 'spark'
    },
    statusText: 'Amber 单主题产物',
    ballLabel: 'Amber',
    pages: [
      {
        id: 'home',
        label: '打印',
        title: '打印工作台',
        icon: 'home',
        render(stage, api) {
          stage.innerHTML = `
            <div class="aether-card elevated">
              <h3 class="aether-card-title">Amber 主题</h3>
              <p class="aether-card-sub">此脚本只加载 dist/amber，不会包含 Iris 的配色。</p>
              <div class="aether-row">
                <button class="aether-btn primary" id="print">开始打印</button>
                <button class="aether-btn ghost" id="settings">打印设置</button>
              </div>
              <div class="aether-field">
                <label class="aether-label">纸张</label>
                <select class="aether-select" id="paper">
                  <option>A4</option>
                  <option>Letter</option>
                </select>
              </div>
            </div>
          `;
          stage.querySelector('#print').onclick = () => api.toast('打印任务已加入队列', 'success');
          stage.querySelector('#settings').onclick = () => api.toast('打开打印设置', 'info');
          return () => {};
        }
      }
    ]
  });

  // 单主题产物内，显式切换另一主题会被回退到 amber。
  window.__aetherAmberDemo = ui;
})();
