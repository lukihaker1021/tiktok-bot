const sqlite3 = require('sqlite3').verbose();
const path = require('path');
const fs = require('fs');
const os = require('os');

const DB_PATH = path.join(__dirname, 'leads.db');
const DESKTOP = path.join(os.homedir(), 'Desktop');

let db;

function getDb() {
  if (!db) {
    db = new sqlite3.Database(DB_PATH);
    db.run('PRAGMA journal_mode=WAL'); // Better concurrent performance
    db.run('PRAGMA synchronous=NORMAL');
  }
  return db;
}

// Initialize DB with new schema
function initDb() {
  return new Promise((resolve, reject) => {
    const d = getDb();
    d.serialize(() => {
      d.run(`CREATE TABLE IF NOT EXISTS leads (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        platform TEXT NOT NULL,
        username TEXT,
        handle TEXT NOT NULL,
        followers INTEGER DEFAULT 0,
        bio TEXT DEFAULT '',
        link TEXT,
        country TEXT NOT NULL,
        subject TEXT,
        discovered_via TEXT,
        contacted TEXT DEFAULT 'no',
        created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
        UNIQUE(handle, platform)
      )`);
      d.run(`CREATE INDEX IF NOT EXISTS idx_handle_platform ON leads(handle, platform)`);
      d.run(`CREATE INDEX IF NOT EXISTS idx_country ON leads(country)`);
      d.run(`CREATE INDEX IF NOT EXISTS idx_platform ON leads(platform)`);
      d.run(`CREATE INDEX IF NOT EXISTS idx_country_platform ON leads(country, platform)`, (err) => {
        if (err) reject(err);
        else resolve();
      });
    });
  });
}

function saveLead(lead) {
  return new Promise((resolve, reject) => {
    const d = getDb();
    const stmt = d.prepare(
      `INSERT OR IGNORE INTO leads (platform, username, handle, followers, bio, link, country, subject, discovered_via)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`
    );
    stmt.run(
      lead.platform, lead.username || lead.handle, lead.handle,
      lead.followers || 0, lead.bio || '', lead.link || '',
      lead.country, lead.subject || '', lead.discovered_via || '',
      function (err) {
        if (err) reject(err);
        else resolve(this.changes); // 1 if inserted, 0 if duplicate
      }
    );
    stmt.finalize();
  });
}

function isDuplicate(handle, platform) {
  return new Promise((resolve, reject) => {
    const d = getDb();
    d.get('SELECT id FROM leads WHERE handle = ? AND platform = ?', [handle, platform], (err, row) => {
      if (err) reject(err);
      else resolve(!!row);
    });
  });
}

function getStats() {
  return new Promise((resolve, reject) => {
    const d = getDb();
    d.all(`SELECT country, platform, COUNT(*) as count FROM leads GROUP BY country, platform ORDER BY country, platform`, (err, rows) => {
      if (err) reject(err);
      else resolve(rows);
    });
  });
}

function getTotalCount() {
  return new Promise((resolve, reject) => {
    const d = getDb();
    d.get('SELECT COUNT(*) as count FROM leads', (err, row) => {
      if (err) reject(err);
      else resolve(row.count);
    });
  });
}

function getLeadsByCountryPlatform(country, platform) {
  return new Promise((resolve, reject) => {
    const d = getDb();
    d.all(
      `SELECT username, handle, followers, bio, link, subject, discovered_via, contacted, created_at
       FROM leads WHERE country = ? AND platform = ? ORDER BY followers DESC`,
      [country, platform],
      (err, rows) => {
        if (err) reject(err);
        else resolve(rows);
      }
    );
  });
}

// Export leads for a country+platform to Desktop CSV
async function exportToDesktop(country, platform) {
  const leads = await getLeadsByCountryPlatform(country, platform);
  if (leads.length === 0) return 0;

  const platformName = platform === 'tiktok' ? 'TikTok' : platform === 'yt' ? 'YouTube' : 'Instagram';
  const filename = `LEADS_${country}_${platformName}.csv`;
  const filepath = path.join(DESKTOP, filename);

  const header = 'username,handle,followers,bio,link,subject,discovered_via,contacted,discovered_at\n';
  const rows = leads.map(l => {
    const esc = (s) => `"${(s || '').toString().replace(/"/g, '""')}"`;
    return `${esc(l.username)},${esc(l.handle)},${l.followers},${esc(l.bio)},${esc(l.link)},${esc(l.subject)},${esc(l.discovered_via)},${esc(l.contacted)},${esc(l.created_at)}`;
  }).join('\n');

  fs.writeFileSync(filepath, header + rows, 'utf8');
  return leads.length;
}

// Export ALL to Desktop
async function exportAllToDesktop() {
  const stats = await getStats();
  let totalExported = 0;
  for (const { country, platform, count } of stats) {
    const exported = await exportToDesktop(country, platform);
    totalExported += exported;
  }
  return totalExported;
}

function closeDb() {
  if (db) {
    db.close();
    db = null;
  }
}

module.exports = {
  initDb,
  saveLead,
  isDuplicate,
  getStats,
  getTotalCount,
  getLeadsByCountryPlatform,
  exportToDesktop,
  exportAllToDesktop,
  closeDb
};
