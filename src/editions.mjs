import { directory as skillDirectory, selection, review } from './external-workflows.mjs';
// Publish the same parsed blocks as the reader, keeping Markdown formatting
// on ordinary prose and replacing interactive figures with text.
import { slugify } from './content.mjs';
import { readSkill, skillByline, sizeGuide, chatHelp, installIntro, installCheck } from './skills.mjs';
import { readingRoutes, guideCards, guideFeature, homeIntro, paths, skillIntro, skillHelp } from './navigation.mjs';
import { dateWords } from './dates.mjs';
import { DIAGRAMS } from './diagrams.mjs';
import { PAGE_FILES, smartPlain, longDate } from './inline.mjs';
import { delivery } from './calculator.mjs';
import { ACCESS, CAPABILITIES, STATUS, comingDates, datesTitle, dateSays, modelFacts, modelId } from './models.mjs';

export const site = 'https://ai.ooer.com/';
export const reference = readSkill('consult-ai-field-guide');
export const askGuide = {
  skillTitle: reference.title,
  skill: reference.name,
  skillHelp: reference.description,
  install: `Save SKILL.md in a folder named ${reference.name} inside your agent’s skills directory. Then ask it to consult the field guide when you have a question.`,
  id: reference.metadata.workflow.split('#')[1],
  title: 'Ask your AI assistant',
  intro:
    'If your assistant can open links, copy this prompt into a new chat. Replace the first paragraph with your question.',
  prompt: `Example prompt

I spend two hours writing a weekly report. How could I test whether a shorter version would help my team make the same decisions?

Use the guide material I’ve supplied, or open ${site}llms.txt. Use the reading routes or a lesson’s “Sections” link to find the passages you need. Open each passage or workflow before using it. If a passage is cut off, ask me to paste the missing text before relying on it.

Suggest one small experiment and a way to check the result. Link to the sections you used and distinguish your suggestions from the guide’s advice.`,
  offline:
    'If your assistant can’t open links, choose “Copy section” at the end of a passage and paste it into the chat. For a broader question, attach a lesson or the full guide.',
};
const join = (parts) => parts.filter(Boolean).join('\n\n');
const source = (tokens) => join(tokens.map((t) => t.raw.trim()));
const list = (items) => items.map((item) => '- ' + item).join('\n');

const sizeLink = '[' + sizeGuide.title + '](' + site + 'skills/#model-sizes)';
function modelSizeGuide(addresses) {
  return join([
    '## ' + sizeGuide.title,
    sizeGuide.intro,
    ...sizeGuide.examples.map(
      ({ tier, model, text }) =>
        '**' + tier + '** · [' + model + '](' + site + 'models/#' + modelId(model) + ')\n\n' + text,
    ),
    sizeGuide.meaning,
    sizeGuide.test,
    '[Try the release notes example](' +
      site +
      addresses.get('Org2') +
      '#standardising-skills-and-workflows-across-teams)',
  ]);
}

function skillFacts(g) {
  return join([
    skillByline(g),
    '**Recommended model size** — ' + g.size + '. ' + g.reason,
    '**Requirements** — ' + g.metadata.requirements,
    '**What to supply** — ' + g.inputs,
    '**What to expect** — ' + g.result,
    '[Skill source on GitHub](' + g.metadata.source + '/tree/main/skills/' + g.name + ')',
  ]);
}

function diagram(d) {
  const lines = ['**' + d.caption + '**'];
  if (d.inputs) lines.push(d.inputs.label + ' — ' + d.inputs.items.join(', '));
  if (d.steps)
    lines.push(
      d.steps
        .map((s, i) => i + 1 + '. ' + [s.add && 'Add', s.text, s.note, s.tag].filter(Boolean).join(' '))
        .join('\n'),
    );
  if (d.lanes) lines.push(list(d.lanes.map((l) => l.label + ' — ' + l.steps.join(' → '))));
  if (d.messages)
    lines.push(
      d.messages
        .map((m, i) => i + 1 + '. ' + d.participants[m.from] + ' to ' + d.participants[m.to] + ' — ' + m.text)
        .join('\n'),
    );
  return join([...lines, d.loop]);
}

function calculator(b) {
  return join([
    '**' + b.caption + '**',
    list(b.stages.map((s) => s.name + ' — ' + s.days + ' ' + b.unit)),
    list(
      b.presets.map((p) => {
        const { before, after } = delivery(b.stages.map((s) => ({ ...s, saved: p.saved[s.name] ?? 0 })));
        return p.label + ' — ' + before + ' → ' + after + ' ' + b.unit;
      }),
    ),
  ]);
}

export function block(b) {
  switch (b.type) {
    case 'diagram':
      return diagram(DIAGRAMS[b.key]);
    case 'calculator':
      return calculator(b);
    case 'deep':
      return join(['### Deep dive (optional) — ' + b.title, ...b.blocks.map(block)]);
    case 'myth':
      return join([
        '### ' + smartPlain(b.question),
        '**Common misconception** ' + smartPlain(b.claim),
        ...b.parts.map((p) => p.markdown),
      ]);
    default:
      if (!b.markdown) throw new Error('Missing Markdown for ' + b.type);
      return b.markdown;
  }
}

// The dates makers have announced, as the page lists them. The links are whole
// addresses, since this edition is read away from the site.
function datesList(data) {
  const rows = data.models ? comingDates(data) : [];
  if (!rows.length) return [];
  return [
    join([
      '## ' + datesTitle(data),
      data.dates.about,
      list(
        rows.map(
          (r) => `${dateWords(r.on)} — [${r.model.name}](${site}models/#${modelId(r.model.name)}), ${dateSays(r)}`,
        ),
      ),
    ]),
  ];
}

function directory(data) {
  const entries = data.models
    ? data.models.map((m) =>
        join([
          '## ' + m.name,
          [m.provider, ACCESS[m.access].label, m.size, m.released, STATUS[m.status]].join(' · '),
          m.does.map((k) => CAPABILITIES[k].label).join(', '),
          m.notes,
          list(modelFacts(m).map(([label, value]) => label + ' — ' + value)),
          '[Source](' + m.source + ')',
        ]),
      )
    : data.sections.map((s) =>
        join([
          '## ' + s.heading,
          s.about,
          ...s.links.map((l) =>
            join(['### [' + l.title + '](' + l.url + ')', [l.by, l.published].filter(Boolean).join(' · '), l.about]),
          ),
        ]),
      );
  return join([...data.about, ...datesList(data), ...entries]);
}

const selectionNote = join([
  selection,
  '[All-time leaderboard](' + skillDirectory + ') · [How installs are counted](' + skillDirectory + 'docs)',
]);
const skillLink = (w) => '[' + w.publisher + ' · ' + w.skill + '](' + w.url + ')';

export function editions(pages, addresses, intro) {
  const referenceSkill =
    '[Download the field guide reference skill](' + site + addresses.get('skill-' + askGuide.skill) + ')';
  const files = new Map();
  const link = (page) => '[' + page.name + '](' + site + page.url + 'index.md)';
  const sectionIndex = (url) => '[Sections](' + site + url + 'sections.md)';
  const pathLinks = intro.paths.map((p) => {
    const file = 'guide/routes/' + p.id + '.md';
    const stages = [...new Set(p.lessons.map((l) => l.stage))];
    files.set(
      file,
      join([
        '# ' + p.title,
        p.about,
        p.minutes + ' minutes of core reading. Optional sections are marked.',
        ...stages.flatMap((stage) => [
          '## ' + stage,
          ...p.lessons
            .filter((l) => l.stage === stage)
            .map((l) => {
              const lesson = pages.find((page) => page.url === l.url).lesson;
              return join([
                '### ' + l.title + ' · ' + l.minutes + ' min',
                l.focus,
                list(
                  lesson.sections
                    .filter((s) => l.include.includes(s.id) || l.optional.includes(s.id))
                    .map(
                      (s) =>
                        '[' +
                        (s.number ? s.number + '. ' : '') +
                        s.heading +
                        '](' +
                        site +
                        l.url +
                        'sections/' +
                        s.id +
                        '.md)' +
                        (l.optional.includes(s.id) ? ' (optional)' : ''),
                    ),
                ),
              ]);
            }),
        ]),
        '## Related workflows',
        list(p.workflows.map((w) => '[' + w.title + '](' + site + w.url + 'index.md)')),
      ]) + '\n',
    );
    return '[' + p.title + '](' + site + file + ')';
  });
  const modules = pages.filter((p) => p.module);
  const references = pages.filter(
    (p) => p.directory || p.changelog || p.guide || p.routes || p.workflows || p.workflow,
  );
  const lessons = (p) => pages.filter((q) => q.lesson?.moduleSlug === p.module.slug);
  function resolve(md) {
    return md.replace(/\]\(file\/([0-9a-f-]+)(#[a-z0-9-]+)?\)/g, (_, id, fragment = '') => {
      const url = addresses.get(PAGE_FILES[id]);
      if (url === undefined) throw new Error('Unpublished link ' + id);
      if (fragment && !pages.find((p) => p.url === url)?.lesson?.sections.some((s) => '#' + s.id === fragment))
        throw new Error('Unknown lesson section ' + url + fragment);
      return '](' + site + url + fragment + ')';
    });
  }
  for (const page of pages) {
    const { lesson, module, url, name } = page;
    const head = join(['# ' + name, page.credit, '[Read online](' + site + url + ')']);
    let body;
    if (lesson) {
      // Render once so the short retrieval files and complete lesson agree.
      const links = [];
      const sections = lesson.sections.map((s) => {
        const label = (s.number ? s.number + '. ' : '') + s.heading;
        const file = url + 'sections/' + s.id + '.md';
        const text = join(['## [' + label + '](' + site + url + '#' + s.id + ')', ...s.blocks.map(block)]);
        const preview = s.preview;
        links.push('[' + label + '](' + site + file + ')' + (preview ? ' — ' + preview : ''));
        const standalone = join(['# ' + name, page.credit, sectionIndex(url), text, 'End of section.']);
        files.set(file, resolve(standalone) + '\n');
        return text;
      });
      files.set(url + 'sections.md', join([head, lesson.summary, list(links)]) + '\n');
      body = join([
        sectionIndex(url),
        lesson.summary,
        '**Learning outcome** ' + lesson.outcome + '.',
        'About ' + lesson.time.replace('min', 'minutes') + '.',
        'Last reviewed: ' + (lesson.review?.factual ? longDate(lesson.review.factual) : 'not yet recorded') + '.',
        lesson.review?.editorial ? 'Editorial edit: ' + longDate(lesson.review.editorial) + '.' : '',
        ...sections,
      ]);
    } else if (module) {
      body = join([
        source(module.notes),
        list(lessons(page).map((p) => link(p) + ' · ' + sectionIndex(p.url) + ' — ' + p.lesson.summary)),
      ]);
    } else if (page.directory) body = directory(page.directory);
    else if (page.changelog)
      body = join(
        page.changelog.map(({ date, changes }) =>
          join([
            '## ' + longDate(date),
            list(changes.map((c) => `[${c.title}](${site}${addresses.get(c.page)}). ${c.text}`)),
          ]),
        ),
      );
    else if (page.routes)
      body = join([
        ...[...new Set(intro.paths.map((p) => p.group))].flatMap((group) => [
          '## ' + group,
          list(pathLinks.filter((_, i) => intro.paths[i].group === group)),
        ]),
        '## Quick starts',
        ...readingRoutes(intro).map(({ name, links, activities }) =>
          join([
            '## ' + name,
            links
              .map(({ label, target }, i) => {
                const [key, id] = target.split('#');
                const url = addresses.get(key);
                const file = url + (id ? 'sections/' + id + '.md' : 'index.md');
                const a = activities[i];
                return join([
                  '### ' + (i + 1) + '. ' + a.title,
                  a.idea,
                  '**Try it** ' + (a.instruction ? a.instruction + '\n\n> ' : '') + a.try,
                  '**Example** ' + a.example,
                  '[' + label + '](' + site + file + ')',
                ]);
              })
              .join('\n'),
          ]),
        ),
      ]);
    else if (page.guide)
      body = join([
        '[Reading routes](' + site + 'guide/routes/index.md)',
        ...guideCards(intro.modules).map(({ m, about }) =>
          join([
            '## [' + m.name + '](' + site + m.url + 'index.md)',
            about,
            list(
              m.parts.filter((p) => p.written).map((p) => '[' + p.shortTitle + '](' + site + p.url + 'sections.md)'),
            ),
          ]),
        ),
        ...Object.values(intro.sections)
          .filter((s) => !['The modules', 'Suggested routes'].includes(s.heading))
          .map((s) => join(['## ' + s.heading, source(s.blocks)])),
      ]);
    else if (page.workflow?.external) {
      const w = page.workflow;
      body = join([
        'External workflow',
        w.about,
        '## About the skill',
        w.capability,
        skillLink(w),
        '[Publisher’s repository](' + w.source + ')',
        w.dependency && '[Required skill](' + skillDirectory + w.repo + '/' + w.dependency + ')',
        '## Before you start',
        w.prepare,
        review,
        '## Try the brief',
        '```assignment\n' + w.assignment + '\n```',
        '## Check the result',
        w.check,
        '## How we chose it',
        selectionNote,
        '[All workflows](' + site + 'skills/#' + w.id + ')',
      ]);
    } else if (page.workflow) {
      const w = page.workflow;
      body = join([
        w.category + ' workflow',
        w.about,
        '## Use your own task',
        'Replace the words in square brackets with your details. You can use this brief in any chat or give it to the installed skill.',
        '```assignment\n' + w.guide.template + '\n```',
        '## Check the result',
        w.guide.verify,
        '## Practise with an example',
        w.prepare,
        ...Object.keys(w.files).map((name) => '[Save as ' + name + '](' + site + w.path + name + '.txt)'),
        ...w.exercise.map(block),
        '### Check your practice run',
        ...w.check.map(block),
        '## Use the skill',
        '### ' + w.guide.title,
        w.guide.description,
        skillFacts(w.guide),
        sizeLink,
        w.guide.metadata.lesson !== site + w.url && '[How the skill works](' + w.guide.metadata.lesson + ')',
        '### Use in chat',
        chatHelp,
        '[Read the skill instructions](' + site + addresses.get('skill-' + w.skill) + ')',
        '### Install in a project',
        installIntro,
        w.guide.invocation,
        w.guide.manual &&
          '[Download openai.yaml](' +
            site +
            addresses.get('policy-' + w.skill) +
            ') and save it as `' +
            w.guide.policyPath +
            '`.',
        ...w.guide.tools.map(
          (t) =>
            '[' +
            t.label +
            '](' +
            t.docs +
            ') — Save as `' +
            t.path +
            '` and start your request with `' +
            t.invoke +
            '`.',
        ),
        '### Check the installation',
        installCheck,
        w.guide.related.length > 0 &&
          join([
            '### Other workflows using this skill',
            list(w.guide.related.map((r) => '[' + r.title + '](' + site + r.path + ')')),
          ]),
        '[Get skill](' +
          site +
          addresses.get('skill-' + w.skill) +
          ') · [Read lesson](' +
          site +
          w.url +
          ') · [All workflows](' +
          site +
          'skills/)',
      ]);
    } else if (page.workflows)
      body = join([
        skillIntro,
        skillHelp,
        modelSizeGuide(addresses),
        ...page.workflows.map((g) =>
          join([
            '## ' + g.name + ' workflows',
            g.name === 'External' && selectionNote,
            ...g.items.map((w) =>
              w.external
                ? join(['### [' + w.title + '](' + site + w.path + 'index.md)', w.about, skillLink(w)])
                : join([
                    '### [' + w.title + '](' + site + w.path + 'index.md)',
                    w.about,
                    skillByline(w.guide) + ' · ' + w.guide.size + ' model',
                    '[Read lesson](' +
                      site +
                      w.url +
                      ') · [Get skill](' +
                      site +
                      addresses.get('skill-' + w.skill) +
                      ')',
                    '```assignment\n' + w.guide.template + '\n```',
                  ]),
            ),
            g.name === 'Everyday' &&
              join([
                '### ' + askGuide.skillTitle,
                askGuide.skillHelp,
                skillFacts(reference),
                '[How skills work](' + reference.metadata.lesson + ')',
                referenceSkill,
                askGuide.install,
                '[Example prompt](' + site + '#' + askGuide.id + ')',
              ]),
          ]),
        ),
      ]);
    else
      body = join([
        homeIntro,
        '[Choose a starting point](' + site + 'guide/routes/index.md)',
        '## ' + guideFeature.title,
        guideFeature.text,
        '[Browse the guide](' + site + 'guide/index.md) · [Reading routes](' + site + 'guide/routes/index.md)',
        '## What would you like to do?',
        '[Delegation checklist](' + site + addresses.get('Working10') + 'index.md)',
        '[Skills + Workflows](' + site + 'skills/index.md)',
        list(
          paths.map(
            ([key, label, about]) =>
              '[' + label + '](' + site + 'guide/routes/#' + slugify(key) + '-step-1) — ' + about,
          ),
        ),
        '## ' + askGuide.title,
        askGuide.intro,
        '```assignment\n' + askGuide.prompt + '\n```',
        askGuide.offline,
        '[Open the guide index](' + site + 'llms.txt) · [Download the full guide](' + site + 'llms-full.txt)',
        '### Use the guide with an agent',
        askGuide.skillHelp,
        skillFacts(reference),
        sizeLink,
        referenceSkill,
        askGuide.install,
        '## What’s new',
        list(
          page.latest.changes
            .slice(0, 3)
            .map((c) => '[' + c.title + '](' + site + addresses.get(c.page) + ') — ' + c.text),
        ),
        '## Reference',
        list(references.filter((p) => !p.workflow).map(link)),
      ]);
    files.set(url + 'index.md', resolve(join([head, body])) + '\n');
  }
  const bundle = (group) => group.map((p) => files.get(p.url + 'index.md')).join('\n---\n\n');
  for (const m of modules) files.set(m.url + 'module.md', bundle([m, ...lessons(m)]));
  files.set('llms-full.txt', bundle([pages[0], ...modules.flatMap((m) => [m, ...lessons(m)]), ...references]));
  files.set(
    'llms.txt',
    join([
      '# ' + intro.courseTitle,
      '> ' + pages[0].description,
      'For a specific question, follow Sections beside the lesson and open just the passages you need. Each section file ends with “End of section.” and links to the original heading.',
      'For a reading route, follow the selected sections in order and offer optional reading separately. For a short activity, open Quick starts in Reading routes and let the reader try each step before sharing the example.',
      list([
        link(pages.find((p) => p.routes)),
        ...pathLinks,
        link(pages.find((p) => p.workflows)),
        link(pages.find((p) => p.guide)),
        link(pages[0]),
        '[Complete guide](' + site + 'llms-full.txt)',
        referenceSkill,
      ]),
      ...modules.map((m) =>
        join([
          '## ' + m.name,
          list([
            link(m),
            '[Download module](' + site + m.url + 'module.md)',
            ...lessons(m).map((p) => link(p) + ' · ' + sectionIndex(p.url) + ' — ' + p.lesson.summary),
          ]),
        ]),
      ),
      '## Reference',
      list(references.filter((p) => !p.routes && !p.guide && !p.workflows).map(link)),
    ]) + '\n',
  );
  return files;
}
