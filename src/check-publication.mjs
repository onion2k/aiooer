import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { site, reference } from './editions.mjs';
import { STATIC_SITE } from './paths.mjs';
import { esc, smartPlain } from './inline.mjs';

// Check what will ship, including the exact boundaries reader.js uses for copy.
export function checkPublication(pages, assets) {
  const results = JSON.parse(assets.get('search.json'));
  assert.equal(new Set(results.map((r) => r.url)).size, results.length, 'Duplicate search destination');
  const destinations = new Set(results.map((r) => r.url));
  const urls = new Set(pages.map((p) => site + p.url));
  assert.equal(urls.size, pages.length, 'Two pages share a canonical URL');
  const locations = [...assets.get('sitemap.xml').matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
  assert.deepEqual(locations, [...urls], 'Sitemap differs from published pages');
  assert.ok(assets.get('robots.txt').includes('Sitemap: ' + site + 'sitemap.xml'));
  const index = assets.get('llms.txt');
  const full = assets.get('llms-full.txt');
  for (const { url, lesson, module, workflow, workflows } of pages) {
    const html = fs.readFileSync(path.join(STATIC_SITE, url, 'index.html'), 'utf8');
    assert.ok(destinations.delete(url), 'Missing search entry for ' + url);
    for (const [, id] of html.matchAll(/\sid="([^"]+)"/g)) destinations.delete(url + '#' + id);
    const md = assets.get(url + 'index.md');
    const canonical = site + url;
    assert.ok(html.includes('<link rel="canonical" href="' + canonical + '">'), url);
    const graph = JSON.parse(/<script type="application\/ld\+json">(.*?)<\/script>/.exec(html)[1])['@graph'];
    assert.equal(graph[0].url, canonical);
    assert.ok(index.includes('](' + canonical + 'index.md)'), canonical);
    assert.ok(md.includes('[Read online](' + canonical + ')') && full.includes(md), canonical);
    const skill = workflow?.guide ?? (workflows ? reference : null);
    if (skill) {
      const { metadata: m } = skill;
      for (const value of [
        skill.description,
        m.author,
        'v' + m.version,
        m.requirements,
        m.inputs,
        m.result,
        skill.reason,
        m.category + ' skill',
        m.language,
      ]) {
        assert.ok(html.includes(esc(value)) && md.includes(value), url + ' missing skill detail ' + value);
      }
      assert.ok(
        html.includes('— ' + skill.size + '.') && md.includes('— ' + skill.size + '.'),
        url + ' missing recommended size',
      );
      for (const other of skill.related ?? []) {
        assert.ok(
          html.includes('href="../../' + other.path + '"') && md.includes(site + other.path),
          url + ' missing ' + other.path,
        );
      }
    }
    if (module) assert.ok(assets.get(url + 'module.md').includes(md), canonical);
    if (!lesson) continue;
    assert.ok(assets.get(lesson.moduleSlug + '/module.md').includes(md), canonical);
    assert.ok(html.includes(esc(lesson.summary)) && md.includes(lesson.summary), canonical);
    const directory = assets.get(url + 'sections.md');
    assert.ok(
      index.includes('](' + canonical + 'sections.md)') && md.includes('](' + canonical + 'sections.md)'),
      canonical,
    );
    const pieces = md.split(/^## (?=\[)/m).slice(1);
    assert.equal(pieces.length, lesson.sections.length, canonical);
    for (const [i, s] of lesson.sections.entries()) {
      assert.ok(
        pieces[i].split('\n')[0].endsWith(s.heading + '](' + canonical + '#' + s.id + ')') &&
          html.includes('id="' + s.id + '"'),
        canonical + '#' + s.id,
      );
      const file = url + 'sections/' + s.id + '.md';
      assert.ok(directory.includes('](' + site + file + ')'), file);
      assert.ok(assets.get(file)?.endsWith('## ' + pieces[i].trimEnd() + '\n\nEnd of section.\n'), file);
      for (const b of s.blocks.filter((b) => b.type === 'myth')) {
        const q = smartPlain(b.question);
        assert.ok(html.includes(esc(q)) && pieces[i].includes('### ' + q), canonical + '#' + b.id);
      }
    }
  }
  assert.deepEqual([...destinations], [], 'Missing search targets');
  for (const [name, text] of assets) {
    if (!/\.(md|txt)$/.test(name)) continue;
    assert.doesNotMatch(text, /\]\(file\/|^```(mermaid|calculator)$/m, name);
    for (const [, link] of text.matchAll(/\]\((https?:\/\/[^)\s]+)\)/g)) {
      if (link.startsWith(site))
        assert.ok(urls.has(link.split('#')[0]) || assets.has(link.slice(site.length)), name + ' links to ' + link);
    }
  }
}
