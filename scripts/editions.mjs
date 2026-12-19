// Exercise the shipped reader with an in-memory clipboard. Check every section
// against the text served by the preview without touching the user's clipboard.
import assert from 'node:assert/strict';
import { pageMap, startSite } from './harness.mjs';
import { site as origin } from '../src/editions.mjs';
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
        const status = button.closest('.exports,.copy-section').querySelector('[role=status]');
        window.copied = '';
        button.click();
        for (let n = 0; n < 100 && !status.textContent; n++) await new Promise((resolve) => setTimeout(resolve, 5));
        check(window.copied && status.textContent === 'Copied', button.textContent + ' ' + status.textContent);
        return window.copied;
      };
      document.querySelector('.exports summary').click();
      check(document.documentElement.scrollWidth <= innerWidth, 'Overflow');
      const citation = await copy(document.querySelector('[data-copy="citation"]'));
      check(citation.endsWith(canonical), 'Wrong citation');
      const md = await copy(document.querySelector('[data-copy="page"]'));
      check(md === (await (await fetch('index.md')).text()), 'Wrong Markdown');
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
  assert.deepEqual(errors, []);
  console.log('Checked', pages.size, 'pages and', sections, 'section copies.');
} finally {
  await preview.close();
}
