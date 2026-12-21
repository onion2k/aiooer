// Exercise every reading route against the static site, including shared and excluded sections.
import assert from 'node:assert/strict';
import { startSite } from './harness.mjs';
const site = await startSite();
try {
  const errors = [];
  for (const width of [320, 1440]) {
    const p = await site.browser.newPage({ viewport: { width, height: 850 } });
    p.setDefaultTimeout(5000);
    p.on('pageerror', (e) => errors.push(e.message));
    await p.route('**/*', (r) => (r.request().url().startsWith(site.url('')) ? r.continue() : r.abort()));
    const find = (selector) => p.locator(selector);
    const checkWidth = async () =>
      assert.equal(await p.evaluate(() => document.documentElement.scrollWidth - innerWidth), 0, p.url());
    await p.goto(site.url('guide/routes/'));
    const roles = await p.evaluate(() => window.readingPaths.map((path) => path.id));
    assert.equal(roles.length, (await find('.activity').count()) / 3);
    await checkWidth();
    async function checkInstaller(container, role) {
      const trigger = container.getByRole('button', { name: /^Install suggested skills/ });
      const active = await p.evaluate(() => document.querySelector('.path-bar')?.dataset.route ?? null);
      await trigger.click();
      const picker = find('.installer .suggestions select');
      await picker.waitFor();
      assert.equal(await picker.inputValue(), role);
      const expected = await p.evaluate(
        (id) =>
          window.readingPaths
            .find((r) => r.id === id)
            .workflows.map((w) => w.skill)
            .filter(Boolean),
        role,
      );
      const selected = await find('.installer input:checked').evaluateAll((boxes) => boxes.map((box) => box.value));
      assert.deepEqual(selected.sort(), [...new Set(expected)].sort());
      await p.keyboard.press('Escape');
      assert.ok(await trigger.evaluate((el) => el === document.activeElement));
      assert.equal(await p.evaluate(() => document.querySelector('.path-bar')?.dataset.route ?? null), active);
    }
    for (const role of roles) {
      const card = find('.path-card').filter({ has: find('#path-' + role) });
      await checkInstaller(card, role);
      const quick = await card.getByRole('link', { name: 'Try three activities for ' }).getAttribute('href');
      assert.equal(
        await find(quick.replace('-step-1', '-step-3') + ' .step-actions .btn-primary').evaluate((a) =>
          new URL(a.href).searchParams.get('reading'),
        ),
        role,
      );
      await find('#path-' + role + ' a').click();
      await find('.path-guide').waitFor();
      await checkInstaller(find('.path-guide'), role);
      await checkWidth();
      assert.equal(await find('.area-grid').isVisible(), false);
      const route = await p.evaluate((id) => window.readingPaths.find((path) => path.id === id), role);
      assert.equal(await find('.path-stage li').count(), route.lessons.length);
      const md = await (await p.request.get(site.url('guide/routes/' + role + '.md'))).text();
      await find('.path-resume').click();
      for (const [i, lesson] of route.lessons.entries()) {
        await find('.complete-lesson')
          .waitFor()
          .catch((error) => {
            throw new Error(p.url() + '\n' + errors.join('\n'), { cause: error });
          });
        assert.equal(p.url(), site.url(lesson.url + '?reading=' + role));
        await checkWidth();
        assert.equal(await find('.lesson-summary').textContent(), lesson.focus);
        const ids = await find('.sec:not([hidden]):not(.optional) .sec-title').evaluateAll((list) =>
          list.map((s) => s.id),
        );
        assert.deepEqual(ids, lesson.include);
        assert.equal(await find('.sec:not([hidden]):not(.optional).condensed').count(), 0);
        assert.equal(await find('.sec.optional.condensed').count(), lesson.optional.length);
        assert.equal(await find('.skim').textContent(), 'Quick read');
        assert.equal(await find('.toc-list li:not([hidden])').count(), ids.length + lesson.optional.length);
        for (const id of [...ids, ...lesson.optional]) assert.ok(md.includes(lesson.url + 'sections/' + id + '.md'));
        if (lesson.key === 'Working10') {
          await find('.sec:not([hidden]) .task input').first().check();
          await find('#task-list button').click();
          assert.equal(await find('.task input:checked').count(), 0);
        }
        if (lesson.key === 'Advanced2') {
          assert.ok(ids.includes('watch-who-makes-the-next-decision'));
          assert.equal(ids.includes('run-a-repair-loop'), ['engineer', 'working-with-agents'].includes(role));
          await find('.skim').click();
          assert.equal(await find('.skim').textContent(), 'Expand selected sections');
          await find('.skim').click();
          assert.equal(await find('.sec.optional:not(.condensed)').count(), 0);
          await find('.sec.optional .read-section').first().click();
          assert.ok(await find('.sec.optional:not(.condensed)').count());
          await find('.complete-lesson').click();
          assert.equal(await find('.sec[hidden],.sec.condensed').count(), 0);
          await find('.complete-lesson').click();
          assert.deepEqual(
            await find('.sec:not([hidden]):not(.optional) .sec-title').evaluateAll((list) => list.map((s) => s.id)),
            ids,
          );
          assert.equal(await find('.sec:not([hidden]):not(.optional).condensed').count(), 0);
          await find('.skim').click();
          await find('.sec:not([hidden]):not(.optional) .read-section').nth(1).click();
          await find('.wordmark').click();
          await find('.welcome .btn-primary').click();
          await find('.complete-lesson').waitFor();
          assert.equal(new URL(p.url()).hash, '#' + ids[1]);
        }
        assert.ok(
          (await find('.path-bar').textContent()).includes('Lesson ' + (i + 1) + ' of ' + route.lessons.length),
        );
        await find('.pager .is-next').click();
      }
      await find('.path-guide').waitFor();
      assert.match(await find('.path-status').textContent(), /Route complete/);
      await find('.path-bar a').nth(1).click();
      await find('.path-card').first().waitFor();
    }
    const loop = 'working-with-ai-advanced/2-running-an-agentic-loop/';
    await p.goto(site.url(loop + '?reading=engineering-manager#run-a-repair-loop'));
    await find('.path-note').waitFor();
    assert.ok(await find('#run-a-repair-loop').isVisible());
    await p.goto(site.url('skills/'));
    assert.ok(await find('.path-picks a').count());
    await checkWidth();
    await find('.search-toggle').click();
    await find('.search-fields input').fill('agent');
    await find('.search-results a').first().waitFor();
    assert.match(await find('.search-results a').first().textContent(), /On your route/);
    await find('.path-search input').uncheck();
    await find('.search-close').click();
    await find('.path-bar a').last().click();
    await find('.area-grid').waitFor();
    await p.goto(site.url(loop));
    assert.equal(await find('.path-bar,.sec[hidden]').count(), 0);
    assert.equal(await find('.article.skimming,.sec.condensed').count(), 0);
    assert.equal(await find('.skim').textContent(), 'Quick read');
    await find('.skim').click();
    assert.ok(await find('.article.skimming').count());
    assert.equal(await find('.skim').textContent(), 'Show full lesson');
    await find('.skim').click();
    assert.equal(await find('.article.skimming,.sec.condensed').count(), 0);
    await p.close();
    console.log(roles.length + ' reading routes passed at ' + width);
  }
  const noScript = await site.browser.newPage({ javaScriptEnabled: false });
  await noScript.route('**/*', (r) => (r.request().url().startsWith(site.url('')) ? r.continue() : r.abort()));
  await noScript.goto(site.url('guide/?reading=engineer'));
  assert.ok(await noScript.locator('.area-grid').isVisible());
  await noScript.goto(site.url('working-with-ai/7-what-good-enough-means/?reading=engineer'));
  assert.equal(await noScript.locator('.sec[hidden],.sec.condensed').count(), 0);
  assert.ok(await noScript.locator('.sec').first().isVisible());
  await noScript.close();
  const blocked = await site.browser.newPage();
  blocked.on('pageerror', (e) => errors.push(e.message));
  await blocked.route('**/*', (r) => (r.request().url().startsWith(site.url('')) ? r.continue() : r.abort()));
  await blocked.addInitScript(() =>
    Object.defineProperty(window, 'localStorage', {
      get() {
        throw Error('Disabled');
      },
    }),
  );
  await blocked.goto(site.url('guide/?reading=engineer'));
  await blocked.locator('.path-resume').click({ timeout: 5000 });
  assert.ok(await blocked.locator('.complete-lesson').isVisible());
  assert.ok(await blocked.locator('.sec[hidden]').count());
  await blocked.close();
  assert.deepEqual(errors, []);
} finally {
  await site.close();
}
