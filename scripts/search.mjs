import assert from 'node:assert/strict';
import { pageMap, startSite, AXE_PATH } from './harness.mjs';

const preview = await startSite();
try {
  const pages = pageMap();
  for (const width of [320, 1440]) {
    const page = await preview.browser.newPage({ viewport: { width, height: 800 } });
    page.setDefaultTimeout(5000);
    const errors = [];
    page.on('pageerror', (e) => errors.push(e.message));
    let requests = 0;
    await page.route('**/*', (route) => {
      const url = route.request().url();
      if (!url.startsWith(preview.url(''))) return route.abort();
      if (url.endsWith('/search.json')) requests++;
      return route.continue();
    });
    await page.goto(preview.url(pages.get('Advanced2')));
    assert.equal(requests, 0);
    const opener = page.locator('.search-toggle');
    const dialog = page.getByRole('dialog');
    const input = dialog.getByRole('searchbox');
    const scope = dialog.getByRole('combobox');
    const first = dialog.getByRole('link').first();
    await opener.click();
    assert.ok(await input.evaluate((el) => el === document.activeElement));
    await input.fill('agentic loops');
    await first.waitFor();
    assert.equal(await first.evaluate((a) => a.href), page.url());
    await page.addScriptTag({ path: AXE_PATH });
    assert.deepEqual(
      await page.evaluate(async () => (await window.axe.run('.site-search')).violations.map((v) => v.id)),
      [],
    );
    assert.ok(await dialog.evaluate((el) => el.scrollWidth <= el.clientWidth));
    await page.keyboard.press('Escape');
    assert.ok(await opener.evaluate((el) => el === document.activeElement));
    await page.keyboard.press('Control+k');
    await input.fill('no-such-xyzzy');
    assert.match(await dialog.getByRole('status').innerText(), /No matches/);
    await input.fill('agent');
    await dialog.getByText('Show more results').click();
    assert.equal(await dialog.getByRole('link').count(), 24);
    assert.equal(requests, 1);
    await scope.selectOption('Workflows');
    await input.fill('run-agent-loop');
    await input.press('Enter');
    await page.waitForURL(preview.url(pages.get('workflow-run-a-repair-loop')));
    for (const file of ['site.mjs', 'check.mjs']) {
      const [download] = await Promise.all([page.waitForEvent('download'), page.getByText('Download ' + file).click()]);
      assert.equal(download.suggestedFilename(), file);
      assert.equal(await download.failure(), null);
    }
    await page.goto(preview.url(pages.get('Skills')));
    await page.locator('#workflow-query').fill('unmatched-xyzzy');
    await opener.click();
    await scope.selectOption('Workflows');
    await input.fill('consult the AI field guide');
    await first.click();
    const skill = page.locator('#consult-ai-field-guide:target');
    await skill.waitFor();
    const [download] = await Promise.all([page.waitForEvent('download'), skill.locator('a[download]').click()]);
    assert.equal(download.suggestedFilename(), 'SKILL.md');
    assert.equal(await download.failure(), null);
    await opener.click();
    await input.fill('final crop');
    await scope.selectOption('Workflows');
    await first.click();
    await page.waitForSelector('.workflow-page .assignment[open]');
    assert.equal(await page.locator('#prepare + .split-body .assignment').count(), 2);
    await page.goto(preview.url(pages.get('Models')));
    await page.locator('.filter-panel summary').click();
    await page.locator('#model-search').fill('unmatched-xyzzy');
    await opener.click();
    await scope.selectOption('Models');
    await input.fill('Claude Fable');
    await first.click();
    await page.waitForSelector('.model-row:target');
    await opener.click();
    await scope.selectOption('Resources');
    await input.fill('illustrated transformer');
    await first.click();
    await page.waitForSelector('.learn-card:target');
    await page.route('**/search.json', (route) => route.abort(), { times: 1 });
    await opener.click();
    await dialog.getByText(/could not load/).waitFor();
    await dialog.getByRole('button', { name: 'Close search' }).click();
    await opener.click();
    await input.fill('agent');
    await first.click();
    await page.waitForSelector('dt:target');
    assert.deepEqual(errors, []);
    console.log('Search passed at', width);
    await page.close();
  }
} finally {
  await preview.close();
}
