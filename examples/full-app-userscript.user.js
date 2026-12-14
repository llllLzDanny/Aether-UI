// ==UserScript==
// @name         Aether UI Full App Template
// @namespace    https://github.com/llllLzDanny/Aether-UI
// @version      2.2.0-beta1
// @description  Zero-CSS-shell Tampermonkey app template with multi-page nav, aura <dialog>, Toast/Confirm, LogDock, and persistence.
// @author       Danny Liang
// @match        *://*/*
// @require      https://cdn.jsdelivr.net/gh/llllLzDanny/Aether-UI@v2.2.0-beta1/dist/iris/aether-ui.iife.js
// @grant        none
// ==/UserScript==

(function () {
  'use strict';

  const STORAGE_KEY = 'aether-full-app-template:v1';
  const state = {
    targets: ['DEMO-001', 'DEMO-002'],
    logs: []
  };

  const ui = AetherUI.createAetherConsole({
    id: 'aether-full-app-host',
    theme: 'iris',
    mode: 'system',
    brand: {
      eyebrow: 'Aether UI',
      name: 'Ops Template',
      version: '1.0.0',
      author: 'Danny Liang',
      icon: 'spark'
    },
    statusText: `${location.hostname || 'local'} Connected`,
    ballLabel: 'Ops',
    persistence: {
      load() {
        try { return JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}'); } catch { return {}; }
      },
      save(value) {
        try { localStorage.setItem(STORAGE_KEY, JSON.stringify(value)); } catch {}
      }
    },
    pages: [
      {
        id: 'overview',
        label: 'Overview',
        title: 'Console Overview',
        subtitle: 'Zero hand-written shell CSS — powered entirely by Aether UI',
        icon: 'home',
        render(stage, api) {
          stage.innerHTML = `
            <div class="aether-page-head">
              <div class="aether-eyebrow">Starter Template</div>
              <h1>Multi-Page Userscript Console</h1>
              <p>Open a native <code>&lt;dialog&gt;</code> to get host-clamped aura blur automatically, or trigger confirm &amp; toast flows.</p>
            </div>
            <div class="aether-grid">
              <div class="aether-card elevated">
                <h3 class="aether-card-title">Secondary Aura Dialog</h3>
                <p class="aether-card-sub">Automatically centres on the console window, blurs only the host, and shrinks inside small layouts.</p>
                <div class="aether-row">
                  <button class="aether-btn primary" id="openDialogBtn" type="button">Add Target</button>
                  <button class="aether-btn danger" id="confirmClearBtn" type="button">Clear List</button>
                </div>
              </div>
              <div class="aether-card">
                <h3 class="aether-card-title">Targets (<span id="targetCount"></span>)</h3>
                <p class="aether-card-sub" id="targetSummary"></p>
              </div>
            </div>
            <dialog class="aether-card" id="targetDialog" style="width:min(420px,100%);padding:18px;">
              <h3 class="aether-card-title" style="margin:0 0 8px;">Add Target ID</h3>
              <p class="aether-card-sub" style="margin:0 0 12px;">Enter an item ID to append to the active batch.</p>
              <input class="aether-input" id="targetInput" type="text" placeholder="e.g. DEMO-003" style="width:100%;margin-bottom:14px;">
              <div class="aether-row" style="justify-content:flex-end;">
                <button class="aether-btn" id="cancelDialogBtn" type="button">Cancel</button>
                <button class="aether-btn primary" id="saveDialogBtn" type="button">Confirm</button>
              </div>
            </dialog>
          `;

          const countEl = stage.querySelector('#targetCount');
          const summaryEl = stage.querySelector('#targetSummary');
          const dialog = stage.querySelector('#targetDialog');
          const input = stage.querySelector('#targetInput');

          const syncTargets = () => {
            countEl.textContent = String(state.targets.length);
            summaryEl.textContent = state.targets.length ? state.targets.join(', ') : 'No targets yet.';
          };
          syncTargets();

          stage.querySelector('#openDialogBtn').addEventListener('click', () => {
            input.value = '';
            dialog.showModal();
            input.focus();
          });
          stage.querySelector('#cancelDialogBtn').addEventListener('click', () => dialog.close());
          stage.querySelector('#saveDialogBtn').addEventListener('click', () => {
            const value = input.value.trim();
            if (!value) {
              api.toast('Please enter a target ID', 'warn');
              return;
            }
            state.targets.push(value);
            syncTargets();
            dialog.close();
            api.toast(`Added ${value}`, 'success');
          });
          stage.querySelector('#confirmClearBtn').addEventListener('click', async () => {
            const ok = await api.confirm({
              title: 'Clear all targets?',
              message: `This will remove ${state.targets.length} item(s) from the current session.`,
              confirmText: 'Clear',
              danger: true
            });
            if (!ok) return;
            state.targets = [];
            syncTargets();
            api.toast('Target list cleared', 'info');
          });
        }
      },
      {
        id: 'runner',
        label: 'Task Runner',
        title: 'Batch Runner & Log Dock',
        subtitle: 'Demonstrates AI Thinking Aura progress + live LogDock',
        icon: 'play',
        render(stage, api) {
          stage.innerHTML = `
            <div class="aether-page-head">
              <div class="aether-eyebrow">Execution</div>
              <h1>Task Runner</h1>
              <p>Run a simulated batch job with Dynamic Island progress and synchronized log dock output.</p>
            </div>
            <div class="aether-card elevated">
              <div class="aether-row" style="margin-bottom:12px;">
                <button class="aether-btn primary" id="startJobBtn" type="button">Start Batch</button>
                <button class="aether-btn" id="toggleDockBtn" type="button">Toggle Log Dock</button>
              </div>
              <pre id="jobLogSource" style="margin:0;min-height:96px;max-height:180px;overflow:auto;font:12px/1.6 ui-monospace,monospace;"></pre>
            </div>
          `;

          const logSource = stage.querySelector('#jobLogSource');
          const dock = AetherUI.createLogDock(stage, logSource, {
            title: 'Live Execution Log',
            hint: 'Synced',
            initialVisible: false
          });
          let dockVisible = false;
          let timer = null;

          const appendLog = (line) => {
            const stamp = new Date().toTimeString().slice(0, 8);
            state.logs.push(`[${stamp}] ${line}`);
            logSource.textContent = state.logs.join('\n');
          };
          logSource.textContent = state.logs.join('\n');

          stage.querySelector('#toggleDockBtn').addEventListener('click', () => {
            dockVisible = !dockVisible;
            dock.setVisible(dockVisible);
          });

          stage.querySelector('#startJobBtn').addEventListener('click', () => {
            if (timer) return;
            const items = state.targets.length ? state.targets : ['DEMO-001'];
            let index = 0;
            api.setThinking(true, { progress: 0, label: 'Running…' });
            appendLog(`Started batch (${items.length} item(s))`);
            timer = setInterval(() => {
              const item = items[index++];
              const pct = Math.round((index / items.length) * 100);
              appendLog(`Processed ${item} (${pct}%)`);
              api.setThinking(index < items.length, {
                progress: index < items.length ? pct : null,
                label: index < items.length ? `Running ${pct}%` : 'Idle'
              });
              if (index >= items.length) {
                clearInterval(timer);
                timer = null;
                appendLog('Batch finished');
                api.toast('Batch finished', 'success');
              }
            }, 600);
          });

          return () => {
            if (timer) clearInterval(timer);
            dock.destroy();
          };
        }
      }
    ]
  });

  console.log('[Aether UI Template] Mounted:', ui.getTheme().name, ui.getMode());
})();
