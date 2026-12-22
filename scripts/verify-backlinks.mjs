import fs from 'node:fs';
import path from 'node:path';

const ROOT = path.resolve(import.meta.dirname, '..');
const backlinks = JSON.parse(fs.readFileSync(path.join(ROOT, 'src/data/series-backlinks.json'), 'utf8'));
const html = fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8');

const urls = new Set();
for (const h of backlinks.hubLinks || []) urls.add(h.url);
for (const s of backlinks.seriesBenchmarks || []) {
  urls.add(s.radioindexUrl);
  urls.add(s.rssUrl);
  for (const ep of s.episodes || []) urls.add(ep.url);
}
for (const row of backlinks.otraShowComparison || []) {
  urls.add(row.radioindexUrl);
  urls.add(row.rssUrl);
}
for (const ex of backlinks.uuidProtocol?.examples || []) {
  urls.add(ex.seriesUrl);
  urls.add(ex.listenUrl);
}
for (const ep of backlinks.footerEpisodes || []) {
  if (ep.seriesUrl) urls.add(ep.seriesUrl);
  urls.add(ep.url);
}
for (const m of html.matchAll(/https:\/\/www\.radioindex\.org\/[^"<\s)]+/g)) {
  urls.add(m[0].replace(/&amp;/g, '&'));
}

const list = [...urls].filter((u) => !u.includes('{'));
const failures = [];

for (let i = 0; i < list.length; i += 15) {
  const results = await Promise.all(
    list.slice(i, i + 15).map(async (url) => {
      try {
        let res = await fetch(url, { redirect: 'manual', method: 'HEAD' });
        if (res.status === 405) res = await fetch(url, { redirect: 'manual' });
        return { url, status: res.status, location: res.headers.get('location') || '' };
      } catch (err) {
        return { url, status: 'ERR', location: err.message };
      }
    })
  );
  for (const r of results) {
    if (r.status !== 200) failures.push(r);
  }
}

console.log(`Checked ${list.length} unique RadioIndex backlink URLs: ${list.length - failures.length} returned HTTP 200 OK, ${failures.length} non-200.`);
if (failures.length) {
  for (const f of failures) console.error('FAIL:', f);
  process.exit(1);
}
