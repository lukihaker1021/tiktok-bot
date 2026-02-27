// ============================================================
// TIKTOK SCRAPER — HASHTAG & VIDEO SEARCH (NOT USERNAME!)
// Searches hashtag pages and video results, extracts creators
// 70% of all scraping effort goes here
// ============================================================

const { chromium } = require('playwright-extra');
const stealth = require('puppeteer-extra-plugin-stealth')();
chromium.use(stealth);
const path = require('path');
const fs = require('fs');

const { COUNTRIES } = require('./keywords');

const MIN_FOLLOWERS = 500;
const MAX_FOLLOWERS = 100000;
const MAX_SCROLLS = 20;
const MAX_LEADS_PER_QUERY = 500;

function getLocaleConfig(countryCode) {
  const c = COUNTRIES[countryCode];
  if (!c) return { locale: 'en-US', timezone: 'America/New_York' };
  return { locale: c.locales[0], timezone: c.timezone };
}

function parseFollowers(text) {
  if (!text) return 0;
  text = text.toString().trim().toUpperCase();
  let mult = 1;
  if (text.includes('K') || text.includes('TYS') || text.includes('MIL') || text.includes('RB')) {
    mult = 1000;
    text = text.replace(/[KTYSMILRB.]/gi, '').trim();
  }
  if (text.includes('M') || text.includes('MLN') || text.includes('JT')) {
    mult = 1000000;
    text = text.replace(/[MMLNJT.]/gi, '').trim();
  }
  text = text.replace(/,/g, '.').replace(/[^0-9.]/g, '');
  const num = parseFloat(text);
  if (isNaN(num)) return 0;
  return Math.round(num * mult);
}

async function scrapeTikTok(countryCode, query, queryType = 'hashtag') {
  const { locale, timezone } = getLocaleConfig(countryCode);
  const startTime = Date.now();

  // Load Proxy from env or file (if exists)
  let proxy = process.env.PROXY_URL; // e.g. "http://user:pass@host:port"
  if (!proxy) {
    const proxyPath = path.join(__dirname, 'proxy.txt');
    if (fs.existsSync(proxyPath)) {
      const list = fs.readFileSync(proxyPath, 'utf8').split('\n').filter(l => l.trim());
      if (list.length > 0) {
        proxy = list[Math.floor(Math.random() * list.length)];
      }
    }
  }

  const browser = await chromium.launch({
    headless: true,
    proxy: proxy ? { server: proxy } : undefined,
    args: ['--no-sandbox', '--disable-setuid-sandbox', '--disable-dev-shm-usage']
  });

  if (proxy) console.error(`[TikTok ${countryCode}] Using Proxy: ${proxy.split('@')[1] || proxy}`);

  const context = await browser.newContext({
    viewport: { width: 1920, height: 1080 },
    userAgent: 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36',
    locale: locale,
    timezoneId: timezone,
    extraHTTPHeaders: {
      'Accept-Language': `${locale},en;q=0.9`
    }
  });

  const page = await context.newPage();

  // Block heavy resources for speed
  await page.route('**/*', (route) => {
    const type = route.request().resourceType();
    if (['image', 'media', 'font', 'stylesheet'].includes(type)) route.abort();
    else route.continue();
  });

  const collectedUsers = new Map();

  try {
    // STRATEGY: Video search (finds creators via their videos)
    // sort_type=2 (Date: Newest)
    const videoUrl = `https://www.tiktok.com/search?q=${encodeURIComponent(query)}&sort_type=2`;
    console.error(`[TikTok ${countryCode}] Searching videos (NEWEST): ${query}`);
    await page.goto(videoUrl, { waitUntil: 'networkidle', timeout: 60000 });

    // Wait for any results
    try {
      await page.waitForSelector('a[href*="/@"]', { timeout: 15000 });
    } catch (e) {
      console.error(`[TikTok ${countryCode}] No video results found for: ${query}`);
    }

    // Scroll and extract
    let consecutiveNoLeads = 0;
    for (let scroll = 0; scroll < MAX_SCROLLS; scroll++) {
      if (collectedUsers.size >= MAX_LEADS_PER_QUERY) break;

      const itemsFound = await page.evaluate(() => {
        // Find all containers that look like a video card or have a user link
        const selectors = [
          '[data-e2e="search_video-item"]',
          '[class*="DivVideoCardContainer"]',
          '[class*="DivItemContainer"]',
          'div.search-item'
        ];

        const results = [];
        const seenHandles = new Set();

        const containers = document.querySelectorAll(selectors.join(', '));

        // If no containers found by specific classes, try a broader approach
        const items = containers.length > 0 ? Array.from(containers) : Array.from(document.querySelectorAll('div')).filter(d => d.querySelector('a[href*="/@"]'));

        for (const item of items) {
          const authorLink = item.querySelector('a[href*="/@"]');
          if (authorLink) {
            const href = authorLink.getAttribute('href') || '';
            const handleMatch = href.match(/\/@([^/?]+)/);
            if (handleMatch) {
              const handle = handleMatch[1];
              if (seenHandles.has(handle)) continue;
              seenHandles.add(handle);

              const nameEl = item.querySelector('h4, [data-e2e="search-card-user-link"], span[class*="SpanUserName"], [class*="PUserName"]');
              results.push({
                handle: handle,
                name: nameEl?.textContent?.trim() || handle
              });
            }
          }
        }
        return results;
      }).catch(() => []);

      let foundNewInThisScroll = 0;
      // Verify followers for new profiles
      for (const creator of itemsFound) {
        if (creator.handle && !collectedUsers.has(creator.handle)) {
          // Check if we already hit some limit in this scroll to stay fast
          if (foundNewInThisScroll > 15) break;
          // ... verification logic ...
          try {
            const verification = await page.evaluate(async (handle) => {
              try {
                const res = await fetch(`/@${handle}`);
                if (!res.ok) return { error: `HTTP ${res.status}` };
                const text = await res.text();

                const meta = text.match(/"followerCount":(\d+)/) ||
                  text.match(/Followers\s*:\s*([\d.,MK]+)/i) ||
                  text.match(/([\d.,MK]+)\s*Followers/i) ||
                  text.match(/{"followerCount":(\d+)/);

                const nameMatch = text.match(/"nickname":"([^"]+)"/) || text.match(/<title>([^<]+)TikTok/);

                return {
                  followers: meta ? meta[1] : null,
                  name: nameMatch ? nameMatch[1].replace(' (@' + handle + ') | ', '') : null
                };
              } catch (e) { return { error: e.message }; }
            }, creator.handle);

            if (verification.followers) {
              const count = parseFollowers(verification.followers);
              if (count >= MIN_FOLLOWERS && count <= MAX_FOLLOWERS) {
                collectedUsers.set(creator.handle, {
                  name: verification.name || creator.name || creator.handle,
                  handle: creator.handle,
                  followers: count,
                  bio: '',
                  link: `https://www.tiktok.com/@${creator.handle}`
                });
                // REAL-TIME OUTPUT for runner IPC
                console.log(JSON.stringify(collectedUsers.get(creator.handle)));
                process.stdout.write('+');
                foundNewInThisScroll++;
              } else {
                if (count > MAX_FOLLOWERS) process.stdout.write('!');
              }
            }

            await page.waitForTimeout(1000 + Math.random() * 2000); // Shorter jitter during verification
          } catch (e) { }
        }
      }

      if (foundNewInThisScroll === 0) {
        consecutiveNoLeads++;
      } else {
        consecutiveNoLeads = 0;
      }

      console.error(`[TikTok ${countryCode}] Scroll ${scroll + 1}/${MAX_SCROLLS} — ${collectedUsers.size} small creators confirmed`);

      if (consecutiveNoLeads >= 3) {
        console.error(`[TikTok ${countryCode}] No new leads in 3 scrolls. Query exhausted. Moving on.`);
        break;
      }

      await page.keyboard.press('End');
      await page.waitForTimeout(2000 + Math.random() * 2000);
    }

    const elapsed = ((Date.now() - startTime) / 1000).toFixed(1);
    console.error(`[TikTok ${countryCode}] Done: ${collectedUsers.size} small creators in ${elapsed}s (Newest)`);

  } catch (err) {
    console.error(`[TikTok ${countryCode}] Error:`, err.message);
  } finally {
    await browser.close();
  }
}

// CLI: node scrape_tiktok.js <country> <query> [type]
const [, , country, query, type] = process.argv;
if (!country || !query) {
  console.error('Usage: node scrape_tiktok.js <COUNTRY> <QUERY> [hashtag|search]');
  process.exit(1);
}
scrapeTikTok(country, query, type || 'hashtag');