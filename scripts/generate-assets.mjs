#!/usr/bin/env node
/**
 * Build-time asset generation.
 *
 *   public/resume/khang-nguyen-tran-resume.pdf   ← supplied CV, preserved unchanged
 *   public/og/og.png                             ← social preview image
 *   public/apple-touch-icon.png                  ← iOS home-screen icon
 *
 * Generates the social preview and touch icon from profile data. The supplied
 * CV is served directly and is not rewritten. Requires Playwright Chromium:
 *   npm run test:e2e:install
 *
 * See docs/adr/ADR-0010-resume-generation.md
 */
import { access, mkdir, readFile } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { chromium } from '@playwright/test';

const root = dirname(dirname(fileURLToPath(import.meta.url)));
const readJson = async (name) => JSON.parse(await readFile(join(root, 'src/data', name), 'utf8'));

const profile = await readJson('profile.json');

const escape = (value) =>
  String(value).replace(
    /[&<>"']/g,
    (character) =>
      ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[character],
  );

// ---------------------------------------------------------------------------
// Social preview + touch icon
// ---------------------------------------------------------------------------

const ogHtml = `<!doctype html>
<html lang="en"><head><meta charset="utf-8" /><style>
  * { box-sizing: border-box; }
  body {
    margin: 0; width: 1200px; height: 630px; overflow: hidden;
    background: #0a0d10; color: #e9eef3;
    font-family: Helvetica, Arial, sans-serif;
    padding: 72px; display: flex; flex-direction: column; justify-content: space-between;
    background-image:
      linear-gradient(to right, rgba(233,238,243,0.05) 1px, transparent 1px),
      linear-gradient(to bottom, rgba(233,238,243,0.05) 1px, transparent 1px);
    background-size: 72px 72px;
  }
  .top { display: flex; align-items: center; gap: 18px; }
  .mark {
    width: 56px; height: 56px; border: 1px solid #354150; border-radius: 3px;
    display: grid; place-items: center; color: #f0995e;
    font-family: ui-monospace, Menlo, monospace; font-size: 22px; font-weight: 600;
  }
  .kicker { font-family: ui-monospace, Menlo, monospace; font-size: 15px; letter-spacing: 3.4px; text-transform: uppercase; color: #8b98a5; }
  h1 { font-size: 82px; line-height: 0.98; letter-spacing: -3px; margin: 0 0 18px; max-width: 15ch; }
  .role { font-size: 27px; color: #a3b0bc; max-width: 30ch; line-height: 1.35; }
  .foot { display: flex; justify-content: space-between; align-items: flex-end; font-family: ui-monospace, Menlo, monospace; font-size: 15px; letter-spacing: 2px; text-transform: uppercase; color: #8b98a5; }
  .accent { color: #f0995e; }
</style></head>
<body>
  <div class="top">
    <div class="mark">KT</div>
    <div class="kicker">${escape(profile.role)}</div>
  </div>
  <div>
    <h1>${escape(profile.name)}</h1>
    <p class="role">Netlist to GDSII, floorplan to signoff. 3.5 years of advanced-node physical design.</p>
  </div>
  <div class="foot">
    <span>Ottawa · Montréal · Toronto</span>
    <span class="accent">${profile.availability.terms.map(({ term }) => escape(term)).join(' / ')}</span>
  </div>
</body></html>`;

const iconHtml = `<!doctype html>
<html><head><meta charset="utf-8" /><style>
  html, body { margin: 0; width: 180px; height: 180px; }
  body {
    background: #0a0d10; display: grid; place-items: center;
    font-family: ui-monospace, Menlo, monospace; color: #e9eef3; font-size: 62px; font-weight: 600;
    letter-spacing: -2px; border: 10px solid #0a0d10; outline: 2px solid #354150; outline-offset: -12px;
  }
  .dot { color: #f0995e; }
</style></head>
<body>K<span class="dot">T</span></body></html>`;

// ---------------------------------------------------------------------------

async function main() {
  // The owner-supplied CV is a tracked asset and must never be regenerated.
  await access(join(root, 'public/resume/khang-nguyen-tran-resume.pdf'));

  const browser = await chromium.launch({
    args: process.env.CI ? ['--no-sandbox'] : [],
  });

  try {
    // Open Graph image ------------------------------------------------------
    const ogPage = await browser.newPage({
      viewport: { width: 1200, height: 630 },
      deviceScaleFactor: 1,
    });
    await ogPage.setContent(ogHtml, { waitUntil: 'load' });
    const ogPath = join(root, 'public/og/og.png');
    await mkdir(dirname(ogPath), { recursive: true });
    await ogPage.screenshot({ path: ogPath, type: 'png' });
    console.log(`✓ og image ${ogPath}`);

    // Apple touch icon ------------------------------------------------------
    const iconPage = await browser.newPage({
      viewport: { width: 180, height: 180 },
      deviceScaleFactor: 1,
    });
    await iconPage.setContent(iconHtml, { waitUntil: 'load' });
    const iconPath = join(root, 'public/apple-touch-icon.png');
    await iconPage.screenshot({ path: iconPath, type: 'png' });
    console.log(`✓ icon     ${iconPath}`);
  } finally {
    await browser.close();
  }
}

main().catch((error) => {
  console.error('\nAsset generation failed.');
  console.error('If Chromium is missing, run: npm run test:e2e:install\n');
  console.error(error);
  process.exit(1);
});
