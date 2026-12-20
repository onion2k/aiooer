// Exercise the shipped reader with an in-memory clipboard. Check every section
// against the text served by the preview without touching the user's clipboard.
import assert from 'node:assert/strict';
import { pageMap, startSite } from './harness.mjs';
import { site as origin } from '../src/editions.mjs';
import { PAGE_FILES } from '../src/inline.mjs';
const preview = await startSite();
let sections = 0;
try {
  const page = await preview.browser.newPage({ viewport: { width: 320, height: 720 } });
  const errors = [];
  page.on('pageerror', (e) => errors.push(e.message));
  await page.route('**/*', (route) =>
    route.request().url().startsWith(preview.url('')) ? route.continue() : route.abort(),
  );
  await page.addInitScript(() => {
    Object.defineProperty(navigator, 'clipboard', {
      value: {
        writeText: async (text) => {
          window.copied = text;
        },
        write: async ([item]) => {
          window.copied = await (await item.getType('text/plain')).text();
        },
      },
    });
  });
  const pages = pageMap();
  for (const url of pages.values()) {
    await page.goto(preview.url(url));
    sections += await page.evaluate(async (canonical) => {
      const check = (ok, msg) => {
        if (!ok) throw Error(canonical + ' ' + msg);
      };
      const copy = async (button) => {
        const status = button.closest('.exports,.copy-section,.assignment').querySelector('[role=status]');
        window.copied = '';
        button.click();
        for (let n = 0; n < 100 && !status.textContent; n++) await new Promise((resolve) => setTimeout(resolve, 5));
        check(window.copied && status.textContent === 'Copied', button.textContent + ' ' + status.textContent);
        return window.copied;
      };
      check(document.querySelector('.exports summary'), 'Missing copy controls');
      document.querySelector('.exports summary').click();
      check(document.documentElement.scrollWidth <= innerWidth, 'Overflow');
      const citation = await copy(document.querySelector('[data-copy="citation"]'));
      check(citation.endsWith(canonical), 'Wrong citation');
      const md = await copy(document.querySelector('[data-copy="page"]'));
      check(md === (await (await fetch('index.md')).text()), 'Wrong Markdown');
      const briefs = [...md.matchAll(/^```assignment\n[^\n]+\n\n([\s\S]*?)\n```/gm)];
      const examples = document.querySelectorAll('.assignment');
      check(examples.length === briefs.length, 'Missing assignment');
      for (const [i, example] of examples.entries()) {
        await new Promise((resolve) => {
          example.addEventListener('toggle', resolve, { once: true });
          example.querySelector('summary').click();
        });
        check(document.documentElement.scrollWidth <= innerWidth, 'Assignment overflow');
        check((await copy(example.querySelector('button'))) === briefs[i][1], 'Wrong brief');
      }
      for (const link of document.querySelectorAll('a[href$="/SKILL.md"]:not(.ext)')) {
        const response = await fetch(link.href);
        const name = link.href.split('/').at(-2);
        check(response.ok && (await response.text()).startsWith('---\nname: ' + name + '\n'), link.href);
      }
      const buttons = document.querySelectorAll('[data-copy="section"]');
      for (const button of buttons) {
        const id = button.closest('section').querySelector('h2').id;
        const text = await copy(button);
        check(text.startsWith(citation + '#' + id + '\n') && text.split(/^## \[/m).length === 2, id);
        if (id === 'the-project-instruction-file') check(text.includes('## Done means'), 'Missing example');
      }
      return buttons.length;
    }, origin + url);
  }
  for (const width of [320, 1440]) {
    await page.setViewportSize({ width, height: 800 });
    await page.goto(preview.url(width === 320 ? '' : pages.get('Advanced1')));
    await page.getByRole('link', { name: 'Skills + Workflows', exact: true }).click();
    await page.waitForSelector(':target');
    const destination = page.locator(':target');
    assert.ok(await destination.evaluate((el) => el.getBoundingClientRect().top < innerHeight));
    const workflows = await destination.locator('..').evaluate((section) =>
      [...section.querySelectorAll('a[href$="/SKILL.md"]')].map((link) => ({
        name: link.href.split('/').at(-2),
        skill: link.href,
        lesson: link.closest('tr').querySelector('a').href,
      })),
    );
    const expected = Object.values(PAGE_FILES).filter((key) => key.startsWith('skill-'));
    assert.deepEqual(workflows.map((w) => 'skill-' + w.name).sort(), expected.sort());
    for (const { lesson, skill } of workflows) {
      await page.goto(lesson);
      const scope = new URL(lesson).hash ? page.locator('section:has(> h2:target)') : page.locator('main');
      assert.ok(await scope.locator('.assignment').count(), lesson);
      assert.ok(
        await scope.locator('a').evaluateAll((links, href) => links.some((a) => a.href === href), skill),
        lesson,
      );
    }
  }
  assert.deepEqual(errors, []);
  console.log('Checked', pages.size, 'pages and', sections, 'section copies.');
} finally {
  await preview.close();
}
