/**
 * Aether UI · theme-purity ratchet.
 *
 * Component styles must trend toward zero hard-coded colors and zero
 * theme-conditional selectors. Counts are compared with a committed baseline
 * and may only go down.
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('../', import.meta.url));
const baseline = JSON.parse(fs.readFileSync(path.join(root, 'tests/contracts/purity-baseline.json'), 'utf8'));

const count = (body, pattern) => (body.match(pattern) || []).length;
const problems = [];

for (const [file, allowed] of Object.entries(baseline.files)) {
  const body = fs.readFileSync(path.join(root, file), 'utf8');
  const current = {
    hex: count(body, /#[0-9a-fA-F]{3,8}\b/g),
    rgba: count(body, /rgba?\(/g),
    themeConditional: count(body, /data-aether-theme=/g)
  };
  for (const key of Object.keys(allowed)) {
    if (current[key] > allowed[key]) {
      problems.push(`${file}: ${key} ${current[key]} > baseline ${allowed[key]}`);
    }
  }
  console.log(`${file}: hex ${current.hex}/${allowed.hex}, rgba ${current.rgba}/${allowed.rgba}, theme-cond ${current.themeConditional}/${allowed.themeConditional}`);
}

if (problems.length) {
  console.error('check:purity failed\n- ' + problems.join('\n- '));
  process.exit(1);
}
console.log('check:purity ok (ratchet holds)');
