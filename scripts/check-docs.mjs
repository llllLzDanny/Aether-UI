/**
 * Aether UI · documentation version gate.
 * Fails when README/examples/CHANGELOG drift away from package.json.
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('../', import.meta.url));
const read = (file) => fs.readFileSync(path.join(root, file), 'utf8');
const version = JSON.parse(read('package.json')).version;
const badge = 'version-' + version.replace(/-/g, '--');
const problems = [];

const require = (file, needle, label) => {
  if (!read(file).includes(needle)) problems.push(`${file}: missing ${label || needle}`);
};

require('README.md', badge, `badge ${badge}`);
require('README.md', `@v${version}/dist/iris/aether-ui.iife.js`, `install URL v${version}`);
require('examples/basic-userscript.user.js', `@version      ${version}`, `example @version ${version}`);
require('examples/basic-userscript.user.js', `@v${version}/dist/iris/aether-ui.iife.js`, `example @require v${version}`);
require('examples/playground.html', `?v=${version}`, `playground cache key ${version}`);
require('examples/playground.html', `version: '${version}'`, `playground brand version ${version}`);

const changelogHead = read('CHANGELOG.md').split('\n').find((line) => line.startsWith('## '));
if (!changelogHead?.startsWith(`## ${version} `)) problems.push(`CHANGELOG.md: newest entry is "${changelogHead}", expected ${version}`);

const manifestPath = path.join(root, 'dist/iris/manifest.json');
if (fs.existsSync(manifestPath)) {
  const manifestVersion = JSON.parse(fs.readFileSync(manifestPath, 'utf8')).version;
  if (manifestVersion !== version) problems.push(`dist/iris/manifest.json: ${manifestVersion} !== ${version}`);
}

if (problems.length) {
  console.error('check:docs failed\n- ' + problems.join('\n- '));
  process.exit(1);
}
console.log(`check:docs ok (${version})`);
