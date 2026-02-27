// ============================================================
// AGGRESSIVE RUNNER — 24/7 Multi-Country Lead Generation
// 70% TikTok | 20% YouTube | 10% Instagram
// 8 concurrent workers, auto-restart, auto-export
// ============================================================

const { fork } = require('child_process');
const path = require('path');
const db = require('./brain');
const { COUNTRIES, COUNTRY_CODES, generateTasks } = require('./keywords');

// ===== CONFIGURATION =====
const NUM_WORKERS = 12;          // PEAK EFFICIENCY (Max safe for home IP)
const RESTART_DELAY_MS = 20000; // 20s base delay for maximum safety
const JITTER_MAX_MS = 10000;    // Up to 10s extra (Total 20-30s pause)
const EXPORT_INTERVAL_MS = 30 * 60 * 1000; // Export to Desktop every 30 min
const DASHBOARD_INTERVAL_MS = 15000; // Dashboard every 15s
const MAX_RETRIES = 5;
const RETRY_BACKOFF_BASE = 10000; // 10s base backoff

// FOCUS TIERS (Weighted Round-Robin)
const FOCUS_TIERS = {
  ULTRA: [],
  HIGH: [],
};

// ===== STATE =====
const countryTaskQueues = {};  // { PL: { tiktok: [...] } }
const countryTaskIndex = {};   // { PL: { tiktok: 0 } }
const workerStats = {};        // { 0: { country, platform, query, leads, started } }
let totalNewLeads = 0;
let totalDuplicates = 0;
let cycleCount = 0;

let weightedCountries = [];

// Initialize task queues per country & weighted list
function initQueues() {
  weightedCountries = [];

  for (const code of COUNTRY_CODES) {
    const tasks = generateTasks(code);
    // Only keep TikTok tasks
    countryTaskQueues[code] = { tiktok: tasks.tiktok };
    countryTaskIndex[code] = { tiktok: 0 };

    // Add to weighted list
    let weight = 1;
    if (FOCUS_TIERS.ULTRA.includes(code)) weight = 3;
    else if (FOCUS_TIERS.HIGH.includes(code)) weight = 2;

    for (let i = 0; i < weight; i++) {
      weightedCountries.push(code);
    }
  }

  // Shuffle weighted list for better distribution
  for (let i = weightedCountries.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [weightedCountries[i], weightedCountries[j]] = [weightedCountries[j], weightedCountries[i]];
  }

  console.log(`Initialized ${COUNTRY_CODES.length} country queues.`);
  console.log(`Weighted Distribution List Size: ${weightedCountries.length} (More slots = More CPU time)`);
  for (const code of COUNTRY_CODES) {
    const t = countryTaskQueues[code];
    console.log(`  ${code}: TikTok=${t.tiktok.length} tasks`);
  }
}

// Pick next task (TikTok Only + Weighted Focus)
function getNextTask() {
  const platform = 'tiktok'; // Only platform remaining

  // Weighted round-robin across countries
  const countryIdx = cycleCount % weightedCountries.length;
  const country = weightedCountries[countryIdx];
  cycleCount++;

  const queue = countryTaskQueues[country][platform];
  const idx = countryTaskIndex[country][platform] % queue.length;
  countryTaskIndex[country][platform]++;

  const task = queue[idx];
  return {
    country,
    platform,
    query: task.query,
    type: task.type,
    script: 'scrape_tiktok.js'
  };
}

function startWorker(id, retryCount = 0) {
  const task = getNextTask();

  workerStats[id] = {
    country: task.country,
    platform: task.platform,
    query: task.query,
    leads: 0,
    started: Date.now(),
    status: 'running'
  };

  console.log(`[Worker ${id}] 🚀 ${task.platform.toUpperCase()} ${task.country} → "${task.query}"`);

  const args = task.platform === 'yt'
    ? [task.country, ...task.query.split(' ')]
    : [task.country, task.query, task.type || 'search'];

  const child = fork(path.join(__dirname, task.script), args, {
    stdio: ['pipe', 'pipe', 'pipe', 'ipc'],
    env: { ...process.env }
  });

  let workerLeads = 0;

  child.stdout.on('data', (data) => {
    const lines = data.toString().split('\n');
    for (const line of lines) {
      const trimmed = line.trim();
      if (!trimmed || !trimmed.startsWith('{')) continue;

      try {
        const lead = JSON.parse(trimmed);
        if (!lead.handle || !lead.link) continue;

        lead.country = task.country;
        lead.subject = task.query;
        lead.platform = task.platform;
        lead.discovered_via = task.query;

        db.saveLead(lead).then(changes => {
          if (changes > 0) {
            totalNewLeads++;
            workerLeads++;
            workerStats[id].leads = workerLeads;
            process.stdout.write('+');
          } else {
            totalDuplicates++;
            process.stdout.write('.');
          }
        }).catch(() => { });
      } catch (e) {
        // Not JSON
      }
    }
  });

  child.stderr.on('data', (data) => {
    const msg = data.toString().trim();
    if (msg.includes('Error') || msg.includes('error')) {
      console.error(`\n[Worker ${id} ERR] ${msg.substring(0, 200)}`);
    }
  });

  child.on('exit', (code) => {
    const elapsed = ((Date.now() - workerStats[id].started) / 1000).toFixed(0);
    workerStats[id].status = 'idle';

    if (code !== 0 && retryCount < MAX_RETRIES) {
      const delay = RETRY_BACKOFF_BASE * Math.pow(2, retryCount);
      console.log(`\n[Worker ${id}] ⚠️  Crashed (code ${code}). Retry ${retryCount + 1}/${MAX_RETRIES} in ${delay / 1000}s`);
      setTimeout(() => startWorker(id, retryCount + 1), delay);
    } else {
      const jitter = Math.floor(Math.random() * JITTER_MAX_MS);
      const totalDelay = RESTART_DELAY_MS + jitter;
      console.log(`\n[Worker ${id}] ✅ Done ${task.platform} ${task.country} → ${workerLeads} leads. Sleeping ${((totalDelay) / 1000).toFixed(1)}s (Safe-Mode)`);
      setTimeout(() => startWorker(id, 0), totalDelay);
    }
  });
}

// Dashboard
async function printDashboard() {
  try {
    const stats = await db.getStats();
    const total = await db.getTotalCount();

    console.log('\n\n╔══════════════════════════════════════════════════════════════╗');
    console.log('║          🔥 AGGRESSIVE LEAD GENERATION — LIVE 🔥            ║');
    console.log('╠══════════════════════════════════════════════════════════════╣');
    console.log(`║  Total Unique Leads: ${total.toString().padEnd(40)}║`);
    console.log(`║  New This Session: +${totalNewLeads} | Duplicates Skipped: ${totalDuplicates}`.padEnd(63) + '║');
    console.log('╠══════════════════════════════════════════════════════════════╣');
    console.log('║  LEADS BY COUNTRY & PLATFORM:'.padEnd(63) + '║');

    // Group by country
    const grouped = {};
    for (const s of stats) {
      if (!grouped[s.country]) grouped[s.country] = {};
      grouped[s.country][s.platform] = s.count;
    }

    for (const country of COUNTRY_CODES) {
      const data = grouped[country] || {};
      const tt = data.tiktok || 0;

      let focus = "Normal";
      if (FOCUS_TIERS.ULTRA.includes(country)) focus = "ULTRA (3x)";
      else if (FOCUS_TIERS.HIGH.includes(country)) focus = "HIGH (2x)";

      const row = `║  ${country}: TikTok=${tt.toString().padEnd(5)} | Priority: ${focus}`;
      console.log(row.padEnd(63) + '║');
    }

    console.log('╠══════════════════════════════════════════════════════════════╣');
    console.log('║  ACTIVE WORKERS:'.padEnd(63) + '║');

    for (let i = 0; i < NUM_WORKERS; i++) {
      const w = workerStats[i] || { status: 'idle', platform: '-', country: '-', query: '-' };
      const elapsed = w.started ? `${((Date.now() - w.started) / 1000).toFixed(0)}s` : '-';
      const row = `║  [${i}] ${w.status === 'running' ? '🟢' : '⚪'} TikTok ${w.country || '-'} "${(w.query || '-').substring(0, 15)}" +${w.leads || 0} (${elapsed})`;
      console.log(row.padEnd(63) + '║');
    }

    console.log('╚══════════════════════════════════════════════════════════════╝\n');
  } catch (e) {
    console.error('Dashboard error:', e.message);
  }
}

// Auto-export to Desktop
async function autoExport() {
  try {
    const exported = await db.exportAllToDesktop();
    console.log(`\n📁 Auto-exported ${exported} leads to ~/Desktop/LEADS_*.csv`);
  } catch (e) {
    console.error('Export error:', e.message);
  }
}

// ===== MAIN =====
async function main() {
  console.error('');
  console.error('╔══════════════════════════════════════════════════════════════╗');
  console.error('║     🕵️‍♂️🕵️‍♂️🕵️‍♂️ BALANCED STEALTH 24/7 (Safe-Mode) 🕵️‍♂️🕵️‍♂️🕵️‍♂️      ║');
  console.error('║                                                              ║');
  console.error('║  Platform: 100% TikTok (Pure Focus)                        ║');
  console.error(`║  Workers: ${NUM_WORKERS} | Jitter: 10-30s | Home-Safe Operation     ║`);
  console.error('║  Status: Balanced | 0 Cost | Infinite Loop                  ║');
  console.error('╚══════════════════════════════════════════════════════════════╝');
  console.log(`Total New Leads: ${totalNewLeads} | Duplicates: ${totalDuplicates} | Cycles: ${cycleCount}`);
  console.log('────────────────────────────────────────────────────────────────');

  // Group by country
  const stats = {}; // { PL: { tiktok: 0, yt: 0, ig: 0 } }
  for (const wId in workerStats) {
    const s = workerStats[wId];
    if (s.country) {
      if (!stats[s.country]) stats[s.country] = { tiktok: 0 };
      stats[s.country][s.platform] = (stats[s.country][s.platform] || 0) + s.leads;
    }
  }

  for (const country of COUNTRY_CODES) {
    const data = stats[country] || {};
    const tt = data.tiktok || 0;

    let focus = "Normal";
    if (FOCUS_TIERS.ULTRA.includes(country)) focus = "ULTRA (3x)";
    else if (FOCUS_TIERS.HIGH.includes(country)) focus = "HIGH (2x)";

    console.log(`║  ${country}: TikTok=${tt} Leads | Priority: ${focus}`);
  }
  console.log('────────────────────────────────────────────────────────────────');

  await db.initDb();
  initQueues();

  // Staggered worker launch
  for (let i = 0; i < NUM_WORKERS; i++) {
    setTimeout(() => startWorker(i), i * 2000); // 2s stagger
  }

  // Dashboard timer
  setInterval(printDashboard, DASHBOARD_INTERVAL_MS);

  // Auto-export timer
  setInterval(autoExport, EXPORT_INTERVAL_MS);
  // Also export once at start (after 2 min warmup)
  setTimeout(autoExport, 120000);

  // Handle graceful shutdown
  process.on('SIGINT', async () => {
    console.log('\n\n🛑 Shutting down... Exporting final data...');
    await autoExport();
    db.closeDb();
    process.exit(0);
  });

  process.on('SIGTERM', async () => {
    console.log('\n\n🛑 SIGTERM received. Exporting final data...');
    await autoExport();
    db.closeDb();
    process.exit(0);
  });
}

main().catch(err => {
  console.error('FATAL:', err);
  process.exit(1);
});
