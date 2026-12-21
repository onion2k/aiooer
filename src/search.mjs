// Index published content only, keeping each match attached to its own destination.
import { readingRoutes } from './navigation.mjs';
import { sizeGuide } from './skills.mjs';
import { slugify } from './content.mjs';
import { askGuide, reference, block } from './editions.mjs';
import { plainText, unescapeEntities } from './inline.mjs';
import { CAPABILITIES, ACCESS } from './models.mjs';

function prose(markdown) {
  return unescapeEntities(
    markdown
      .replace(/\[([^\]]+)\]\([^)]+\)/g, '$1')
      .replace(/^```\w*|^#+ |\*\*|`/gm, '')
      .replace(/\s+/g, ' ')
      .trim(),
  );
}

function skillKeywords(g) {
  return [
    g.description,
    g.inputs,
    g.result,
    g.metadata.category,
    g.metadata.version,
    g.size + ' model',
    g.reason,
    g.metadata.requirements,
  ].join(' ');
}

export function searchIndex(pages, intro) {
  const entries = [];
  for (const page of pages) {
    const { url, lesson, workflow, directory } = page;
    function add(type, title, context, text, id = '') {
      entries.push({ type, title, context, text: prose(text), url: url + (id ? '#' + id : '') });
    }
    if (lesson) {
      add('Lesson', lesson.shortTitle, lesson.module, lesson.summary + ' ' + lesson.outcome);
      for (const s of lesson.sections) {
        add(
          'Section',
          s.heading,
          lesson.shortTitle,
          [s.preview, ...s.blocks.filter((b) => b.type !== 'glossary' && b.type !== 'myth').map(block)].join(' '),
          s.id,
        );
        for (const b of s.blocks) {
          if (b.type === 'glossary')
            for (const e of b.entries)
              add('Glossary', plainText(e.term.tokens), lesson.shortTitle, plainText(e.meaning.tokens), e.id);
          if (b.type === 'myth')
            add('Question', b.question, lesson.shortTitle, block(b).split('\n').slice(1).join(' '), b.id);
        }
      }
    } else if (workflow?.external) {
      add(
        'Workflow',
        workflow.title,
        'External · ' + workflow.publisher + ' · ' + workflow.skill,
        [workflow.about, workflow.capability, workflow.prepare, workflow.prompt, workflow.check].join(' '),
      );
    } else if (workflow) {
      add(
        'Workflow',
        workflow.title,
        workflow.category + ' · Skill ' + workflow.skill,
        [
          workflow.about,
          skillKeywords(workflow.guide),
          workflow.guide.template,
          workflow.guide.verify,
          workflow.prepare,
          ...workflow.exercise.map(block),
          ...workflow.check.map(block),
        ].join(' '),
      );
    } else {
      add(page.module ? 'Module' : 'Page', page.name, '', page.description);
    }
    if (!url)
      add(
        'Section',
        askGuide.title,
        page.name,
        [askGuide.intro, askGuide.prompt, askGuide.offline, askGuide.skillHelp, askGuide.install].join(' '),
        askGuide.id,
      );
    if (page.workflows)
      add(
        'Skill',
        askGuide.skillTitle,
        page.name,
        [skillKeywords(reference), askGuide.install].join(' '),
        askGuide.skill,
      );
    if (page.workflows)
      add(
        'Section',
        sizeGuide.title,
        page.name,
        [
          sizeGuide.intro,
          ...sizeGuide.examples.map((e) => e.tier + ' model ' + e.model + ' ' + e.text),
          sizeGuide.meaning,
          sizeGuide.test,
        ].join(' '),
        'model-sizes',
      );
    if (page.routes)
      for (const p of intro.paths) add('Route', p.title + ' reading route', page.name, p.about, 'path-' + p.id);
    if (page.routes)
      for (const { name, id, links, activities } of readingRoutes(intro)) {
        add('Quick start', name, page.name, links.map((step) => step.label).join(' '), id);
        activities.forEach((a, i) =>
          add('Quick start', a.title, name, [a.idea, a.try, a.example].join(' '), id + '-step-' + (i + 1)),
        );
      }
    for (const m of directory?.models || [])
      add(
        'Model',
        m.name,
        m.provider,
        [m.notes, ACCESS[m.access].label, ...m.does.map((k) => CAPABILITIES[k].label)].join(' '),
        'entry-' + slugify(m.name),
      );
    for (const s of directory?.sections || [])
      for (const l of s.links) add('Resource', l.title, l.by, l.about, 'resource-' + slugify(l.title));
    for (const entry of page.changelog || [])
      add(
        'Update',
        entry.date,
        page.name,
        entry.changes.map((c) => c.title + '. ' + c.text).join(' '),
        'changes-' + entry.date,
      );
  }
  return entries;
}
