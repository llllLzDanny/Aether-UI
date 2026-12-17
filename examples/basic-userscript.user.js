// ==UserScript==
// @name         Aether UI Starter Script
// @namespace    https://github.com/llllLzDanny/Aether-UI
// @version      2.2.19
// @description  Minimal Tampermonkey userscript built with Aether UI (Neumorphic Materiality × AI Thinking Aura)
// @author       Danny Liang
// @match        *://*/*
// @require      https://cdn.jsdelivr.net/gh/llllLzDanny/Aether-UI@v2.2.19/dist/iris/aether-ui.iife.js
// @grant        none
// ==/UserScript==

(function () {
  'use strict';

  const ui = AetherUI.createAetherConsole({
    theme: 'iris',     // 'iris' (Aether Iris · 鸢尾蓝粉) | 'amber' (Aether Amber · 琥珀暖金)
    mode: 'system',    // 'light' | 'dark' | 'system'
    brand: {
      eyebrow: 'Aether UI',
      name: 'My Ops Console',
      version: '1.0.0',
      author: 'Danny Liang',
      icon: 'spark'
    },
    statusText: 'Connected',
    ballLabel: 'Aether',
    pages: [
      {
        id: 'overview',
        label: 'Overview',
        title: 'AI Operations Console',
        subtitle: 'Neumorphic Materiality × AI Thinking Aura',
        icon: 'home',
        render(stage, api) {
          stage.innerHTML = `
            <div class="aether-page-head">
              <div class="aether-eyebrow"><span class="aether-eyebrow-dot" aria-hidden="true"></span>Aether UI · Ready</div>
              <h1>Welcome to Your Userscript Console</h1>
              <p>Switch between Iris and Amber themes, or trigger the AI thinking aura on the Dynamic Island.</p>
            </div>
            <div class="aether-grid">
              <div class="aether-card elevated aether-thinking" id="demoCard">
                <h3 class="aether-card-title">AI Thinking Aura</h3>
                <p class="aether-card-sub">Toggle the animated conic-gradient halo across cards, Dynamic Island, and the 3D floating ball.</p>
                <div class="aether-row">
                  <button class="aether-btn primary" id="runBtn" type="button">Run AI Task</button>
                  <button class="aether-btn" id="islandBtn" type="button">Dynamic Island</button>
                </div>
              </div>
              <div class="aether-card">
                <h3 class="aether-card-title">Theme &amp; Mode</h3>
                <p class="aether-card-sub">Themes only alter color tokens — geometry and motion stay identical.</p>
                <div class="aether-row">
                  <button class="aether-btn sm" id="irisBtn" type="button">Aether Iris</button>
                  <button class="aether-btn sm" id="amberBtn" type="button">Aether Amber</button>
                </div>
              </div>
            </div>
          `;
          let busy = false;
          stage.querySelector('#runBtn').addEventListener('click', () => {
            busy = !busy;
            stage.querySelector('#demoCard').classList.toggle('is-thinking', busy);
            api.setThinking(busy, { progress: busy ? 68 : null, label: busy ? 'AI Thinking…' : 'Idle' });
            api.toast(busy ? 'AI Thinking Aura activated' : 'Task completed', busy ? 'info' : 'success');
          });
          stage.querySelector('#islandBtn').addEventListener('click', () => api.setMinimized(true));
          stage.querySelector('#irisBtn').addEventListener('click', () => api.setTheme('iris'));
          stage.querySelector('#amberBtn').addEventListener('click', () => api.setTheme('amber'));
        }
      }
    ]
  });

  console.log('[Aether UI] Mounted console:', ui.getTheme().name, ui.getMode());
})();
