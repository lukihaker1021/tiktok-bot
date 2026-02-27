#!/usr/bin/env node
// Export all leads from DB to Desktop CSVs
// Run: node export_desktop.js

const db = require('./brain');

async function main() {
    await db.initDb();

    console.log('Exporting all leads to Desktop...\n');

    const stats = await db.getStats();
    if (stats.length === 0) {
        console.log('No leads in database yet.');
        process.exit(0);
    }

    let totalExported = 0;
    for (const { country, platform, count } of stats) {
        const exported = await db.exportToDesktop(country, platform);
        const platformName = platform === 'tiktok' ? 'TikTok' : platform === 'yt' ? 'YouTube' : 'Instagram';
        console.log(`  ${country} ${platformName}: ${exported} leads exported`);
        totalExported += exported;
    }

    console.log(`\nTotal: ${totalExported} leads exported to ~/Desktop/LEADS_*.csv`);

    const total = await db.getTotalCount();
    console.log(`Database total: ${total} unique leads`);

    db.closeDb();
}

main().catch(err => {
    console.error('Export error:', err);
    process.exit(1);
});
