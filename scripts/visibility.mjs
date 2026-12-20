// Read-only HTTP smoke test for the production deploy or a local preview.
// Compare discovery files against this build so a stale deploy fails too.
import fs from 'node:fs';
import path from 'node:path';
import assert from 'node:assert/strict';
import { STATIC_SITE } from '../src/paths.mjs';
import { site, askGuide } from '../src/editions.mjs';

const root = process.argv[2] || site;
const files = [
  'robots.txt',
  'sitemap.xml',
  'llms.txt',
  'guide/routes/index.md',
  'skills/index.md',
  `skills/${askGuide.skill}/SKILL.md`,
  'llms-full.txt',
  'ai-in-the-organisation/2-ai-in-the-team/sections.md',
  'ai-in-the-organisation/2-ai-in-the-team/sections/standardising-skills-and-workflows-across-teams.md',
  'ai-in-the-organisation/2-ai-in-the-team/sections/a-90-day-plan.md',
  'practical-ai/module.md',
  'practical-ai/8-retrieval/index.md',
];
for (const route of ['', 'practical-ai/8-retrieval/', ...files]) {
  const address = new URL(route, root);
  try {
    const res = await fetch(address, { signal: AbortSignal.timeout(15000) });
    assert.equal(res.status, 200, 'HTTP ' + res.status);
    const text = await res.text();
    if (files.includes(route)) {
      assert.ok(text === fs.readFileSync(path.join(STATIC_SITE, route), 'utf8'), 'Content differs from local build');
      if (route.endsWith('.md')) assert.match(res.headers.get('content-type') || '', /^text\/(plain|markdown)/);
    } else {
      assert.doesNotMatch(res.headers.get('x-robots-tag') || '', /noindex|nosnippet|\bnone\b/i);
      assert.doesNotMatch(text, /<meta[^>]+name="robots"[^>]+(noindex|nosnippet|\bnone\b)/i);
      assert.ok(text.includes('<link rel="canonical" href="' + site + route + '">'), 'Missing canonical URL');
      assert.ok(text.includes('application/ld+json'), 'Missing structured data');
    }
    console.log('OK', address.href);
  } catch (error) {
    console.error(address.href, error.cause?.message ?? error.message);
    process.exitCode = 1;
  }
}
