import { build } from 'esbuild';
import crypto from 'node:crypto';
import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const distDir = path.join(root, 'dist');

await fs.rm(distDir, { recursive: true, force: true });
await fs.mkdir(distDir, { recursive: true });

await build({
  entryPoints: [path.join(root, 'src/app.js')],
  bundle: true,
  format: 'iife',
  platform: 'browser',
  target: ['es2022'],
  minify: true,
  outfile: path.join(distDir, 'app.bundle.js'),
  define: {
    'process.env.NODE_ENV': '"production"'
  }
});

const css = await fs.readFile(path.join(root, 'src/styles.css'), 'utf8');
const html = await fs.readFile(path.join(root, 'src/index.html'), 'utf8');
const js = await fs.readFile(path.join(distDir, 'app.bundle.js'), 'utf8');

const versionHash = crypto.createHash('sha256').update(css).update(js).digest('hex').slice(0, 8);
const bustedHtml = html
  .replace('./styles.css', `./styles.css?v=${versionHash}`)
  .replace('./app.bundle.js', `./app.bundle.js?v=${versionHash}`);

await fs.writeFile(path.join(distDir, 'styles.css'), css, 'utf8');
await fs.writeFile(path.join(distDir, 'index.html'), bustedHtml, 'utf8');
// Prevent GitHub Pages Jekyll from ignoring files
await fs.writeFile(path.join(distDir, '.nojekyll'), '', 'utf8');

// Single-file standalone build for offline preview / artifact (uses raw html)
const safeJs = js.replace(/<\/script/gi, '<\\/script');
const standalone = html
  .replace('<link rel="stylesheet" href="./styles.css">', `<style>\n${css}\n</style>`)
  .replace('<script src="./app.bundle.js" defer></script>', `<script>\n${safeJs}\n</script>`);

await fs.writeFile(path.join(distDir, 'buly-standalone.html'), standalone, 'utf8');

const statBundle = await fs.stat(path.join(distDir, 'app.bundle.js'));
const statStandalone = await fs.stat(path.join(distDir, 'buly-standalone.html'));
console.log(`Built dist/app.bundle.js (${Math.round(statBundle.size / 1024)} KB) [v=${versionHash}]`);
console.log(`Built dist/buly-standalone.html (${Math.round(statStandalone.size / 1024)} KB)`);
