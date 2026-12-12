/**
 * Aether UI · Iris computed-style baseline.
 *
 * Captures every --aether-* token plus a set of component computed styles in
 * light and dark, so component extraction cannot silently change the baseline.
 *
 * Usage: node tests/visual.mjs [--update]
 */
import fs from 'node:fs';

const { chromium } = await import(process.env.AETHER_PLAYWRIGHT || 'playwright-core');
const themeArg = process.argv.find((arg) => arg.startsWith('--theme='))?.split('=')[1];
const theme = themeArg === 'amber' ? 'amber' : 'iris';
const baselineFile = new URL(`./contracts/${theme}-visual-baseline.json`, import.meta.url);
const update = process.argv.includes('--update');

const browser = await chromium.launch({ executablePath: process.env.AETHER_CHROME || undefined, headless: true, args: ['--allow-file-access-from-files'] });
const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
await page.goto(new URL(`../examples/playground.html?theme=${theme}`, import.meta.url).href);
await page.waitForFunction(() => window.__aetherPlayground);
await page.waitForTimeout(300);

async function capture(mode) {
  await page.evaluate((mode) => {
    const a = window.__aetherPlayground;
    a.setMode(mode);
  }, mode);
  // Theme switches animate colours; wait for the theme attribute plus all
  // finite transitions/animations to finish before capturing.
  await page.waitForFunction((mode) => window.__aetherPlayground.consoleEl.dataset.theme === mode, mode);
  await page.evaluate(async () => {
    const a = window.__aetherPlayground;
    const root = a.shadow;
    for (let i = 0; i < 40; i++) {
      const running = root.getAnimations({ subtree: true }).filter((animation) => {
        if (animation.playState !== 'running') return false;
        const timing = animation.effect?.getTiming?.();
        return timing?.iterations !== Infinity;
      });
      if (!running.length) return;
      await new Promise((resolve) => setTimeout(resolve, 100));
    }
  });
  return page.evaluate(() => {
    const a = window.__aetherPlayground;
    const root = a.shadow;
    const style = getComputedStyle(a.consoleEl);
    const tokens = {};
    for (const prop of style) if (prop.startsWith('--aether-')) tokens[prop] = style.getPropertyValue(prop);
    const pick = (selector, props) => {
      const node = root.querySelector(selector);
      if (!node) return null;
      const computed = getComputedStyle(node);
      return Object.fromEntries(props.map((prop) => [prop, computed[prop]]));
    };
    return {
      tokens,
      console: pick('.aether-console', ['backgroundColor', 'backgroundImage', 'boxShadow', 'borderRadius']),
      brand: pick('.aether-brand-mark', ['backgroundImage', 'boxShadow']),
      nav: pick('.aether-nav-item.active', ['backgroundColor', 'backgroundImage', 'boxShadow', 'color']),
      primary: pick('.aether-btn.primary', ['backgroundImage', 'boxShadow', 'color', 'borderRadius']),
      card: pick('.aether-card', ['backgroundColor', 'boxShadow', 'borderRadius']),
      input: pick('.aether-input', ['backgroundColor', 'boxShadow', 'borderColor']),
      pill: pick('.aether-pill', ['backgroundColor', 'color', 'borderRadius']),
      details: pick('.aether-details > summary', ['backgroundColor', 'borderRadius', 'transition']),
      transitions: {
        console: style.transition,
        nav: getComputedStyle(root.querySelector('.aether-nav-item.active')).transition,
        button: getComputedStyle(root.querySelector('.aether-btn.primary')).transition
      }
    };
  });
}

const current = { light: await capture('light'), dark: await capture('dark') };
await browser.close();

const normalize = (value) => String(value ?? '').replace(/\s+/g, ' ').replace(/\(\s+/g, '(').replace(/\s+\)/g, ')').replace(/\s*,\s*/g, ', ').trim();
const flatten = (snapshot) => {
  const flat = {};
  for (const [group, values] of Object.entries(snapshot)) {
    if (values == null) { flat[group] = 'null'; continue; }
    for (const [key, value] of Object.entries(values)) {
      flat[group === 'tokens' ? `token ${key}` : `${group}.${key}`] = normalize(value);
    }
  }
  return flat;
};

const normalized = { light: flatten(current.light), dark: flatten(current.dark) };

if (update || !fs.existsSync(baselineFile)) {
  fs.writeFileSync(baselineFile, JSON.stringify(normalized, null, 2) + '\n');
  console.log(`[${theme}] visual baseline written (${Object.keys(normalized.light).length} values per mode)`);
  process.exit(0);
}

const baseline = JSON.parse(fs.readFileSync(baselineFile, 'utf8'));
const diffs = [];
for (const mode of ['light', 'dark']) {
  for (const key of Object.keys(baseline[mode])) {
    const expected = baseline[mode][key];
    const actual = normalized[mode][key];
    if (actual !== expected) diffs.push(`${mode} ${key}: ${expected} -> ${actual}`);
  }
}
if (diffs.length) {
  console.error('visual baseline failed (' + diffs.length + ' differences)\n- ' + diffs.join('\n- '));
  process.exit(1);
}
console.log(`[${theme}] visual baseline ok (${Object.keys(baseline.light).length} values x 2 modes)`);
