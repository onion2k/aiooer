// Reads the course's markdown files and turns each into a page model: its
// title, date and sections, with the course's recurring devices ("In plain
// terms", deep dives, misconceptions, glossaries) recognised as what they are.
// The renderer draws from these models, so a device the parser misses would
// show up as plain paragraphs and lose its design.

import fs from 'node:fs';
import path from 'node:path';
import { marked } from 'marked';
import { plainText, PAGE_FILES } from './inline.mjs';
import { parseCalculator } from './calculator.mjs';
import { HUE_COUNT } from './tokens.mjs';

// What each module's markdown files are called, and the key its pages are
// known by inside the build. The modules themselves, their order and their
// parts come from the introduction; this only says that the language models
// module's first part is the file that starts "Part 1" and the page Part1,
// which is the name it had before there were modules. The key is internal:
// what a reader sees is the address in `url`.
const MODULE_FILES = {
  'Intro to AI': 'Intro',
  'AI in the organisation': 'Org',
  'Team playbook': 'Playbook',
  'Language models': 'Part',
  'Generative media': 'Media',
  'Running AI locally': 'Local',
  'Practical AI': 'Practical',
  'Working with AI': 'Working',
  'Working with AI - Advanced': 'Advanced',
  'Other AI models': 'Other',
};

export function slugify(text) {
  return text
    .toLowerCase()
    .replace(/[‘’'"“”]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 60);
}

function lex(dir, file) {
  return marked.lexer(fs.readFileSync(path.join(dir, file), 'utf8'));
}

function isBylineParagraph(tok) {
  return tok.type === 'paragraph' && /^\d{4}-\d{2}-\d{2} · /.test(tok.text);
}

// Who the byline names, after the date and its dot. A page says who wrote it
// beside when, so the name is read from the markdown like every other word.
function bylineAuthor(byline) {
  const name = byline ? byline.text.slice(byline.text.indexOf(' · ') + 3).trim() : '';
  return name || null;
}

function startsWithStrong(tok, label) {
  const first = tok.tokens?.[0];
  return first?.type === 'strong' && plainText(first.tokens).trim() === label;
}

// A paragraph that is nothing but bold text is a heading in disguise.
function isBoldOnly(tok) {
  return tok.type === 'paragraph' && tok.tokens.length === 1 && tok.tokens[0].type === 'strong';
}

// "**"Will this replace developers?"** It replaces..." is a question and answer.
function isQuestion(tok) {
  const first = tok.tokens?.[0];
  if (tok.type !== 'paragraph' || first?.type !== 'strong') return false;
  const q = plainText(first.tokens).trim();
  return /^".+"$/.test(q);
}

function splitPlain(tok) {
  // "**In plain terms.** Summary... **Who should read it:** guidance."
  const tokens = tok.tokens.slice(1);
  const whoIndex = tokens.findIndex((t) => t.type === 'strong' && plainText(t.tokens).trim() === 'Who should read it:');
  if (whoIndex < 0) throw new Error('In plain terms without "Who should read it": ' + tok.text.slice(0, 80));
  return { summary: trimTokens(tokens.slice(0, whoIndex)), who: trimTokens(tokens.slice(whoIndex + 1)) };
}

// Drops the space left over at either end once a bold label is cut out.
function trimTokens(tokens) {
  const out = tokens.map((t) => ({ ...t }));
  if (out[0]?.type === 'text') out[0] = { ...out[0], text: out[0].text.replace(/^\s+/, ''), tokens: undefined };
  const last = out.length - 1;
  if (out[last]?.type === 'text')
    out[last] = { ...out[last], text: out[last].text.replace(/\s+$/, ''), tokens: undefined };
  return out.filter((t) => !(t.type === 'text' && t.text === ''));
}

function splitMythPart(tok) {
  const label = plainText(tok.tokens[0].tokens).trim().replace(/:$/, '');
  const title = { True: 'What’s true', Misleading: 'What the claim misses' }[label] ?? label;
  return {
    label,
    title,
    markdown:
      '**' +
      title +
      '**\n\n' +
      tok.raw
        .trim()
        .slice(tok.tokens[0].raw.length)
        .trim()
        .replace(/^[a-z]/, (ch) => ch.toUpperCase()),
    tokens: trimTokens(tok.tokens.slice(1)),
  };
}

function uniqueId(base, used) {
  let id = base || 'section';
  let n = 2;
  while (used.has(id)) id = `${base}-${n++}`;
  used.add(id);
  return id;
}

export function parsePart(dir, src) {
  const tokens = lex(dir, src.file);
  const used = new Set(['main', 'top', 'toc-list', 'parts-panel', 'settings-panel', 'toc-title', 'settings-title']);
  const h1 = tokens.find((t) => t.type === 'heading' && t.depth === 1);
  const full = plainText(h1.tokens);
  const m = /^Lesson (\d+): (.*)$/.exec(full);
  if (!m || Number(m[1]) !== src.n) throw new Error('Unexpected title ' + full);
  const rest = m[2];
  const colon = rest.indexOf(': ');
  const title = colon >= 0 ? rest.slice(0, colon) : rest;
  const subtitle = colon >= 0 ? rest.slice(colon + 2) : null;
  const byline = tokens.find(isBylineParagraph);
  const date = byline ? byline.text.slice(0, 10) : null;
  const author = bylineAuthor(byline);

  const sections = [];
  let section = null;
  let deep = null;
  let myth = null;
  let deepCount = 0;
  let diagramCount = 0;
  let calculator = null;
  const codeCounts = {};

  const push = (block, markdown) => {
    block.markdown = markdown;
    if (deep) deep.blocks.push(block);
    else if (myth) throw new Error('Unexpected block inside a misconception: ' + JSON.stringify(block).slice(0, 120));
    else section.blocks.push(block);
  };
  const closeNested = () => {
    deep = null;
    myth = null;
  };

  for (const tok of tokens) {
    const raw = tok.raw.trim();
    if (tok === h1 || tok === byline || tok.type === 'space') continue;
    if (tok.type === 'heading' && tok.depth === 2) {
      closeNested();
      const text = plainText(tok.tokens);
      const num = /^(\d+)\. (.*)$/.exec(text);
      const heading = num ? num[2] : text;
      const kind = num
        ? 'numbered'
        : {
            'About this lesson': 'about',
            'Say it two ways': 'twoWays',
            'Misconceptions to correct': 'myths',
            Glossary: 'glossary',
            Sources: 'sources',
            'Core explanations': 'core',
            'Misconceptions quick reference': 'quickref',
          }[text];
      if (!kind) throw new Error('Unknown section ' + text);
      section = {
        kind,
        number: num ? Number(num[1]) : null,
        heading,
        // Retain published section URLs, including the downloadable Markdown.
        id: uniqueId(kind === 'about' ? 'about-this-part' : slugify(heading), used),
        blocks: [],
      };
      sections.push(section);
      continue;
    }
    if (!section) throw new Error('Content before the first section in ' + src.file);
    if (tok.type === 'heading' && tok.depth === 3) {
      closeNested();
      const text = plainText(tok.tokens);
      const dd = /^Deep dive \(optional\): (.*)$/.exec(text);
      if (dd) {
        deepCount++;
        deep = {
          type: 'deep',
          key: 'd' + deepCount,
          id: uniqueId('deep-dive-' + slugify(dd[1]), used),
          title: dd[1],
          blocks: [],
        };
        section.blocks.push(deep);
      } else if (section.kind === 'myths') {
        myth = {
          type: 'myth',
          id: uniqueId('myth-' + slugify(text), used),
          claim: text,
          parts: [],
        };
        section.blocks.push(myth);
      } else {
        const anchor = text
          .replace(/^What lesson (\d+) gives you$/, 'What part $1 gives you')
          .replace('where this lesson goes', 'where this part goes');
        section.blocks.push({
          type: 'h3',
          markdown: raw,
          id: uniqueId(slugify(anchor), used),
          tokens: tok.tokens,
          text,
        });
      }
      continue;
    }
    if (
      myth &&
      tok.type === 'paragraph' &&
      ['True:', 'Misleading:', 'What to say:'].some((l) => startsWithStrong(tok, l))
    ) {
      myth.parts.push(splitMythPart(tok));
      continue;
    }
    if (
      tok.type === 'paragraph' &&
      tok.tokens.length === 1 &&
      tok.tokens[0].type === 'image' &&
      tok.tokens[0].href.startsWith('illustration/')
    ) {
      push({ type: 'illustration', name: tok.tokens[0].href.slice('illustration/'.length) }, tok.tokens[0].text);
      continue;
    }
    if (tok.type === 'paragraph' && startsWithStrong(tok, 'In plain terms.')) {
      if (deep || myth) throw new Error('In plain terms inside a nested block');
      section.blocks.push({ type: 'plain', markdown: raw, ...splitPlain(tok) });
      continue;
    }
    if (tok.type === 'code' && tok.lang === 'mermaid') {
      diagramCount++;
      push({ type: 'diagram', key: `${src.id}-${diagramCount}`, source: tok.text });
      continue;
    }
    if (tok.type === 'code' && tok.lang === 'calculator') {
      // A page's logic holds one calculator's state, so a part may have one.
      if (calculator) throw new Error(`${src.id}: a part can hold one calculator, and this is its second`);
      calculator = parseCalculator(tok.text);
      push({ type: 'calculator', ...calculator });
      continue;
    }
    if (tok.type === 'code') {
      // Its place among the part's blocks in the same language, so that the
      // renderer can give each scrollable region a name of its own.
      const lang = tok.lang || null;
      codeCounts[lang] = (codeCounts[lang] || 0) + 1;
      push({ type: 'code', lang, text: tok.text, nth: codeCounts[lang] }, raw);
      continue;
    }
    if (isBoldOnly(tok)) {
      closeNested();
      const text = plainText(tok.tokens);
      section.blocks.push({
        type: 'h3',
        markdown: raw,
        id: uniqueId(slugify(text), used),
        tokens: tok.tokens[0].tokens,
        text,
      });
      continue;
    }
    if (isQuestion(tok)) {
      const q = plainText(tok.tokens[0].tokens).trim();
      push(
        { type: 'qa', id: uniqueId('q-' + slugify(q), used), question: q, answer: trimTokens(tok.tokens.slice(1)) },
        raw,
      );
      continue;
    }
    if (tok.type === 'table' && section.kind === 'glossary') {
      push(
        {
          type: 'glossary',
          entries: tok.rows.map((r) => ({
            term: r[0],
            meaning: r[1],
            id: uniqueId('term-' + slugify(r[0].text), used),
          })),
        },
        raw,
      );
      continue;
    }
    if (tok.type === 'paragraph') push({ type: 'p', tokens: tok.tokens }, raw);
    else if (tok.type === 'list') push({ type: 'list', ordered: tok.ordered, start: tok.start, items: tok.items }, raw);
    else if (tok.type === 'table') push({ type: 'table', header: tok.header, rows: tok.rows }, raw);
    else throw new Error(`Unhandled block ${tok.type} in ${src.file}`);
  }

  for (const s of sections) {
    for (const b of s.blocks) {
      if (b.type === 'myth' && b.parts.map((p) => p.label).join('|') !== 'True|Misleading|What to say') {
        throw new Error('Misconception with unexpected parts: ' + b.claim);
      }
      if (b.type === 'myth') {
        const [truth, correction, advice] = b.parts;
        b.parts = [correction, truth, advice];
      }
    }
  }
  return {
    ...src,
    title,
    subtitle,
    fullTitle: full,
    date,
    author,
    sections,
    calculator,
    deepKeys: collectDeepKeys(sections),
  };
}

function collectDeepKeys(sections) {
  const keys = [];
  for (const s of sections) for (const b of s.blocks) if (b.type === 'deep') keys.push(b.key);
  return keys;
}

// The introduction becomes the home page. Its sections are kept as
// token lists, and the home page renderer lays each one out in its own way.
export function parseIntro(dir) {
  const tokens = lex(dir, 'Introduction.md');
  const h1 = tokens.find((t) => t.type === 'heading' && t.depth === 1);
  const full = plainText(h1.tokens);
  // The heading names the course and then the page, with a colon between.
  // The course's name is used on every page, so a heading without both
  // halves stops the build rather than leave it blank.
  const [courseTitle, pageTitle, ...rest] = full.split(': ');
  if (!courseTitle || !pageTitle || rest.length)
    throw new Error(`The introduction's heading "${full}" should read "<course name>: <page name>"`);
  const byline = tokens.find(isBylineParagraph);
  const sections = {};
  let current = null;
  for (const tok of tokens) {
    if (tok === h1 || tok === byline || tok.type === 'space') continue;
    if (tok.type === 'heading' && tok.depth === 2) {
      current = { heading: plainText(tok.tokens), blocks: [] };
      sections[current.heading] = current;
      continue;
    }
    current.blocks.push(tok);
  }
  const { lead, modules } = parseModules(dir, sections['The modules']);
  const parts = modules.flatMap((m) => m.parts);
  // Two parts at one address would mean one of them overwriting the other in
  // the built site, silently. A title that slugs to the same thing as another
  // in its module has to be changed, which is the author's call, so say so.
  const seen = new Map();
  for (const p of parts) {
    const other = seen.get(p.url);
    if (other) throw new Error(`${other} and ${p.module} lesson ${p.n} would both be served at /${p.url}; retitle one`);
    seen.set(p.url, `${p.module} lesson ${p.n}`);
  }
  return {
    activities: JSON.parse(fs.readFileSync(path.join(dir, 'activities.json'), 'utf8')),
    courseTitle,
    pageTitle,
    date: byline ? byline.text.slice(0, 10) : null,
    author: bylineAuthor(byline),
    sections,
    lead,
    modules,
    parts,
  };
}

// The introduction's "The modules" section: some opening paragraphs, then for
// each module a heading, a table of its parts and any paragraphs about it. A
// part whose name is a link has been written; one in plain text is still to
// come, and the site shows it without linking to it. The markdown files must
// agree with the tables both ways, or the build stops: a written part with no
// file would be a dead link, and a file no table names would never be read.
function parseModules(dir, section) {
  if (!section) throw new Error('The introduction needs a section called "The modules"');
  const lead = [];
  const modules = [];
  let mod = null;
  for (const tok of section.blocks) {
    if (tok.type === 'heading' && tok.depth === 3) {
      // A heading that ends "(optional)" declares a module a reader may skip.
      // The site says so beside it, and does not send a new reader there first.
      const heading = plainText(tok.tokens);
      const optional = / \(optional\)$/.test(heading);
      const name = heading.replace(/ \(optional\)$/, '');
      const prefix = MODULE_FILES[name];
      if (!prefix) throw new Error(`No file names are known for a module called "${name}"; add it to MODULE_FILES`);
      if (modules.some((m) => m.name === name)) throw new Error(`The module "${name}" is declared twice`);
      if (modules.length >= HUE_COUNT)
        throw new Error(
          `The course has more modules than there are hues in tokens.mjs, so "${name}" would share one; add a hue for it`,
        );
      // A module has a page of its own at the root of its parts' folder, so
      // that a reader who trims a part's address off gets the module rather
      // than a 404.
      mod = {
        name,
        slug: slugify(name),
        url: `${slugify(name)}/`,
        prefix,
        optional,
        hue: modules.length + 1,
        notes: [],
        parts: [],
      };
      modules.push(mod);
    } else if (!mod) lead.push(tok);
    else if (tok.type === 'table') mod.parts.push(...tok.rows.map((row) => parsePartRow(dir, mod, row)));
    else mod.notes.push(tok);
  }
  if (!modules.length) throw new Error('"The modules" declares no module');
  for (const m of modules) {
    if (!m.parts.length) throw new Error(`The module "${m.name}" has no table of parts`);
    m.parts.forEach((p, i) => {
      if (p.n !== i + 1)
        throw new Error(`${m.name}: lesson ${p.n} is in place ${i + 1}; lessons are numbered from 1 in order`);
      p.of = m.parts.length;
    });
    // A file with this module's prefix that the table does not name.
    for (const file of fs.readdirSync(dir)) {
      const mm = new RegExp(`^${m.prefix} (\\d+) .*\\.md$`).exec(file);
      if (mm && !m.parts.some((p) => p.file === file))
        throw new Error(`"${file}" is not a written part of the module "${m.name}" in the introduction`);
    }
  }
  return { lead, modules };
}

function parsePartRow(dir, mod, row) {
  const link = row[0].tokens.find((t) => t.type === 'link');
  const label = plainText(row[0].tokens).trim();
  const mm = /^Lesson (\d+): (.*)$/.exec(label);
  if (!mm) throw new Error(`${mod.name}: "${label}" should read "Lesson <number>: <title>"`);
  const n = Number(mm[1]);
  const out = `${mod.prefix}${n}`;
  // Where the part is served: a folder per module, a folder per part, so an
  // address says what it leads to when somebody shares one. The number keeps
  // the parts in reading order, and comes first so it reads as "part 3 of the
  // practical AI module" does. The board name says nothing and is on its way
  // internal, and readers never see it.
  const url = `${mod.slug}/${n}-${slugify(mm[2])}/`;
  const files = fs.readdirSync(dir).filter((f) => new RegExp(`^${mod.prefix} ${n} .*\\.md$`).test(f));
  if (files.length > 1) throw new Error(`${mod.name} lesson ${n} has more than one file: ${files.join(', ')}`);
  if (link && !files.length) throw new Error(`${mod.name} lesson ${n} is linked in the introduction but has no file`);
  if (!link && files.length)
    throw new Error(`${mod.name} lesson ${n} has the file "${files[0]}" but is not linked in the introduction`);
  if (link) {
    const id = /^file\/([0-9a-f-]+)$/.exec(link.href)?.[1];
    if (PAGE_FILES[id] !== out) throw new Error(`${mod.name} lesson ${n} links to ${link.href}, which is not ${out}`);
  }
  return {
    module: mod.name,
    moduleSlug: mod.slug,
    hue: mod.hue,
    n,
    id: `${mod.prefix.toLowerCase()}${n}`,
    shortTitle: mm[2],
    outcomeTokens: row[1].tokens,
    outcome: row[1].text,
    time: row[2].text,
    written: !!link,
    file: files[0] || null,
    out,
    url,
  };
}
