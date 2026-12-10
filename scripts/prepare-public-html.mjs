import fs from 'node:fs';
import path from 'node:path';

const rootDir = process.cwd();
const distDir = path.join(rootDir, 'dist');
const outDir = path.join(rootDir, 'public_html');

if (!fs.existsSync(distDir)) {
  throw new Error('dist/ directory not found. Run "npm run build" first.');
}

fs.rmSync(outDir, { recursive: true, force: true });
fs.mkdirSync(outDir, { recursive: true });

const distHtmlPath = path.join(distDir, 'index.html');
let html = fs.readFileSync(distHtmlPath, 'utf8');

// Inline the compiled production Tailwind CSS directly inside public_html/index.html
const cssLinkRegex = /<link\s+rel="stylesheet"[^>]*href="([^"]+\.css)"[^>]*>/gi;
const inlinedCssFiles = new Set();

html = html.replace(cssLinkRegex, (_match, href) => {
  const cleanHref = href.replace(/^\//, '');
  const cssPath = path.join(distDir, cleanHref);
  if (fs.existsSync(cssPath)) {
    const cssContent = fs.readFileSync(cssPath, 'utf8');
    inlinedCssFiles.add(path.basename(cssPath));
    return `<style>\n${cssContent}\n</style>`;
  }
  return _match;
});

fs.writeFileSync(path.join(outDir, 'index.html'), html, 'utf8');

// Copy compiled JS chunks and media assets (skipping CSS already inlined into index.html)
const distAssetsDir = path.join(distDir, 'assets');
const outAssetsDir = path.join(outDir, 'assets');

if (fs.existsSync(distAssetsDir)) {
  fs.cpSync(distAssetsDir, outAssetsDir, {
    recursive: true,
    force: true,
    filter: (src) => !inlinedCssFiles.has(path.basename(src)),
  });
}

// Copy .htaccess for Apache / Hetzner Webhosting SPA routing
const distHtaccess = path.join(distDir, '.htaccess');
if (fs.existsSync(distHtaccess)) {
  fs.copyFileSync(distHtaccess, path.join(outDir, '.htaccess'));
}

console.log(`Static production bundle ready in public_html/ (${inlinedCssFiles.size} CSS file inlined).`);
