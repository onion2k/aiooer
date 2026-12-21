import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import { execFile } from 'node:child_process';
import { promisify } from 'node:util';
import { unzipSync, strFromU8 } from 'fflate';
import { startSite, AXE_PATH } from './harness.mjs';

const preview = await startSite();
const cwd = await fs.mkdtemp(path.join(os.tmpdir(), 'field-guide-'));
try {
  const page = await preview.browser.newPage({ viewport: { width: 320, height: 750 } });
  page.setDefaultTimeout(5000);
  const errors = [];
  page.on('pageerror', (e) => errors.push(e.message));
  // Substitute the picker only. The browser supplies real directory/file handles in private storage.
  await page.addInitScript(() => {
    window.showDirectoryPicker = async () =>
      (await navigator.storage.getDirectory()).getDirectoryHandle('sample', { create: true });
  });
  await page.goto(preview.url('skills/'));
  await page.getByRole('button', { name: 'Install multiple skills' }).click();
  const modal = page.locator('.installer');
  const action = modal.locator('.action');
  const boxes = modal.locator('input');
  await boxes.first().waitFor();
  const names = await boxes.evaluateAll((inputs) => inputs.map((i) => i.value));
  assert.equal(new Set(names).size, names.length);
  assert.deepEqual(names.sort(), (await fs.readdir('skills')).filter((n) => !n.startsWith('.')).sort());
  assert.equal(await page.locator('#external [data-install]').count(), 0);
  await modal.getByText('Select all').click();
  assert.equal(await modal.locator('.plan>div').count(), names.length);
  await modal.getByText('Clear', { exact: true }).click();
  assert.ok(await action.isDisabled());
  for (const name of ['agree-the-brief', 'run-agent-loop']) await modal.locator('[value="' + name + '"]').check();
  await modal.getByText('Continue with 2 skills').click();
  await modal.locator('#assistant').selectOption('.agents');
  assert.ok(await modal.evaluate((el) => el.scrollWidth <= el.clientWidth));
  await page.addScriptTag({ path: AXE_PATH });
  assert.deepEqual(
    await page.evaluate(async () => (await window.axe.run('.installer')).violations.map((v) => v.id)),
    [],
  );
  await action.click();
  await modal.getByText('Install 2 skills in sample').waitFor();
  await action.click();
  await modal.getByText('Finished').waitFor();
  const expected = {};
  for (const file of ['agree-the-brief/SKILL.md', 'run-agent-loop/SKILL.md', 'run-agent-loop/agents/openai.yaml']) {
    const dest = '.agents/skills/' + file;
    expected[dest] = await fs.readFile('skills/' + file, 'utf8');
    assert.equal(
      await page.evaluate(async (dest) => {
        let dir = await window.showDirectoryPicker();
        const parts = dest.split('/');
        const name = parts.pop();
        for (const part of parts) dir = await dir.getDirectoryHandle(part);
        return (await (await dir.getFileHandle(name)).getFile()).text();
      }, dest),
      expected[dest],
    );
  }
  await page.evaluate(async () => {
    let dir = await window.showDirectoryPicker();
    for (const name of ['.agents', 'skills', 'agree-the-brief']) dir = await dir.getDirectoryHandle(name);
    const stream = await (await dir.getFileHandle('SKILL.md')).createWritable();
    await stream.write("  version: '0.9.0'\n");
    await stream.close();
  });
  await modal.getByText('Change folder').click();
  await action.click();
  await modal.getByText('No new skills').waitFor();
  assert.match(await modal.innerText(), /local v0.9.0 differs/);
  assert.match(await modal.innerText(), /Already installed/);
  await modal.locator('#method').selectOption('zip');
  const [download] = await Promise.all([page.waitForEvent('download'), action.click()]);
  const files = unzipSync(await fs.readFile(await download.path()));
  assert.deepEqual(Object.fromEntries(Object.entries(files).map(([k, v]) => [k, strFromU8(v)])), expected);
  await modal.locator('#method').selectOption('terminal');
  const cmd = await modal.locator('textarea').inputValue();
  assert.ok(cmd.startsWith("node -e '") && cmd.endsWith("'"));
  const program = cmd.slice(9, -1).replace('https://ai.ooer.com/skills.json', preview.url('skills.json'));
  assert.ok(!program.includes("'"));
  const run = () => promisify(execFile)(process.execPath, ['-e', program], { cwd });
  await run();
  for (const [file, text] of Object.entries(expected))
    assert.equal(await fs.readFile(path.join(cwd, file), 'utf8'), text);
  assert.match((await run()).stdout, /Skipped existing/);
  await page.keyboard.press('Escape');
  await page.setViewportSize({ width: 1280, height: 850 });
  await page.addInitScript(() => {
    window.showDirectoryPicker = undefined;
  });
  await page.goto(preview.url('skills/run-a-repair-loop/'));
  await page.locator('[data-install]').first().click();
  await modal.locator('.plan summary').first().waitFor();
  assert.equal(await modal.locator('#method').inputValue(), 'zip');
  assert.equal(await modal.locator('.plan summary').textContent(), '.claude/skills/run-agent-loop/SKILL.md');
  await modal.locator('#assistant').selectOption('.github');
  assert.equal(await modal.locator('.plan summary').textContent(), '.github/skills/run-agent-loop/SKILL.md');
  assert.deepEqual(errors, []);
  console.log('Installation checks passed');
} finally {
  await preview.close();
  await fs.rm(cwd, { recursive: true, force: true });
}
