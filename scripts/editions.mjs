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
        const status = button.closest('.exports,.copy-section,.assignment,.skill-copy').querySelector('[role=status]');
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
      for (const figure of document.querySelectorAll('.worked-example')) {
        const image = figure.querySelector('img');
        image.loading = 'eager';
        await image.decode();
        check(md.includes(figure.querySelector('figcaption').lastChild.textContent), 'Missing example in Markdown');
      }
      for (const story of document.querySelectorAll('.storyboard')) {
        const captions = Array.from(story.querySelectorAll('li'), (li) => li.textContent);
        check(captions.length === 3 && md.includes(captions.join(' ')), 'Missing illustrated example in Markdown');
      }
      const briefs = [...md.matchAll(/^```assignment\n[^\n]+\n\n([\s\S]*?)\n```/gm)];
      const examples = document.querySelectorAll('.assignment');
      check(examples.length === briefs.length, 'Missing assignment');
      for (const [i, example] of examples.entries()) {
        if (!example.open)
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
      if (document.querySelector('.workflow-page #source')) {
        const links = [...document.querySelectorAll('.workflow-step a[href^="https://"]')];
        check(links.length >= 4 && links.every((a) => md.includes('](' + a.href + ')')), 'Missing external source');
        check(!document.querySelector('[download="SKILL.md"]'), 'External skill offered as a local download');
      } else if (document.querySelector('.workflow-page')) {
        const panel = document.querySelector('.skill-panel');
        const download = panel.querySelector('a[download="SKILL.md"]');
        const skill = download.href.split('/').at(-2);
        const source = await (await fetch(download.href)).text();
        const body = source.split('\n---\n')[1].trim();
        check((await copy(panel.querySelector('[data-copy="skill"]'))) === body, 'Wrong skill instructions');
        panel.querySelector('details').open = true;
        check(panel.querySelector('.skill-text').textContent === body, 'Wrong preview');
        for (const [folder, prefix] of [
          ['.agents', '$'],
          ['.claude', '/'],
        ]) {
          const path = folder + '/skills/' + skill + '/SKILL.md';
          check(panel.textContent.includes(path) && md.includes(path), 'Missing ' + path);
          check(
            panel.textContent.includes(prefix + skill) && md.includes('`' + prefix + skill + '`'),
            'Wrong invocation',
          );
        }
        const manual = source.split('\n---\n')[0].includes('\ndisable-model-invocation: true');
        const policy = panel.querySelector('[download="openai.yaml"]');
        check(Boolean(policy) === manual && md.includes('openai.yaml') === manual, 'Wrong invocation policy');
        if (manual) {
          const path = '.agents/skills/' + skill + '/agents/openai.yaml';
          check(panel.textContent.includes(path) && md.includes(path), 'Missing ' + path);
          check(policy.href === new URL('agents/openai.yaml', download.href).href, 'Wrong policy link');
          const yaml = await (await fetch(policy.href)).text();
          check(yaml.includes('policy:\n  allow_implicit_invocation: false'), 'Invalid Codex policy');
        }
        check(document.documentElement.scrollWidth <= innerWidth, 'Skill overflow');
      }
      const guide = document.getElementById('ask-the-guide');
      if (guide) {
        const file = guide.closest('section').querySelector('a[download="SKILL.md"]');
        const skill = await (await fetch(file.href)).text();
        const index = await (await fetch('llms.txt')).text();
        const url = canonical + file.getAttribute('href');
        check(md.includes(url) && index.includes(url), 'Missing reference skill in guide downloads');
        check(
          skill.includes(canonical + 'llms.txt') && skill.includes(canonical + 'llms-full.txt'),
          'Wrong guide sources',
        );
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
    await page.goto(preview.url(''));
    await page.locator('.start').click();
    assert.equal(new URL(page.url()).hash, '#suggested-routes');
    await page.locator('.entry a').first().click();
    for (let n = 1; n <= 3; n++) {
      const activity = page.locator('.activity:target');
      assert.equal(await page.locator('.activity:visible').count(), 1);
      assert.equal(await activity.locator('.label').innerText(), 'STEP ' + n + ' OF 3');
      assert.equal(await page.locator('.path-choices').isVisible(), false);
      if (n < 3) {
        await activity.locator('[data-copy=prompt]').click();
        await activity.getByText('Copied', { exact: true }).waitFor();
        assert.equal(await page.evaluate(() => window.copied), await activity.locator('blockquote').textContent());
      }
      await activity.locator('.practice summary').click();
      assert.ok(await activity.locator('.practice details p').isVisible());
      await activity.locator('.step-actions .btn-primary').click();
    }
    await page.locator('.path-guide').waitFor();
    assert.equal(new URL(page.url()).searchParams.get('reading'), 'new-to-ai');
    await page.locator('.path-bar a').last().click();
    await page.locator('.area-grid').waitFor();
    await page.goto(preview.url(pages.get('Skills')));
    await page.locator('.skill-examples summary').click();
    const links = await page.locator('.skill-examples a').evaluateAll((items) => items.map((item) => item.href));
    assert.equal(links.length, 6);
    for (const url of links) {
      await page.goto(url);
      const figure = page.locator('figure:target');
      assert.ok(await figure.isVisible(), url);
      if (url.endsWith('#try-window')) continue;
      const combinations = await figure.evaluate((el) => {
        const groups = [...el.querySelectorAll('fieldset')].map((field) => [...field.querySelectorAll('button')]);
        const choices = groups.reduce(
          (sets, buttons) => sets.flatMap((set) => buttons.map((button) => [...set, button])),
          [[]],
        );
        return choices.map((buttons) => {
          buttons.forEach((button) => button.click());
          const panels = el.querySelectorAll('.outcome-panel:not([hidden])');
          if (panels.length !== 1 || !buttons.every((button) => button.getAttribute('aria-pressed') === 'true'))
            throw Error('Incorrect selection');
          const panel = panels[0];
          if (el.scrollWidth > el.clientWidth + 1) throw Error(el.id + ' overflow');
          return [
            buttons.map((button) => button.textContent),
            panel.innerText,
            panel.querySelectorAll('.shown').length,
          ];
        });
      });
      for (const [[a, b], result, shown] of combinations) {
        const id = new URL(url).hash;
        if (id === '#try-review-queue') assert.ok(result.includes(Math.max(0, 5 * (a - b)) + ' waiting on Friday.'));
        if (id === '#try-memory') assert.ok(result.includes(Number(a) + Number(b) + 2 + ' GB needed'));
        if (id === '#try-versions') assert.equal(shown, b === 'Filter on' ? Number(a === 'New') : a === 'New' ? 3 : 2);
        if (id === '#try-chart')
          assert.ok(
            result.includes({ 'Hide scale': 'What percentage', 'Start at 0': '100%', 'Start at 80': '20%' }[a]),
          );
        if (id === '#try-quantisation') assert.ok(result.includes(a === '16' ? 'distinct values' : 'share a value'));
      }
    }
    await page.goto(links.find((url) => url.endsWith('#try-window')));
    const windowGuide = page.locator('.shelf');
    const active = windowGuide.locator('.shelf-step:visible');
    for (const total of ['3,500', '6,500', '8,500', '7,500']) {
      assert.equal(await active.locator('.shelf-total b').innerText(), total);
      assert.equal(await active.locator('.over-budget').count(), total === '8,500' ? 1 : 0);
      await windowGuide.locator('.btn').click();
    }
    assert.equal(await active.locator('.shelf-total b').innerText(), '3,500');
    await windowGuide.locator('.btn').click();
    await windowGuide.getByRole('button', { name: 'Back', exact: true }).click();
    assert.equal(await active.locator('.shelf-total b').innerText(), '3,500');
    // A lesson opens in full, so its takeaways show once Quick read is chosen.
    await page.goto(preview.url(pages.get('Org2')));
    assert.equal(await page.locator('.takeaway:visible').count(), 0);
    await page.locator('.skim').click();
    assert.equal(await page.locator('.takeaway:visible').count(), 11);
    assert.equal(await page.locator('.sec .plain:visible').count(), 0);
    await page.locator('.toc-toggle[aria-controls=toc-list]').click();
    const finder = page.locator('#find-section');
    await finder.fill('unmatched-example');
    assert.equal(await page.locator('.toc-list a:visible').count(), 0);
    await finder.fill('standardising skills');
    await page.locator('.toc-list a[href="#standardising-skills-and-workflows-across-teams"]').click();
    const section = page.locator('.sec:has(> h2:target)');
    assert.ok(await section.locator('.plain').isVisible());
    assert.equal(await page.locator('.sec.condensed').count(), (await page.locator('.sec').count()) - 1);
    await section.locator('.section-actions a').first().click();
    assert.ok(await finder.isVisible());
    await finder.fill('90-day plan');
    await finder.press('Enter');
    await page.waitForURL(/#a-90-day-plan$/);
    assert.ok(await section.locator('.figure').first().isVisible());
    await page.locator('.skim').click();
    assert.equal(await page.locator('.sec.condensed').count(), 0);

    await page.goto(preview.url(pages.get('Working10')));
    const checkbox = page.locator('.task input').first();
    await checkbox.check();
    await page.locator('.skim').click();
    await page.locator('.sec:has(.task) .read-section').first().click();
    assert.ok((await checkbox.isChecked()) && (await checkbox.isVisible()));
    await page.locator('.return-to-skim:visible').click();
    assert.ok(!(await checkbox.isVisible()));
    await page.goto(preview.url(width === 320 ? '' : pages.get('Advanced1')));
    if (width === 320) await page.locator('.menu-toggle').click();
    await page.locator('.header-actions').getByRole('link', { name: 'Skills + Workflows' }).click();
    assert.equal(page.url(), preview.url(pages.get('Skills')));
    assert.equal(await page.locator('.workflow-section h2').first().innerText(), 'Everyday workflows');
    await page.goto(preview.url(pages.get('Skills') + '#model-sizes'));
    await page.locator('.size-guide[open]').waitFor();
    const models = await page
      .locator('#model-sizes li a')
      .evaluateAll((links) => links.map((a) => [a.textContent, a.href]));
    assert.equal(models.length, 3);
    for (const [name, href] of models) {
      await page.goto(href);
      assert.equal(await page.locator('.model-row:target .model-name-text').textContent(), name);
    }
    // The Markdown edition lists the dates the page does, each with the whole
    // address of its model.
    await page.goto(preview.url(pages.get('Models')));
    const dated = await page.locator('.directory-dates [data-what]').evaluateAll((rows) =>
      rows.map((row) => {
        const a = row.querySelector('a');
        return [row.closest('[data-on]').querySelector('time').textContent, a.textContent, a.hash, row.textContent];
      }),
    );
    const inMarkdown = await (await page.request.get(preview.url(pages.get('Models') + 'index.md'))).text();
    assert.ok(dated.length, 'No announced dates to compare');
    for (const [day, name, hash, says] of dated)
      assert.ok(
        inMarkdown.includes(`${day} — [${name}](${origin}models/${hash})${says.slice(name.length)}`),
        'The Markdown edition leaves out ' + says,
      );
    await page.goto(preview.url(pages.get('Skills')));
    const workflows = await page.locator('.workflow:has(.assignment)').evaluateAll((items) =>
      items.map((item) => ({
        detail: item.querySelector('h3 a').href,
        template: item.querySelector('.brief').textContent,
        title: item.querySelector('h3 a').textContent,
        lesson: item.querySelector('.workflow-actions a').href,
        skill: item.querySelector('[download]').href,
        id: item.id,
      })),
    );
    const expected = Object.values(PAGE_FILES).filter((key) => key.startsWith('skill-'));
    assert.deepEqual([...new Set(workflows.map((w) => 'skill-' + w.skill.split('/').at(-2)))].sort(), expected.sort());
    const reference = page.locator('#consult-ai-field-guide');
    await page.getByRole('button', { name: 'Everyday', exact: true }).click();
    await page.locator('#workflow-query').fill('field guide reference');
    assert.equal(await page.locator('.workflow:visible').count(), 1);
    await reference.locator('summary').click();
    assert.equal(
      await reference.locator('a[download]').evaluate((a) => a.href),
      preview.url('skills/consult-ai-field-guide/SKILL.md'),
    );
    assert.equal(await reference.locator('h3 a').evaluate((a) => a.href), preview.url('#ask-the-guide'));
    assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth));
    await page.getByRole('button', { name: 'Creative', exact: true }).click();
    await page.locator('#workflow-query').fill('final crop');
    assert.equal(await page.locator('.workflow:visible').count(), 1);
    await page.locator('#workflow-query').fill('unmatched-example');
    assert.equal(await page.locator('.workflow:visible').count(), 0);
    await page.locator('#workflow-query').fill('');
    await page.getByRole('button', { name: 'All', exact: true }).click();
    const external = await page.locator('#external .workflow').count();
    assert.ok(external >= 8);
    assert.equal(await page.locator('.workflow:visible').count(), workflows.length + 1 + external);
    for (const [label, n] of [
      ['External', external],
      ['Self-improvement', 4],
    ]) {
      await page.getByRole('button', { name: label, exact: true }).click();
      assert.equal(await page.locator('.workflow:visible').count(), n);
      assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth));
    }
    const otherPages = await page.locator('#external .workflow h3 a').evaluateAll((as) => as.map((a) => a.href));
    for (const href of otherPages) {
      await page.goto(href);
      assert.ok(await page.locator('#source + .split-body a[href^="https://github.com/"]').count());
      assert.ok(await page.locator('#brief + .split-body .assignment[open]').count());
      assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), href);
    }
    for (const { lesson, id, detail, skill, title, template } of workflows) {
      await page.goto(detail);
      assert.equal(await page.locator('h1').textContent(), title);
      assert.match(template, /\[[^\]]+\]/);
      assert.equal(await page.locator('#brief + .split-body .assignment[open] .brief').textContent(), template);
      assert.ok(await page.locator('#prepare + .split-body .assignment').count());
      assert.equal(
        await page
          .locator('.workflow-page [download="SKILL.md"]')
          .first()
          .evaluate((a) => a.href),
        skill,
      );
      assert.equal(await page.getByText('Read the lesson', { exact: true }).evaluate((a) => a.href), lesson);
      assert.equal(await page.getByText('All workflows', { exact: true }).evaluate((a) => a.hash), '#' + id);
      await page.goto(lesson);
      assert.ok(await page.locator('section:has(> h2:target) .assignment').count(), lesson);
      assert.ok(
        await page.locator('.related a').evaluateAll((links, url) => links.some((a) => a.href === url), detail),
      );
    }
    await page.goto(preview.url(pages.get('Media7')));
    assert.ok(!(await page.locator('#lesson-list').isVisible()));
    assert.ok(!(await page.locator('#toc-list').isVisible()));
    await page.locator('.lesson-nav button').click();
    assert.ok(await page.locator('.parts-item [aria-current]').isVisible());
    await page.goto(preview.url(pages.get('Advanced2')));
    await page.locator('.lesson-nav button').click();
    assert.ok(await page.locator('.parts-group[open] [aria-current=page]').isVisible());
    await page.locator('.parts-group[open] a').first().click();
    assert.equal(page.url(), preview.url(pages.get('Advanced1')));
    await page.locator('.toc-toggle[aria-controls=toc-list]').click();
    await page.locator('.toc-list a').nth(1).click();
    assert.ok(await page.locator('h2:target').isVisible());
    await page.goto(preview.url(pages.get('Working10') + '#try-a-guided-workflow')).catch((e) => {
      if (!e.message.includes('ERR_ABORTED')) throw e;
    });
    await page.waitForURL(preview.url(pages.get('Skills')));
  }
  assert.deepEqual(errors, []);
  console.log('Checked', pages.size, 'pages and', sections, 'section copies.');
} finally {
  await preview.close();
}
