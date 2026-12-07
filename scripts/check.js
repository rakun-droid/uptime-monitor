// Uptime Monitor — cek situs UP/DOWN
// Jalankan: node scripts/check.js  (atau: npm run check)
const fs = require('fs');
const path = require('path');

const config = JSON.parse(fs.readFileSync(path.join(__dirname, '..', 'config.json'), 'utf8'));
const TIMEOUT = (config.timeout_ms || 8000);
const STATE_FILE = path.join(__dirname, '..', 'state.json');

async function check(site) {
  const start = Date.now();
  try {
    const ctrl = new AbortController();
    const t = setTimeout(() => ctrl.abort(), TIMEOUT);
    const res = await fetch(site.url, { signal: ctrl.signal, redirect: 'follow' });
    clearTimeout(t);
    const ms = Date.now() - start;
    const up = res.status >= 200 && res.status < 400;
    return { name: site.name, url: site.url, up, status: res.status, ms };
  } catch (e) {
    return { name: site.name, url: site.url, up: false, status: 'ERROR', ms: Date.now() - start, error: e.name === 'AbortError' ? `timeout ${TIMEOUT}ms` : e.message };
  }
}

(async () => {
  console.log('=== Uptime Checker ===\n');
  const results = [];
  for (const site of config.sites) {
    const r = await check(site);
    results.push(r);
    console.log(`${r.up ? '🟢' : '🔴'} ${r.name.padEnd(18)} ${r.up ? 'UP' : 'DOWN'} (${r.status}, ${r.ms}ms)${r.error ? '\n   Error: ' + r.error : ''}`);
  }

  const down = results.filter(r => !r.up);
  const report = {
    checked_at: new Date().toISOString(),
    total: results.length,
    down: down.length,
    results
  };
  fs.writeFileSync(STATE_FILE, JSON.stringify(report, null, 2));

  console.log(`\n📊 ${results.length - down.length}/${results.length} situs UP — laporan tersimpan di state.json`);
  if (down.length) {
    console.log('⚠️  ALERT: ' + down.map(d => d.name).join(', ') + ' DOWN!');
    process.exit(1);
  }
})();
