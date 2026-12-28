#!/usr/bin/env node
'use strict';

/**
 * Builds the tutorial site that CI deploys to GitHub Pages: copies `docs/` to
 * `dist/site/` and applies the AdSense settings in `docs/site.json`.
 *
 * Usage: `npm run build:site`
 */

const fs = require('fs');
const path = require('path');

const root = path.resolve(__dirname, '..');
const docsDir = path.join(root, 'docs');

/** Adds the AdSense tag to the page, or removes the page's ad notice while ads are off. */
function renderPage(html, { enabled, client }) {
  if (typeof enabled !== 'boolean') {
    throw new TypeError('docs/site.json: adsense.enabled must be true or false.');
  }
  if (!enabled) {
    return html
      .replace(/\s*<!-- ADSENSE -->/, '')
      .replace(/\s*<!-- AD NOTICE -->[\s\S]*<!-- \/AD NOTICE -->/, '');
  }
  if (!/^ca-pub-\d{16}$/.test(client)) {
    throw new TypeError('docs/site.json: adsense.client must be ca-pub- followed by 16 digits.');
  }
  return html.replace(
    '<!-- ADSENSE -->',
    `<script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${client}" crossorigin="anonymous"></script>`
  );
}

function buildSite(outDir) {
  const { adsense } = JSON.parse(fs.readFileSync(path.join(docsDir, 'site.json'), 'utf8'));
  const html = fs.readFileSync(path.join(docsDir, 'index.html'), 'utf8');
  const page = renderPage(html, adsense);

  fs.rmSync(outDir, { recursive: true, force: true });
  fs.cpSync(docsDir, outDir, {
    recursive: true,
    filter: (file) => path.basename(file) !== 'site.json',
  });
  fs.copyFileSync(path.join(root, 'images', 'icon-128.png'), path.join(outDir, 'icon.png'));
  fs.writeFileSync(path.join(outDir, 'index.html'), page);
}

if (require.main === module) {
  const outDir = path.join(root, 'dist', 'site');
  buildSite(outDir);
  console.log(`Created ${path.relative(root, outDir)}`);
}

module.exports = { renderPage, buildSite };
