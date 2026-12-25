#!/usr/bin/env node
'use strict';

/**
 * Fetches up to 6 verified Google News RSS headlines strictly about Municipality of Bamban, Tarlac.
 * Guardrail G7: User-Agent uses bamban.bettertarlac.org.
 * Guardrail G8: Filters mojibake, corrupted, or truncated upstream headlines and excludes
 * San Clemente (Brgy. Bamban), Bambang (Nueva Vizcaya), Infanta (Pangasinan), and template leftovers.
 */
const fs = require('fs');
const path = require('path');

const QUERY = '"Bamban, Tarlac" -"San Clemente" -"Bambang" -"Nueva Vizcaya" -"Infanta"';
const RSS_URL = `https://news.google.com/rss/search?q=${encodeURIComponent(QUERY)}&hl=en-PH&gl=PH&ceid=PH:en`;
const OUT_FILE = path.resolve(__dirname, '..', 'data', 'news-headlines.json');

const BLOCKLIST = /(san clemente|bambang|nueva vizcaya|infanta|accuweather|weather forecast|rosales|villasis|santo tomas|san manuel|solano|nuvelco|panelco|tarelco 1|tarelco i\b|106616)/i;
const MOJIBAKE_RE = /(\uFFFD|Ã[\x80-\xBF]|â€|Â[\x80-\xBF])/;

function decodeXml(str) {
  return String(str || '')
    .replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, '$1')
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .trim();
}

function parseItems(xml) {
  const items = [];
  const seen = new Set();
  const matches = xml.match(/<item\b[\s\S]*?<\/item>/gi) || [];
  for (const block of matches) {
    const title = decodeXml((block.match(/<title>([\s\S]*?)<\/title>/i) || [])[1]);
    const link = decodeXml((block.match(/<link>([\s\S]*?)<\/link>/i) || [])[1]);
    const pubDate = decodeXml((block.match(/<pubDate>([\s\S]*?)<\/pubDate>/i) || [])[1]);
    const source = decodeXml((block.match(/<source[^>]*>([\s\S]*?)<\/source>/i) || [])[1]);

    if (!title || !link) continue;
    if (/^facebook$/i.test(source)) continue;
    if (BLOCKLIST.test(title) || BLOCKLIST.test(source)) continue;
    if (MOJIBAKE_RE.test(title) || MOJIBAKE_RE.test(source)) continue;
    if (!/\bbamban\b/i.test(title)) continue;

    // Strip trailing " - Source" from Google News title if redundant and normalize whitespace
    const normalized = title.replace(/\s+/g, ' ').trim();
    const cleanTitle = source && normalized.endsWith(` - ${source}`)
      ? normalized.slice(0, -(source.length + 3)).trim()
      : normalized;

    if (cleanTitle.length < 18 || cleanTitle.length > 160 || /(?:\.{3}|…)$/.test(cleanTitle) || /https?:\/\//i.test(cleanTitle)) continue;
    const key = cleanTitle.toLowerCase();
    if (seen.has(key)) continue;
    seen.add(key);

    items.push({
      title: cleanTitle,
      source: source || 'Google News PH',
      pubDate,
      url: link,
    });

    if (items.length >= 6) break;
  }
  return items;
}

(async () => {
  try {
    const res = await fetch(RSS_URL, {
      headers: { 'User-Agent': 'BetterBambanBot/1.0 (+https://bamban.bettertarlac.org)' },
    });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const xml = await res.text();
    const items = parseItems(xml);

    const payload = {
      municipality: 'Bamban, Tarlac',
      updatedAt: new Date().toISOString(),
      items,
    };

    fs.mkdirSync(path.dirname(OUT_FILE), { recursive: true });
    fs.writeFileSync(OUT_FILE, JSON.stringify(payload, null, 2) + '\n', 'utf8');
    console.log(`Synced ${items.length} verified Bamban, Tarlac headlines to ${OUT_FILE}`);
    items.forEach((it, idx) => console.log(`  ${idx + 1}. [${it.source}] ${it.title}`));
  } catch (err) {
    console.error('Failed to sync Google News RSS:', err.message);
    process.exit(1);
  }
})();
