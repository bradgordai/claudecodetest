// Phase-2 discovery: drives the pre-installed Chromium against the MSM gadget
// insurance quote flow and reports (a) every host requested and (b) every host
// the environment proxy blocks ("Host not in allowlist"). Run AFTER the core
// moneysupermarket.com hosts are allowlisted. Output -> ./discovered_hosts.txt
//
//   node discover_hosts.js
//
const { chromium } = require('playwright-core');
const fs = require('fs');

const EXEC = '/opt/pw-browsers/chromium-1194/chrome-linux/chrome';
const URL  = 'https://www.moneysupermarket.com/gadget-insurance/quote/';

(async () => {
  const requested = new Set();
  const blocked   = new Set();

  const browser = await chromium.launch({
    executablePath: EXEC,
    headless: true,
    args: ['--no-sandbox', '--disable-gpu', '--disable-dev-shm-usage'],
  });
  const page = await browser.newPage();

  page.on('request', r => { try { requested.add(new URL(r.url()).host); } catch {} });
  page.on('requestfailed', r => { try { blocked.add(new URL(r.url()).host + '  <- ' + (r.failure()?.errorText||'')); } catch {} });
  page.on('response', async resp => {
    try {
      if (resp.status() === 403) {
        const body = await resp.text().catch(() => '');
        if (body.includes('Host not in allowlist')) blocked.add(new URL(resp.url()).host + '  <- Host not in allowlist');
      }
    } catch {}
  });

  let nav = 'OK';
  try {
    await page.goto(URL, { waitUntil: 'networkidle', timeout: 45000 });
  } catch (e) {
    nav = 'NAV_ERROR: ' + e.message;
  }
  await page.waitForTimeout(8000); // let async make/model + logo CDNs fire

  const out = [
    '=== NAV: ' + nav + ' ===',
    '',
    '=== BLOCKED (add these to allowlist) ===',
    ...[...blocked].sort(),
    '',
    '=== ALL HOSTS REQUESTED ===',
    ...[...requested].sort(),
    '',
  ].join('\n');

  fs.writeFileSync('./discovered_hosts.txt', out);
  console.log(out);
  await browser.close();
})().catch(e => { console.error('FATAL', e); process.exit(1); });
