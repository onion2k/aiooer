import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import { execFile } from 'node:child_process';
import { promisify } from 'node:util';
import { unzipSync, strFromU8 } from 'fflate';
import { parseSkill } from '../src/skills.mjs';
import { startSite, AXE_PATH, workflowPages } from './harness.mjs';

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
  const suggestions = modal.locator('.suggestions select');
  const checked = () => modal.locator('input:checked').evaluateAll((inputs) => inputs.map((i) => i.value).sort());
  const routes = JSON.parse(await fs.readFile('content/reading-paths.json', 'utf8')).paths;
  for (const route of routes) {
    await suggestions.selectOption(route.id);
    const skills = workflowPages.filter((w) => !w.external && route.workflows.includes(w.id)).map((w) => w.skill);
    assert.deepEqual(await checked(), [...new Set(skills)].sort(), route.title);
    assert.ok(await modal.evaluate((el) => el.scrollWidth <= el.clientWidth), route.title);
  }
  await suggestions.selectOption('self-improvement');
  assert.deepEqual(await checked(), [
    'learn-with-hints',
    'make-your-own-call',
    'review-an-ai-session',
    'test-a-better-brief',
  ]);
  await modal.getByText('Select all').click();
  assert.equal(await modal.locator('.plan>div').count(), names.length);
  await modal.getByText('Clear', { exact: true }).click();
  assert.ok(await action.isDisabled());
  await suggestions.selectOption('new-to-ai');
  await modal.locator('input[value="prove-the-check"]').uncheck();
  await modal.locator('input[value="run-agent-loop"]').check();
  assert.deepEqual(await checked(), ['agree-the-brief', 'run-agent-loop']);
  await modal.getByText('Continue with 2 skills').click();
  assert.equal(await modal.locator('#method').inputValue(), 'prompt');
  assert.equal(await action.textContent(), 'Copy prompt');
  await modal.locator('#method').selectOption('browser');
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
  // A protected location can look like a cancellation to the picker.
  await modal.locator('#method').selectOption('browser');
  for (const error of ['AbortError', 'NotAllowedError']) {
    await page.evaluate((error) => {
      window.showDirectoryPicker = async () => {
        throw new DOMException('Access blocked', error);
      };
    }, error);
    await action.click();
    await modal.getByText('Use ZIP instead').click();
    assert.equal(await modal.locator('#method').inputValue(), 'zip');
    assert.deepEqual(await checked(), ['agree-the-brief', 'run-agent-loop']);
    await modal.locator('#method').selectOption('browser');
  }
  await page.evaluate(() => {
    window.showDirectoryPicker = async () => ({
      name: 'restricted',
      async getDirectoryHandle(name, { create }) {
        throw new DOMException(name, create ? 'NotAllowedError' : 'NotFoundError');
      },
    });
  });
  await action.click();
  await modal.getByText('Install 2 skills in restricted').waitFor();
  await action.click();
  await modal.getByText('Installation incomplete').waitFor();
  assert.ok(await modal.getByText('Use ZIP instead').isVisible());
  await modal.locator('#destination').selectOption('personal');
  assert.equal(await modal.locator('#method').inputValue(), 'prompt');
  assert.ok(await modal.locator('#method option[value="browser"]').evaluate((option) => option.disabled));
  const prompt = modal.getByLabel('Installation prompt');
  const bulk = await prompt.inputValue();
  assert.match(bulk, /for Codex across all my projects/);
  assert.equal(bulk.split('https://').length - 1, Object.keys(expected).length);
  for (const [dest, text] of Object.entries(expected)) {
    const source = dest.replace('.agents/', '');
    assert.ok(bulk.includes('https://ai.ooer.com/' + source + ' → ~/' + dest));
    assert.equal(await (await page.request.get(preview.url(source))).text(), text);
  }
  await page.evaluate(() => {
    Object.defineProperty(navigator, 'clipboard', {
      value: {
        writeText: async (text) => {
          window.copied = text;
        },
      },
    });
  });
  await modal.getByRole('button', { name: 'Copy prompt' }).click();
  assert.equal(await page.evaluate(() => window.copied), bulk);
  assert.ok(await modal.evaluate((el) => el.scrollWidth <= el.clientWidth));
  await modal.locator('#assistant').selectOption('.github');
  assert.match(await prompt.inputValue(), /~\/\.copilot\/skills\/run-agent-loop\/SKILL.md/);
  assert.doesNotMatch(await prompt.inputValue(), /openai.yaml/);
  await modal.locator('#method').selectOption('terminal');
  const home = path.join(cwd, 'home');
  await fs.mkdir(home);
  for (const [assistant, base] of [
    ['.agents', '.agents'],
    ['.github', '.copilot'],
    ['.claude', '.claude'],
  ]) {
    await modal.locator('#assistant').selectOption(assistant);
    assert.ok((await modal.locator('.plan summary').first().textContent()).startsWith('~/' + base + '/skills/'));
    const cmd = await modal.locator('textarea').inputValue();
    const program = cmd.slice(9, -1).replace('https://ai.ooer.com/skills.json', preview.url('skills.json'));
    await promisify(execFile)(process.execPath, ['-e', program], {
      cwd,
      env: { ...process.env, HOME: home, USERPROFILE: home },
    });
    for (const [file, text] of Object.entries(expected)) {
      if (base !== '.agents' && file.endsWith('.yaml')) continue;
      assert.equal(await fs.readFile(path.join(home, file.replace('.agents', base)), 'utf8'), text);
    }
  }
  await modal.locator('#method').selectOption('zip');
  await modal.locator('#assistant').selectOption('.github');
  const [personalZip] = await Promise.all([page.waitForEvent('download'), action.click()]);
  assert.deepEqual(Object.keys(unzipSync(await fs.readFile(await personalZip.path()))).sort(), [
    '.copilot/skills/agree-the-brief/SKILL.md',
    '.copilot/skills/run-agent-loop/SKILL.md',
  ]);
  await page.keyboard.press('Escape');
  await page.setViewportSize({ width: 1280, height: 850 });
  await page.addInitScript(() => {
    window.showDirectoryPicker = undefined;
  });
  await page.goto(preview.url('skills/?reading=engineer'));
  await page.getByRole('button', { name: 'Install multiple skills' }).click();
  await boxes.first().waitFor();
  assert.equal(await suggestions.inputValue(), 'engineer');
  assert.equal((await checked()).length, 5);
  assert.ok((await checked()).includes('learn-a-codebase'));
  assert.ok(!(await checked()).includes('resume-the-work'));
  await page.addScriptTag({ path: AXE_PATH });
  assert.deepEqual(
    await page.evaluate(async () => (await window.axe.run('.installer')).violations.map((v) => v.id)),
    [],
  );
  await page.keyboard.press('Escape');
  // Check the actual downloaded skill against the workflow, independently of the installer mapping.
  for (const workflow of workflowPages.filter((w) => !w.external)) {
    await page.goto(preview.url(workflow.path));
    const links = await page.locator('[download="SKILL.md"]').all();
    assert.ok(links.length, workflow.path);
    const href = await links[0].evaluate((a) => a.href);
    for (const link of links) assert.equal(await link.evaluate((a) => a.href), href);
    const name = new URL(href).pathname.split('/').at(-2);
    const skill = parseSkill(name, await (await page.request.get(href)).text());
    assert.equal(skill.title, workflow.title, workflow.path);
    assert.equal(skill.metadata.workflow, skill.metadata.homepage + workflow.path);
    assert.equal(skill.metadata.lesson, skill.metadata.homepage + workflow.url);
    await page.locator('[data-install]').first().click();
    await modal.locator('.plan summary').first().waitFor();
    assert.deepEqual(await checked(), [name]);
    assert.equal(await modal.locator('#method').inputValue(), 'prompt');
    const sources = (await prompt.inputValue()).match(/https:\/\/[^\s]+\/SKILL.md/g);
    assert.deepEqual(sources, [skill.metadata.homepage + 'skills/' + name + '/SKILL.md']);
  }
  await page.goto(preview.url('skills/run-a-repair-loop/'));
  await page.locator('[data-install]').first().click();
  await modal.locator('.plan summary').first().waitFor();
  assert.equal(await modal.locator('#method').inputValue(), 'prompt');
  assert.equal(await modal.locator('.plan summary').textContent(), '.claude/skills/run-agent-loop/SKILL.md');
  assert.match(await prompt.inputValue(), /skill for Claude Code in the current project/);
  assert.equal((await prompt.inputValue()).split('https://').length - 1, 1);
  await page.evaluate(() => Object.defineProperty(navigator, 'clipboard', { value: undefined }));
  await action.click();
  assert.ok(await modal.getByText('Copy the selected prompt manually.').isVisible());
  assert.equal(
    await prompt.evaluate((el) => el.value.slice(el.selectionStart, el.selectionEnd)),
    await prompt.inputValue(),
  );
  await modal.locator('#assistant').selectOption('.github');
  assert.equal(await modal.locator('.plan summary').textContent(), '.github/skills/run-agent-loop/SKILL.md');
  assert.deepEqual(errors, []);
  console.log('Installation checks passed');
} finally {
  await preview.close();
  await fs.rm(cwd, { recursive: true, force: true });
}
